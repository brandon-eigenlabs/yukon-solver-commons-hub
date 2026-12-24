"""Create the standalone Yukon Solver Guide reader from a pair of already verified tags, without network access.

Usage: HUB=<store clone> DEST=<out dir> python3 build.py <edition-number>
Every byte inlined is hash-checked against BOTH the wiki-NNN reading tree and
the edition-NNN store blobs, and the member list is checked against the signed
approval statement named in the tag. Mirrors the sibling hubs' library build.
"""
import json, sys, os, re, hashlib, subprocess
from pathlib import Path
from collections import Counter
from decimal import Decimal

if not __debug__:
    raise SystemExit("Verification requires Python without optimization.")

here = Path(__file__).resolve().parent
repo = Path(os.environ.get("HUB", here.parent.parent.parent / "yukon-solver-commons-hub")).resolve()
cfg_path = here.parent / "config.json"
if cfg_path.exists():
    config = json.loads(cfg_path.read_text(encoding="utf-8"))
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
# Validate each selection that the ranking declares or the inventory includes.
if "data/selection.json" in files:
    selection = get("data/selection.json")
    assert type(selection["format_version"]) is int and selection["format_version"] == 1
    assert selection["edition"] == store and selection["captured_at"] == d["snapshot"]
    names = [row["challenge"] for row in ranked]
    assert names == selection["ranking_and_coordination_scope"]
    assert names == [t["challenge"] for t in selection["tracks"]]
    status = selection["challenge_status"]
    assert set(names) <= {key for key, state in status.items() if state == "open"}
    assert selection["open_challenges"] == sum(s == "open" for s in status.values())
    assert selection["platform_challenges"] == len(status)
    expected_briefs = {"briefs/" + c.replace("/", "-").lower() + ".md" for c in status}
    assert len(expected_briefs) == len(status)
    assert expected_briefs == {p for p in pages if p.startswith("briefs/")}
    if code == "005" or "ranking_is_exhaustive" in selection:
        assert selection["ranking_is_exhaustive"] is (len(names) == selection["open_challenges"])
    weekly = selection["sources"]["weekly_report"]
    def whole_points(value):
        assert isinstance(value, str) and re.fullmatch(r"[0-9]{1,64}", value)
        return int(value)
    allocated = whole_points(weekly["allocated_points"])
    assert allocated >= 0 and allocated == sum(map(whole_points, weekly["points_by_row_sorted"]))
    assert weekly["track_rows"] == len(weekly["points_by_row_sorted"])
    for rank, (t, row) in enumerate(zip(selection["tracks"], ranked), 1):
        assert row["rank"] == rank and row["status"] == "open" and row["tracks_open"] == 1
        entries = t["all_time_leaderboard_rows"]
        assert type(entries) is int and entries >= 0
        coverage = "present" if entries else ("unknown" if t["outcomes"]["accepted"] else "none_yet")
        assert row["signals"]["solvers_coverage"] == coverage
        assert row["activity"]["solvers_all_time"] == (None if coverage == "unknown" else entries)
        allocation = t["allocation_row"]
        reward = row["reward"]
        if allocation is None:
            assert reward["weekly_points"] == "0" and row["activity"]["contributors"] == 0
            assert reward["share"] == reward["e_over_d"] == "0.000000"
        else:
            points = whole_points(allocation["points"])
            # E and D can have fractional parts. Never coerce a JSON float,
            # infinity, negative value or arbitrarily long decimal to an integer.
            components = [allocation[k] for k in ("E", "D")]
            assert all(isinstance(v, str) and re.fullmatch(r"[0-9]{1,64}(?:[.][0-9]{1,64})?", v)
                       for v in components)
            e, den = map(Decimal, components)
            assert 0 <= points <= allocated and e >= 0 and den >= 0
            assert allocation["points"] in weekly["points_by_row_sorted"]
            assert reward["weekly_points"] == allocation["points"]
            assert reward["share"] == f"{points / allocated if allocated else 0:.6f}"
            assert reward["e_over_d"] == f"{e / den if den else Decimal(0):.6f}"
            assert row["activity"]["contributors"] == allocation["contributorCount"]
    d["selection"] = selection
elif "data/selection.json" in priorities["method"]["reward_model"]:
    raise ValueError("The ranking references missing selection data.")

packed = json.dumps(d, ensure_ascii=False, separators=(",", ":")).replace("&", r"\u0026").replace("<", r"\u003c").replace(">", r"\u003e")
template = (here / "index.tpl").read_text(encoding="utf-8")
output = (template.replace("@@CODE@@", code)
          .replace("@@CSS@@", (here / "library.css").read_text(encoding="utf-8"))
          .replace("@@JS@@", (here / "library.js").read_text(encoding="utf-8"))
          .replace("@@JSON@@", packed))
assert not re.search(r"/Users/|/private/|PRIVATE KEY|YUKON_API_TOKEN|@@[A-Z]+@@", output)
assert not re.search(r"ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}", output)
target = Path(os.environ.get("DEST", here / "publish"))
target.mkdir(parents=True, exist_ok=True)
(target / "index.html").write_text(output, encoding="utf-8")
print(code, len(output.encode()), "bytes",
      len(ranked), "ranked", len(leads), "leads", len(pages), "pages")
