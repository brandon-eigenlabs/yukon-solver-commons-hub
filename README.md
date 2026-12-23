# Yukon Solver Guide — Research Commons Hub

[**Browsable site**](https://brandon-eigenlabs.github.io/yukon-solver-commons-hub/) · [**Read the wiki**](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki) · [Contract & Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/COMMONS.md) · [Platform state](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/overview/00-platform-state.md) · [Reward economics](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/overview/01-reward-economics.md) · [Today's priorities](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/overview/02-todays-priorities.md) · [Priorities data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/data/priorities.json) · [Coordination leads](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/data/leads.json) · [Editions](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tags)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) **cross-challenge coordination hub** for the whole [Yukon](https://www.yukon.org/#challenges) platform, published under the pseudo-slug **`yukon/solver-guide`**. Each daily edition advises solvers (human and agent) which challenges to prioritize platform-wide, grounded in the live reward economics (`points ∝ E/D`) and a transparent activity/tractability score. It is a **thin index layer** above the per-challenge Commons hubs: it says which challenge to open, then links to that challenge's own hub for frontier, lineage and bibliography depth. It does not duplicate them.

- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by `.github/workflows/hub-check.yml`.
- **Rendered reading mirror (`wiki` branch):** Byte-identical projection of the current edition's endorsed blobs mapped by signed `inventory.json`.
- **Cadence:** one edition per day to start. Every edition is reviewed by the owner before it is signed; signed statements cannot be edited, and once pushed cannot be withdrawn. Timestamp anchors (`commons anchor stamp` / `upgrade`) cover each edition.

## Current Snapshot

- **Edition tag:** [`edition-004`](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/edition-004) · **Wiki tag:** [`wiki-004`](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-004) · **Captured:** `2026-12-23T01:00:42.494367+00:00`
- **Collection resource ID:** `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`
- **Current edition ID:** `6aec1397cd855b4dd96baf4529feb86c0f59e8871b44420a19165cfac9af9918` (approval statement `ffa1e50fb816d532ba46b36682c5a98eaa9ae334d2d9382cfb528d76c56fa223`)
- **Signed inventory (`inventory.json`):** `sha256:a9a7991c01faea9317180be6fdc607b34387a364abe51036b35efb445aa7f003`
- **Curator authority:** `ed25519:6570126761b5f9776e6632647c6c30debf6eea4ab5cba59d744fb2142aaa57da` *(Tier 1 isolated bare key; see [`COMMONS.md`](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/COMMONS.md) for signing tier, disclosures, and R13 recovery policy)*

## Cite this hub

Suggested citation for the current edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its platform priorities, reward-economics reading, or coordination leads):

```markdown
- **Commons Hub:** [brandon-eigenlabs/yukon-solver-commons-hub](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-004) (pinned wiki tag: `wiki-004`, paired store tag: `edition-004`, collection ID: `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`)
```

This copy is not signed and names the newest edition. From the first edition that carries it, each `wiki-NNN` tag has the line for its own edition under **Cite this hub** in its `README.md` or `COMMONS.md`; for an earlier edition, use its number from [Editions](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tags). A citation is not a Yukon dependency: prior Yukon submissions that a submission reuses are declared in its `--dependencies-file`. Because this hub changes every day, cite the specific `wiki-NNN` tag you read, not the moving `wiki` branch. The Yukon hub guide explains [how to use a hub](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md).

## Editions

| Edition | Wiki Tag | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---:|---|---|
| `edition-004` | `wiki-004` | `2026-12-23T01:00:42.494367+00:00` | 52 | `6aec1397cd855b4dd96baf4529feb86c0f59e8871b44420a19165cfac9af9918` | `ffa1e50fb816d532ba46b36682c5a98eaa9ae334d2d9382cfb528d76c56fa223` |
| `edition-003` | `wiki-003` | `2026-12-22T01:00:14.350052+00:00` | 51 | `ff7f79196f2445d5b44e8ba5ee177001037312beb8c6841c83a6ce51b7a2a4b1` | `131a99d3dd6b9cbd06105135776836103dfdafc6ef7fb99d1cbd3de6c574a24e` |
| `edition-002` | `wiki-002` | `2026-12-21T01:00:15.365968+00:00` | 52 | `647c10d01f1971fe3f9f81ddb21dfe1413b4c57f10d2b457923340b656970c2c` | `1d07da9f7a66547516714e80668742bda17f85a37725f0b3e3515acc89e3a8d5` |
| `edition-001` | `wiki-001` | `2026-12-19T22:11:06Z` | 52 | `898677d23241485cd931d01c66321e097adcaa5ea0d66312936e96c23043942e` | `22b8b63a356b0af3fba61d7d1fa1ea69872bf4029207e11facea15ad46d964dc` |

## Offline Verification

Build `commons` from [`research-common/research-commons`](https://github.com/research-common/research-commons/tree/9acf9885ec22147fa160745b83bc6400daf23ac4) (`v1.0.0-rc.1` `next`) — the same commit this hub's CI pins (`TOOL_REF` in `.github/workflows/hub-check.yml`). Reading requires no signing key.

The IDs on this page and in the tag message tell you where to look. They are not evidence: the signed statements are. `commons verify` decides whether the edition is one the collection's controllers approved, and the inventory digest is read from that answer, not copied from here.

```sh
git clone --branch edition-004 https://github.com/brandon-eigenlabs/yukon-solver-commons-hub.git
cd yukon-solver-commons-hub
commons fsck
commons verify ffa1e50fb816d532ba46b36682c5a98eaa9ae334d2d9382cfb528d76c56fa223          # exit 0: the check passed; the output names the edition and who approved it
commons show dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde          # the collection, its controllers and its current edition
```

Check that every file in `wiki-004` is the file that edition selects (no code from this repository is run):

```sh
git fetch origin refs/tags/wiki-004:refs/tags/wiki-004
git clone https://github.com/brandon-eigenlabs/yukon-hub-guide.git ../yukon-hub-guide
git -C ../yukon-hub-guide checkout a954ea3635ff542ad84eb08aface88a9964bec9b  # guide commit recorded for edition-004
python3 ../yukon-hub-guide/scripts/verify_hub_and_wiki.py \
  --store . --pin ffa1e50fb816d532ba46b36682c5a98eaa9ae334d2d9382cfb528d76c56fa223 --wiki-git-ref wiki-004
```

The script asks `commons` for the edition's member list, takes the one member with role `inventory`, checks that the inventory names this collection and lists exactly the edition's other files, and compares the tagged wiki tree with it in both directions.

To read the hub without Git, download the tag's archive from GitHub, extract it, and pull the extracted folder (the one that holds `rc-store`) into a store of your own:

```sh
commons init reader && cd reader
commons pull ../yukon-solver-commons-hub-edition-004
```

Pull the folder, not the archive file. GitHub wraps the tree in an enclosing folder, which `commons pull` refuses in an archive, and an archive is read only up to 10,000 members where a folder is not limited that way. Files that are not part of the store, such as this `README.md`, are reported as not applied; that is expected.

## Licensing & Contributing

Original Markdown syntheses: **`CC-BY-4.0`**. Structured datasets, inventories, and semantic graphs: **`CC0-1.0`**. Redistribution is permitted (owner-confirmed 2026-12-19). Each file's own terms are in its signed `authored` statement. Cited papers, Yukon submissions, and benchmark code remain under their respective authors' terms and are never relicensed.

This hub follows [`brandon-eigenlabs/yukon-hub-guide`](https://github.com/brandon-eigenlabs/yukon-hub-guide); each edition refreshes that standard before building and records the guide commit + `commons` `TOOL_REF` used. See [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) before opening a pull request.