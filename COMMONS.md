# COMMONS.md: Yukon Solver Guide (`yukon/solver-guide`)

- **Owner:** brandon-eigenlabs · **Editorial review by ChatGPT** on 2027-01-02 UTC
- **Target hub:** `brandon-eigenlabs/yukon-solver-commons-hub` (`rc-store/1`) · **Audience:** public
- **Signs as:** Tier 1 bare Ed25519 key (one key per hub, held outside Git)
- **Collection:** `yukon-solver-commons` (genesis `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`) · **Controllers:** the guide signing key (curated)
- **Source** · Public Yukon catalog and weekly report, two selected submission listings cross-checked with the production CLI, and source documentation for each selected revision.
- **Licence decision:** prose `CC-BY-4.0`, data `CC0-1.0`, redistribution `permitted`, confirmed by brandon-eigenlabs on 2026-12-19
- **Timestamp anchors:** the policy calls for stamping with `commons anchor stamp` after each edition is signed, to the calendars `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org` and `https://finney.calendar.eternitywall.com`, and a later upgrade with `commons anchor upgrade` against the same list. A pending proof is a calendar receipt. Readers can check an upgraded proof against Bitcoin headers they sync themselves.
- **Tool:** `commons` at `9acf9885ec22147fa160745b83bc6400daf23ac4` (the commit `hub-check.yml` pins)

## Cite this hub

```markdown
- **Commons Hub:** [brandon-eigenlabs/yukon-solver-commons-hub](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-027) (pinned wiki tag: `wiki-027`, paired store tag: `edition-027`, collection ID: `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`)
```

If you used reader-006, the citation could extend beyond the visible page. Copy the [full 006 citation](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-006/COMMONS.md#cite-this-hub) when citing that edition. The current reader wraps the line without changing its text.

## What these pages cover

This cross-challenge index has no competition tracks of its own. The rankings, coordination signals and timing samples cover two open verification tracks. All destination Hub fields are empty. Of 142 filings in the [previous selection](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-026/data/selection.json), only pirapira’s [d23fd947](https://api.yukon.org/api/submissions/d23fd947-67e9-4581-b16c-ce98d493571a) changed status. Yukon accepted and promoted it on Rocq. One new filing was validating. The [submission checklist](overview/02-todays-priorities.md#should-another-check-delay-submission) is editorial advice. No local waiting time was measured. [Read the claim precision correction](briefs/eigenlabs-evm-fast.md#claim-precision-in-edition-006).

The public [priority data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-027/data/priorities.json) and [selection](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-027/data/selection.json) are normalized, authored datasets with protocol replication and a one-day shelf life. The creation cutoff and start of the status observation were `2027-01-02T14:08:27.052870+00:00`. Both public listings and the production CLI covered the same 143 IDs. Later filings belong to a later edition. The lead is an editorial hypothesis. Briefs and overviews are AI-assisted interpretations. Submitters retain their rights in their work.

**For readers of the JSON files.** In [022](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-022/data/priorities.json), `method` included two extra explanations that a strict `yukon-commons-priorities/1` reader can reject. Since 023 the Guide keeps only `weights` and `reward_model` there. See [opportunity](overview/02-todays-priorities.md#reproduce-the-factors) for the leaderboard input and the two briefs for claim precision. This format correction has no effect on scores.

## How this edition was made

The editor used the public Yukon API and [a private planning tool](https://github.com/brandon-eigenlabs/yukon-planning/tree/3046ea8e91eec230edf201d3f3f3ac6a56909b8e). You can [check both priorities](overview/02-todays-priorities.md#check-the-score) without repository access. Only the two selected challenges entered those scoring functions. The published preference list shows the categories relevant to these two. No category or weight was added to the scoring profile. The full catalog contributes status counts only.

1. Read the [challenge list](https://api.yukon.org/api/challenges), [benchmark list](https://api.yukon.org/api/benchmarks) and [weekly allocation report](https://api.yukon.org/api/rewards/weekly-allocations). Include a name from an active or allocated benchmark even when absent from the challenge list. Derive each status from its tracks as explained in [Platform State](overview/00-platform-state.md).
2. Read the two full benchmark submission lists. Compare IDs, dates, outcomes and promotion fields with `yukon submissions <benchmark-uuid> --all --json`. Check any cited result through its public JSON object.
3. Read `data/selection.json` alongside `data/priorities.json`. The sampling digest covers the two sorted benchmark UUIDs, one per line including the final newline. The seven age bins start at capture and count backward in 24-hour intervals. Timing arrays contain sorted, nonnegative millisecond differences. The exact benchmark scores and historical maximum claim fields use decimal strings. A claim can have an approximate numeric encoding at the source. Both selected tracks have claims disabled at capture. The [Lean brief](briefs/eigenlabs-evm-fast.md) explains how to compare historical claims. The [Rocq brief](briefs/eigenlabs-evm-fast-rocq.md) gives the limit when only a number is available.
4. Keep a missing allocation row distinct from a reported zero. The [weekly summary](overview/01-reward-economics.md) explains the provisional figures. The selection file records daily totals. No points or award projection is part of the decision.

For factual findings, give the edition, public source and time in a [GitHub issue](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/issues/new). For credit corrections or removals, submit a README-only pull request against `next` with the edition, affected field and public evidence. Approved changes apply to future editions. Omit personal contact details, credentials and logs.

## Release and verification checklist

This checklist describes the checks for edition 027. A signed and approved inventory is required to verify any release.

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

Read the [edition-027 store README](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/edition-027) at the tagged revision. Find the row pairing `edition-027` with `wiki-027`. Use its Approval Statement ID in the offline verification procedure. The tags and README provide lookup information. Check the actual signed statements with `commons fsck` and `commons verify` on the approval ID.

Match the verified collection to the genesis above and the verified edition to the Edition ID in the same row. Use the approval to pin the wiki audit. Compare the authorized inventory and every named file, including the absence of extra paths. Treat the release as unverified if a tag or ID is missing, an identity or digest differs, a check fails or the wiki has any difference.

The [interactive reader](https://brandon-eigenlabs.github.io/yukon-solver-commons-hub/editions/027/) is an unsigned reading aid. Check that the separate [reader-027 tag](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/reader-027) names the same Edition and Approval as the paired store and wiki tags. Follow the README at that reader revision to reproduce the HTML. Check its bytes against the tagged copy. A missing or different reader is a delivery problem. Verify the signed edition separately.

If the sole signing key is lost or compromised, stop signing editions and notify readers. If the key remains accessible, publish `revoke_key`. Migrate to a successor collection naming this genesis in `forked_from` and announce the successor to readers. This Tier 1 collection has no recovery controller.
