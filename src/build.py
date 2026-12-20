"""Create the standalone Yukon Solver Guide reader from a pair of already verified tags, without network access.

Usage: HUB=<store clone> DEST=<out dir> python3 build.py <edition-number>
Every byte inlined is hash-checked against BOTH the wiki-NNN reading tree and
the edition-NNN store blobs, and the member list is checked against the signed
approval statement named in the tag. Mirrors the sibling hubs' library build.
"""
import json, sys, os, re, hashlib, subprocess
from pathlib import Path
from collections import Counter

here = Path(__file__).resolve().parent
repo = Path(os.environ.get("HUB", here.parent.parent.parent / "yukon-solver-commons-hub")).resolve()
cfg_path = here.parent / "config.json"
if cfg_path.exists():
    config = json.loads(cfg_path.read_text())
else:
    # standalone reproduction from a clone (src/build.py): fixed hub identity
    config = {"challenge_slug": "yukon/solver-guide", "owner": "brandon-eigenlabs",
              "repo_name": "yukon-solver-commons-hub", "challenge_title": "Yukon Solver Guide"}
ed = int(sys.argv[1]); code = f"{ed:03}"
wiki = f"wiki-{code}"; store = "edition-" + code

def git(*args):
    return subprocess.check_output(["git", "-C", str(repo), *args])

def at(ref, file):
    return git("show", ref + ":" + file)

tag = git("cat-file", "-p", store).decode()
edition = re.search(r"\nEdition ([0-9a-f]{64})\n", tag)[1]
approval = re.search(r"\nApproval ([0-9a-f]{64})\n", tag)[1]
inv_tag = re.search(r"\nInventory sha256:([0-9a-f]{64})\n", tag)[1]
sig = [p for p in git("ls-tree", "-r", "--name-only", store).decode().splitlines()
       if p.endswith("/" + approval)]
assert len(sig) == 1, "approval statement must appear exactly once in the store tag"
j = json.loads(at(store, sig[0]))["body"]

inv_bytes = at(wiki, "inventory.json")
dig = "sha256:" + hashlib.sha256(inv_bytes).hexdigest()
assert dig == "sha256:" + inv_tag, "tag inventory digest mismatch"
inv = json.loads(inv_bytes)
files = {m["path"]: m["content"] for m in inv["files"]}
assert len(files) == len(inv["files"]), "duplicate inventory path"
files["inventory.json"] = dig
signed = j["contents"]["members"]
want = Counter((m["role"], m["content"]) for m in signed)
have = Counter((m["role"], m["content"]) for m in inv["files"])
have[("inventory", dig)] += 1
assert want == have, "signed member list differs from the inventory"
assert at(store, "blobs/sha256/" + dig[7:]) == inv_bytes, "inventory blob mismatch"

def verified_bytes(f):
    b = at(wiki, f)
    assert "sha256:" + hashlib.sha256(b).hexdigest() == files[f], "wiki hash mismatch: " + f
    assert at(store, "blobs/sha256/" + files[f][7:]) == b, "store blob mismatch: " + f
    return b

def get(f):
    return json.loads(verified_bytes(f))

priorities = get("data/priorities.json")
leads_doc = get("data/leads.json")
assert priorities["schema"] == "yukon-commons-priorities/1"
assert priorities["scope"] == "platform"
assert leads_doc["schema"] == "yukon-commons-leads/1"
assert leads_doc["challenge"] == config["challenge_slug"]

leads = leads_doc["leads"]
ranked = priorities["ranked"]
assert len(ranked) > 0, "no ranked challenges in edition"
assert len({r["challenge"] for r in ranked}) == len(ranked), "duplicate ranked challenge"
assert len({r["rank"] for r in ranked}) == len(ranked), "duplicate rank"
assert len({l["id"] for l in leads}) == len(leads), "duplicate lead id"

# every markdown member of the signed inventory (frontmatter stripped at render time)
pages = {p: verified_bytes(p).decode("utf-8") for p in files if p.endswith(".md")}
for need in ("README.md", "COMMONS.md",
             "overview/00-platform-state.md", "overview/01-reward-economics.md",
             "overview/02-todays-priorities.md"):
    assert need in pages, "missing required page: " + need
assert all("leads/" + l["id"] + ".md" in pages for l in leads), "missing lead page"
assert all("briefs/" + r["challenge"].replace("/", "-").lower() + ".md" in pages for r in ranked), \
    "missing brief for ranked challenge"

d = dict(
    edition=code, approval=approval, digest=edition, inventory=dig,
    snapshot=priorities["captured_at"],
    repo=config["owner"] + "/" + config["repo_name"],
    title=config["challenge_title"],
    priorities=priorities,
    leads=leads,
    pages=pages,
)
packed = json.dumps(d, ensure_ascii=False, separators=(",", ":")).replace("&", r"\u0026").replace("<", r"\u003c").replace(">", r"\u003e")
template = (here / "index.tpl").read_text()
output = (template.replace("@@CODE@@", code)
          .replace("@@CSS@@", (here / "library.css").read_text())
          .replace("@@JS@@", (here / "library.js").read_text())
          .replace("@@JSON@@", packed))
assert not re.search(r"/Users/|/private/|PRIVATE KEY|YUKON_API_TOKEN|@@[A-Z]+@@", output)
assert not re.search(r"ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}", output)
target = Path(os.environ.get("DEST", here / "publish"))
target.mkdir(parents=True, exist_ok=True)
(target / "index.html").write_text(output, encoding="utf-8")
print(code, len(output.encode()), "bytes",
      len(ranked), "ranked", len(leads), "leads", len(pages), "pages")
