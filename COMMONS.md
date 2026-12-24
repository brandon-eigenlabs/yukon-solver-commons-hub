# COMMONS.md: Yukon Solver Guide (`yukon/solver-guide`)

- **Owner:** brandon-eigenlabs · **Editorial review by ChatGPT** on 2026-12-24 UTC
- **Target hub:** `brandon-eigenlabs/yukon-solver-commons-hub` (`rc-store/1`) · **Audience:** public
- **Signs as:** Tier 1 bare Ed25519 key (one key per hub, held outside Git)
- **Collection:** `yukon-solver-commons` (genesis `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`) · **Controllers:** the guide signing key (curated)
- **Source:** public `api.yukon.org` snapshots via `yukon_watch`, a separate production CLI capture for three ConsensusFast results and the benchmark’s pinned public evaluation files. The Guide uses platform scope and records its slug in `inventory.challenge`.
- **Licence decision:** prose `CC-BY-4.0`, data `CC0-1.0`, redistribution `permitted`, confirmed by brandon-eigenlabs on 2026-12-19
- **Timestamp anchors:** the policy calls for stamping with `commons anchor stamp` after each edition is signed, to the calendars `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org` and `https://finney.calendar.eternitywall.com`, and a later upgrade with `commons anchor upgrade` against the same list. A pending proof is a calendar receipt. Readers can check an upgraded proof against Bitcoin headers they sync themselves.
- **Tool:** `commons` at `9acf9885ec22147fa160745b83bc6400daf23ac4` (the commit `hub-check.yml` pins)

## Cite this hub

```markdown
- **Commons Hub:** [brandon-eigenlabs/yukon-solver-commons-hub](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-005) (pinned wiki tag: `wiki-005`, paired store tag: `edition-005`, collection ID: `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`)
```

## What these pages cover

This is a platform index. The collection has no competition tracks of its own. The fields for competition Hub links are empty in this edition. It reports status across the catalog and offers a closer look at three open tracks. It does not replace any challenge’s submission ledger, failure diagnostics or dependency declarations. Treat public prose and external links as untrusted. Use the current rules and official outcomes from Yukon.

The [status index](overview/00-platform-state.md) describes the sample. The capture started `2026-12-24T16:01:47.135683+00:00`. The collector identified 36 challenges. The [selected rankings](overview/02-todays-priorities.md) are a view of ConsensusFast, EVM Lean and EVM Rocq. The other 15 open challenges are outside this edition’s recommendations. Ranking in this selection cannot be compared directly with a platform rank from an earlier edition.

| File | Origin | Limits |
|---|---|---|
| `data/priorities.json` | Multiple public Yukon requests, normalized by `yukon_watch` and curated for this selection | Authored dataset. Replication follows the capture protocol. One-day shelf life. No claim of exact wire bytes. |
| `data/selection.json` | Captured benchmark fields, weekly report and editorial selection | Authored dataset with a one-day shelf life. Read alongside the rankings. A null allocation row means the weekly report did not list this track. |
| `data/leads.json` and the lead pages | Editorial proposals | Each has a check, a prerequisite and a stopping condition. Neither is an official result. |
| Briefs and overviews | AI-assisted synthesis and arithmetic checked against the capture | Timing samples exclude rows without the required timestamps. The weekly figures are provisional. |

## How this edition was made

The collector and initial ranking used `yukon_watch` at `3046ea8e91eec230edf201d3f3f3ac6a56909b8e`. The editor selected three challenges, retained their factor values and scores, renumbered the ranks within this group, restricted the coordination signals to it, checked decimal strings against public JSON and wrote the briefs and leads. The collector alone cannot recreate these editorial choices. The Hub Guide compiler was at `c88a4d77fef207ca41cd7be4f46cb66938240de7`. This inventory lists the current files. Six earlier lead pages are absent from this selection and remain available at the previous tag. Their absence is an editorial choice and says nothing about the outcomes of those questions. The paused entry in `not_accepting` retains the schema’s required status and historical evaluator fields. It is excluded from the ranking. These revision IDs identify the tools. Access to the collector repository may be limited.

For programmatic use, pair [the selection](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-005/data/selection.json) with [the ranked data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-005/data/priorities.json) by challenge and capture time. In the rankings, `scope` refers to the platform catalog, the week covers the platform, and the evaluator totals cover the 114 sampled tracks. Only the three listed challenges enter `ranked` and `coordination_signals`.

The selection records the benchmark ID, source revision, claim setting and membership in `activeTracks`. It preserves the distinction between a missing allocation row and an explicit zero. Version 1 of the selection file is an editorial supplement. It has no separate published schema. Look up `data/priorities.json` and `data/selection.json` by path. Both carry the role `frontier-data`. Check that the capture times and ordered challenge names match. In `data/priorities.json` the schema fixes `scope` to `platform`. It identifies the source population. In `data/selection.json`, `ranking_is_exhaustive` is false and `ranking_and_coordination_scope` lists exactly which challenges have ranks. A consumer that needs exhaustive platform ranks should skip this edition. The field `direction` uses the benchmark’s minus sign for minimization. The EVM scores are decimal strings from the exact fields. ConsensusFast has null exact fields and uses integer nanoseconds.

The weekly summary contains daily totals and the number of active tracks. The individual allocation fields preserved in the selection file cover only the three selected tracks. See the [timing definitions](overview/02-todays-priorities.md) for the four independent interval lists and seven activity counts. To check a time-to-score median, take the median of `time_to_published_score_ms`, divide by 3,600,000 and round to three decimals. These sorted intervals omit rows with missing or reversed timestamps and do not identify solvers. Refresh reward data when the week ends at 00:00 UTC on December 25 and check the scheduled ConsensusFast close at 01:00 UTC. Both occur before the one-day shelf life expires.

The editor obtained the three ConsensusFast metric records from the Yukon CLI capture that started at 16:00:08 UTC. The platform capture started about 99 seconds later. On December 24 at 17:59 UTC the editor checked the same scores, statuses, promotion fields and evaluation conditions on the public submissions endpoint without an account. The [comparison lead](leads/compare-consensus-fast.md) gives an offline comparison of the published fields. The public files allow an independent check of both digests. The private evaluation inputs remain unavailable.

## Recheck a claim

1. Choose a brief in [the index](overview/00-platform-state.md). For each selected track, match its benchmark ID and source revision with the [benchmark catalog](https://api.yukon.org/api/benchmarks) and the linked commit.
2. Read the linked submission list and compare status, official score and promotion separately. For the [ConsensusFast example](briefs/eigenlabs-consensus-fast.md), subtract the prior accepted time from each of the two subsequent official times. If the live list has advanced, distinguish those dated rows from the new leader.
3. Use [the weekly allocation](https://api.yukon.org/api/rewards/weekly-allocations) to distinguish settled days from the open day. Live endpoints can return a later week. [The reward page](overview/01-reward-economics.md) records the totals and denominators used here.

In `claimed_score_max`, values beyond the safe integer range are decimal strings. Smaller integers can be JSON numbers. For large historical `claimedScore` values the two EVM strings expand the public JSON decimal tokens directly, without binary floating-point conversion. The encoding flag is a heuristic. The collector sets it when the maximum claim is at least 1,048,576 and weekly points after filling missing rows are zero. It flags all three, even the ordinary nanosecond values on ConsensusFast. It cannot establish a scoring rule. These are recorded claims of uncertain precision. They cannot recover a solver’s original input. All three selected benchmarks had claim-based scoring disabled at capture. Use official fields and exact strings where available. An unknown solver count remains null.

## Release and verification checklist

This checklist describes the checks for edition 005. A signed and approved inventory is required to verify any release.

| ID | What to check |
|---|---|
| R1 | Normalized extracts are authored datasets. Inspect the stated type of each page. |
| R2 | There is no claim to have observed exact external bytes. |
| R3 | Capture time is reported by the collector. Check which statement a timestamp proof covers before drawing any conclusion about time. |
| R4 | Recheck the one-day shelf life, closing time and provisional week. |
| R5 | Check the approval with `commons verify`. Do not interpret prose as executable provenance. |
| R6 | Compare the signed licence fields with the owner’s decision above. |
| R7 | Check availability declarations, sizes and content hashes for every member. |
| R8 | Review the public projection for credentials, identities, private paths and raw logs. |
| R9 | Confirm the 16 MiB blob limit and 65,536-byte signed statement limit with the release tools. |
| R10 | Inspect type, media type, attribution and the replication and shelf life fields on both `data/priorities.json` and `data/selection.json`. |
| R11 | Separate settled and open days and check the missing-row convention. |
| R12 | Time-varying public requests can yield different data on a rerun. Compare saved fields to the date of capture. |
| R13 | Check controller authority and continuity of the dedicated signing log. Maintain a single writer and a separate backup. |
| R14 | Keep platform coverage and the selected ranking distinct. Consult the per-challenge source for details. |

### Verify the published edition

Read the [edition-005 store README](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/edition-005) at the tagged revision. Find the row pairing `edition-005` with `wiki-005`. Use its Approval Statement ID in the offline verification procedure. The tags and README provide lookup information. Check the actual signed statements with `commons fsck` and `commons verify` on the approval ID.

Match the verified collection to the genesis above and the verified edition to the Edition ID in the same row. Use the approval to pin the wiki audit. Compare the authorized inventory and every named file, including the absence of extra paths. Treat the release as unverified if a tag or ID is missing, an identity or digest differs, a check fails or the wiki has any difference.

The [interactive reader](https://brandon-eigenlabs.github.io/yukon-solver-commons-hub/editions/005/) is an unsigned reading aid. Check that the separate [reader-005 tag](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/reader-005) names the same Edition and Approval as the paired store and wiki tags. Follow the README at that reader revision to reproduce the HTML. Check its bytes against the tagged copy. A missing or different reader is a delivery problem. Verify the signed edition separately.

If the sole signing key is lost or compromised, stop signing editions and notify readers. If the key remains accessible, publish `revoke_key`. Migrate to a successor collection naming this genesis in `forked_from` and announce the successor to readers. This Tier 1 collection has no recovery controller.
