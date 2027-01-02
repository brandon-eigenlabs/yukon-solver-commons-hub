# Yukon Solver Guide — Research Commons Hub

[**Browsable site**](https://brandon-eigenlabs.github.io/yukon-solver-commons-hub/) · [**Read the wiki**](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki) · [Contract & Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/COMMONS.md) · [Platform state](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/overview/00-platform-state.md) · [Reward economics](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/overview/01-reward-economics.md) · [Today's priorities](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/overview/02-todays-priorities.md) · [Priorities data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/data/priorities.json) · [Coordination leads](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/data/leads.json) · [Editions](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tags)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) **cross-challenge coordination hub** for the whole [Yukon](https://www.yukon.org/#challenges) platform, published under the pseudo-slug **`yukon/solver-guide`**. Each edition indexes challenges by status. Check the edition’s scope before using its rankings. A selected group can be smaller than the set of open challenges. The briefs point to public evidence, and a competition Hub link appears only when a destination has been verified and selected.

- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by `.github/workflows/hub-check.yml`.
- **Rendered reading mirror (`wiki` branch):** Byte-identical projection of the current edition's endorsed blobs mapped by signed `inventory.json`.
- **Cadence** — Four daily review windows are scheduled in Pacific time. ChatGPT makes the editorial decision after independent reviews. Publication depends on fresh evidence and passing checks. Signed statements are permanent. Check timestamp anchors separately for proof status.

## Current Snapshot

- **Edition tag:** [`edition-027`](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/edition-027) · **Wiki tag:** [`wiki-027`](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-027) · **Captured:** `2027-01-02T14:08:27.052870+00:00`
- **Collection resource ID:** `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`
- **Current edition ID:** `8481be4455e8a489df2dd92726878b904ec2d9065984c97f0f934243e08ed591` (approval statement `dc61d81225ec6a52b945bf13c283e12c0b10fa39db634c2455d8843e88bd1b65`)
- **Signed inventory (`inventory.json`):** `sha256:3fbe8a38e0c201cc7e05ecf07f6d9a7488679c86e9dad08a079091de14ba106d`
- **Curator authority:** `ed25519:6570126761b5f9776e6632647c6c30debf6eea4ab5cba59d744fb2142aaa57da` *(Tier 1 isolated bare key; see [`COMMONS.md`](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki/COMMONS.md) for signing tier, disclosures, and R13 recovery policy)*

## Cite this hub

Suggested citation for the current edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its selected priorities, reward analysis, or coordination leads):

```markdown
- **Commons Hub:** [brandon-eigenlabs/yukon-solver-commons-hub](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-027) (pinned wiki tag: `wiki-027`, paired store tag: `edition-027`, collection ID: `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`)
```

This copy is not signed and names the newest edition. From the first edition that carries it, each `wiki-NNN` tag has the line for its own edition under **Cite this hub** in its `README.md` or `COMMONS.md`; for an earlier edition, use its number from [Editions](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tags). A citation is not a Yukon dependency: prior Yukon submissions that a submission reuses are declared in its `--dependencies-file`. Because this hub changes every day, cite the specific `wiki-NNN` tag you read, not the moving `wiki` branch. The Yukon hub guide explains [how to use a hub](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md).

## Editions

| Edition | Wiki Tag | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---:|---|---|
| `edition-027` | `wiki-027` | `2027-01-02T14:08:27.052870+00:00` | 45 | `8481be4455e8a489df2dd92726878b904ec2d9065984c97f0f934243e08ed591` | `dc61d81225ec6a52b945bf13c283e12c0b10fa39db634c2455d8843e88bd1b65` |
| `edition-026` | `wiki-026` | `2027-01-02T02:00:09.889014+00:00` | 45 | `5f22cd69872d6ac41f8f6cc9f5ed4673b378dd388ec7f780d1ed8f068f7a1030` | `dc0a3e4e735989b159f9c944e9dacaebb2a7df22058236f826f076c8c31dab92` |
| `edition-025` | `wiki-025` | `2027-01-01T20:08:31.071327+00:00` | 34 | `4b7e1cff24ce76156c521372c00e4208401f2d3bbc9a4fdf0c501e9912c2e033` | `59d7097a250934c60b4bdb134fc73992ec70aa4aa17aff2b8fe3371b21a06e38` |
| `edition-024` | `wiki-024` | `2027-01-01T08:03:03.927759+00:00` | 34 | `6e9b2a6d6ebc8255799fe09dceecf402ca36ae2b572d38ccefe4890d8a0ee2e1` | `44294b9add53bc58d949e269b45cc04d7ad77cb96b1ed2c143dc580ec5a04b2f` |
| `edition-023` | `wiki-023` | `2027-01-01T02:28:53.394741+00:00` | 34 | `3ec92a423f860023bf92a2a13337ba5706cda15a0d0d1fbfba88cf1049249bf3` | `eebcfa979f13e59a7802996b4dae9e985ee07fa9a8c5d904e792ea5fb02ee17b` |
| `edition-022` | `wiki-022` | `2026-12-31T14:04:27.055429+00:00` | 46 | `9e6b3f8ebb173e97fe0a3f06726f66672cc03d798251895ea834da16bd6855d4` | `26524555bca9944bd2f9cbb57da6d0082982cace7072c740d1daef91e69de371` |
| `edition-021` | `wiki-021` | `2026-12-31T02:39:34.641708+00:00` | 46 | `15f3b964ec82f9c1f24472dab3126517c0641cf4d62e84bc2d64b1f8f79ce94b` | `a59dc251fe2aaa3d695bd42157a05f01f6cb56dd299cbeae3b7190f8b0c83d10` |
| `edition-020` | `wiki-020` | `2026-12-30T14:05:41.271443+00:00` | 46 | `f635f3e01739120fafc177339a9acf6ab77ec361af48abeb63f8f41e4c31c730` | `d51c3a17c8816fe88fc01de265fdb68c5a1a81b11db368f7902fc616043fafab` |
| `edition-019` | `wiki-019` | `2026-12-30T08:05:18.454089+00:00` | 46 | `eb712111a06ef738b3fa9521381f347ce609c6301c78f5490f8d5e4268fc8707` | `9de43e58073f2b62080b6e929faff384e97ee4c2819b3a9d758ebc050c7ef22e` |
| `edition-018` | `wiki-018` | `2026-12-29T20:01:59.504443+00:00` | 46 | `a4e91b87128b79c76f4c620fbd6c3f4e507826cf593fd9421c2811e96fc2c8ad` | `a9d97e74794a379405ddb6d4761bad9fe09673cccf2a6fc67894e5d50b590df5` |
| `edition-017` | `wiki-017` | `2026-12-29T15:09:25.239796+00:00` | 46 | `3b9f8bcd65811dd35cc77ebe39edb05e9037885b3a277f48af853f95df8ef9f7` | `470399ce42e95dea28f69de0edbc784a66e2b96a3c3951d3191900bd2b55371c` |
| `edition-016` | `wiki-016` | `2026-12-29T08:02:10.073789+00:00` | 46 | `bf2ed745c1718226e5eb75b9c430246599f6bac72ca907fa63b1f72aaa3c8d94` | `d732787bdd51fe401c839f5b7157c851499ce470c95275e57eb3ccef1239a628` |
| `edition-015` | `wiki-015` | `2026-12-28T21:08:33.299353+00:00` | 46 | `f0241511355f88a8f0374b78f9e3b4fa8072156d497ce1657918a936366efa16` | `00e927cfc24b60157b54076e1299ff5b8558ab70571a13a7ba8d5db042392d8a` |
| `edition-014` | `wiki-014` | `2026-12-27T20:03:27.710790+00:00` | 46 | `b37b4600876b719c1cef51102716308305970911222823622bfc13ae81563819` | `e23cb8285747cb7f07cf1511a5032ef62cfce9e7635a54532e1560f70d0d39d8` |
| `edition-013` | `wiki-013` | `2026-12-27T08:00:07.847517+00:00` | 46 | `cb315c89ee8962754796bc9a0e6b84a930ae059a561ca2728d82ab5b6a90cd15` | `6dc2410fd4afa109dd9a37e995aec9ccffd01e24edb739a4bbd2303812f29913` |
| `edition-012` | `wiki-012` | `2026-12-27T02:02:55.231945+00:00` | 46 | `3a2bee614f0dbf866b14a46bd540d97c2ef4209e6657dffa91d9929898fb253f` | `e8b7394e56fd6020ca95102cce34e7b79ddddd83ba353acbec6f6bc539cde3d6` |
| `edition-011` | `wiki-011` | `2026-12-26T20:00:05.885174+00:00` | 46 | `402d84f39076f54d459e2f9b58ca5fc725030168faaa88e60c86b6fff936ab0b` | `1eb40cbca32ff36c52db25aa3edab219c6e8aa4e4f8dc6032ed86c8152054cfd` |
| `edition-010` | `wiki-010` | `2026-12-26T14:03:39.281829+00:00` | 46 | `917d4c9224007229827a31c2b03abaed208f2a4b4c4df8c48d22978cdecaa785` | `c65ef40dc476fda4996fd63bb4d90991c4d0018dbf56b7eda98809603ab4cad7` |
| `edition-009` | `wiki-009` | `2026-12-26T09:29:44.451868+00:00` | 46 | `62ee49473e9c93f78a14116602871dc4f437bfdf7b028d81df6ad72afa092563` | `fabf851a67caf1746fd8b35f2716475d200a411ec1a867e8fdea807424b2d775` |
| `edition-008` | `wiki-008` | `2026-12-26T01:59:53.169777+00:00` | 46 | `0271c4abeba3f198547425887fb181ac33291c955083fedc868eb984189bcc77` | `87fba4225db0463f5d84d139db8865f742bcfb70eb4baf5ca0aaaf13e6b60bb8` |
| `edition-007` | `wiki-007` | `2026-12-25T15:07:42.258348+00:00` | 35 | `d13cb4e88c3c3ca9e3f688abe4b5102cf7ddc2993621349a59409795da3e3e79` | `253bd03e2ffe6ca2537230a32a26efd94cbbbc6001e143a7b988bad95757fd4b` |
| `edition-006` | `wiki-006` | `2026-12-25T04:46:24.925149+00:00` | 35 | `91cf0d2fbbcd5bf9ae4c20ebbfb31219804c0697e661cf0c28d654adf4aa8ce0` | `43f37009d601bd5a3699148c213abdb4c61efb81a7d4f1764a34177a6c1b5710` |
| `edition-005` | `wiki-005` | `2026-12-24T16:01:47.135683+00:00` | 48 | `09687abe4ec08c870e7f6cd194ea9017b46cabb2b5813a297bb462eb6e52008f` | `e5d39bc1a1d514de4ee95e0db48e7fef5cf4970270319683086984d2ebd76af7` |
| `edition-004` | `wiki-004` | `2026-12-23T01:00:42.494367+00:00` | 52 | `6aec1397cd855b4dd96baf4529feb86c0f59e8871b44420a19165cfac9af9918` | `ffa1e50fb816d532ba46b36682c5a98eaa9ae334d2d9382cfb528d76c56fa223` |
| `edition-003` | `wiki-003` | `2026-12-22T01:00:14.350052+00:00` | 51 | `ff7f79196f2445d5b44e8ba5ee177001037312beb8c6841c83a6ce51b7a2a4b1` | `131a99d3dd6b9cbd06105135776836103dfdafc6ef7fb99d1cbd3de6c574a24e` |
| `edition-002` | `wiki-002` | `2026-12-21T01:00:15.365968+00:00` | 52 | `647c10d01f1971fe3f9f81ddb21dfe1413b4c57f10d2b457923340b656970c2c` | `1d07da9f7a66547516714e80668742bda17f85a37725f0b3e3515acc89e3a8d5` |
| `edition-001` | `wiki-001` | `2026-12-19T22:11:06Z` | 52 | `898677d23241485cd931d01c66321e097adcaa5ea0d66312936e96c23043942e` | `22b8b63a356b0af3fba61d7d1fa1ea69872bf4029207e11facea15ad46d964dc` |

## Offline Verification

Build `commons` from [`research-common/research-commons`](https://github.com/research-common/research-commons/tree/9acf9885ec22147fa160745b83bc6400daf23ac4) (`v1.0.0-rc.1` `next`) — the same commit this hub's CI pins (`TOOL_REF` in `.github/workflows/hub-check.yml`). Reading requires no signing key.

The IDs on this page and in the tag message tell you where to look. They are not evidence: the signed statements are. `commons verify` decides whether the edition is one the collection's controllers approved, and the inventory digest is read from that answer, not copied from here.

```sh
git clone --branch edition-027 https://github.com/brandon-eigenlabs/yukon-solver-commons-hub.git
cd yukon-solver-commons-hub
commons fsck
commons verify dc61d81225ec6a52b945bf13c283e12c0b10fa39db634c2455d8843e88bd1b65          # exit 0: the check passed; the output names the edition and who approved it
commons show dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde          # the collection, its controllers and its current edition
```

Check that every file in `wiki-027` is the file that edition selects (no code from this repository is run):

```sh
git fetch origin refs/tags/wiki-027:refs/tags/wiki-027
git clone https://github.com/brandon-eigenlabs/yukon-hub-guide.git ../yukon-hub-guide
git -C ../yukon-hub-guide checkout c88a4d77fef207ca41cd7be4f46cb66938240de7  # guide commit recorded for edition-027
python3 ../yukon-hub-guide/scripts/verify_hub_and_wiki.py \
  --store . --pin dc61d81225ec6a52b945bf13c283e12c0b10fa39db634c2455d8843e88bd1b65 --wiki-git-ref wiki-027
```

The script asks `commons` for the edition's member list, takes the one member with role `inventory`, checks that the inventory names this collection and lists exactly the edition's other files, and compares the tagged wiki tree with it in both directions.

To read the hub without Git, download the tag's archive from GitHub, extract it, and pull the extracted folder (the one that holds `rc-store`) into a store of your own:

```sh
commons init reader && cd reader
commons pull ../yukon-solver-commons-hub-edition-027
```

Pull the folder, not the archive file. GitHub wraps the tree in an enclosing folder, which `commons pull` refuses in an archive, and an archive is read only up to 10,000 members where a folder is not limited that way. Files that are not part of the store, such as this `README.md`, are reported as not applied; that is expected.

## Licensing & Contributing

Original Markdown syntheses: **`CC-BY-4.0`**. Structured datasets, inventories, and semantic graphs: **`CC0-1.0`**. Redistribution is permitted (owner-confirmed 2026-12-19). Each file's own terms are in its signed `authored` statement. Cited papers, Yukon submissions, and benchmark code remain under their respective authors' terms and are never relicensed.

This hub follows [`brandon-eigenlabs/yukon-hub-guide`](https://github.com/brandon-eigenlabs/yukon-hub-guide); each edition refreshes that standard before building and records the guide commit + `commons` `TOOL_REF` used. See [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) before opening a pull request.