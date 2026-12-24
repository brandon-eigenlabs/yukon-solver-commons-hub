---
id: compare-consensus-fast
title: "Check the ConsensusFast reference result"
role: lead
---

# Check the ConsensusFast reference result

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**State** `active-lead` · [Evidence and source](../briefs/eigenlabs-consensus-fast.md)

The reference pair on benchmark `406d22e1-3fcb-4fdf-bb30-eb1df902a546` is `b3645ab2-93c8-4f0e-9e91-974f31e7207a` followed by `c000ed94-edb1-4f41-95cc-04b72e09efe7`. Check their separate [official records](https://api.yukon.org/api/benchmarks/406d22e1-3fcb-4fdf-bb30-eb1df902a546/submissions).

Use the [published profile](https://github.com/Layr-Labs/consensus-fast-public/blob/4324f3d69b5fc155594e0782e3b9340a6e58491a/profiles/dev/profile.json) (`consensus-fast-dev-v5`) and [evaluation rules](https://github.com/Layr-Labs/consensus-fast-public/blob/4324f3d69b5fc155594e0782e3b9340a6e58491a/RULES.md). The public run can establish a comparison under its own inputs. Official timing requires the Yukon evaluation. The rules name the same frozen profile for scoring. Local development runs use public seeds. For graded runs the evaluator holds the key until the whole challenge ends. The [scoring rules](https://github.com/Layr-Labs/consensus-fast-public/blob/4324f3d69b5fc155594e0782e3b9340a6e58491a/RULES.md#L159-L166) describe how to check a later release of those inputs.

Use the two accepted results above and the intervening rejection `f30463b5-36cd-4b92-836a-dbf7cc745391`. Compare the three `officialMetrics` records with `comparison_profile` in [the selection](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-005/data/selection.json). They agree on the profile ID, profile digest, contract digest and seed commitment. The profile digest covers [the complete directory](https://github.com/Layr-Labs/consensus-fast-public/tree/4324f3d69b5fc155594e0782e3b9340a6e58491a/profiles/dev), including four scenario files. The editor reproduced that digest and the contract digest from the pinned public tree using the file ordering and lengths in [the evaluator’s digest procedure](https://github.com/Layr-Labs/consensus-fast-public/blob/4324f3d69b5fc155594e0782e3b9340a6e58491a/scripts/common.py#L28-L72). Hashing just `profile.json` will give a different digest. The commitment cannot supply the private evaluation inputs.

### Check the public records

At 17:59 UTC on December 24 the public list returned all the metric fields without a login. Alternatively use `yukon submissions 406d22e1-3fcb-4fdf-bb30-eb1df902a546 --all --json` with the production profile. Save the official list as `submissions.json` and the selection from this verified edition as `selection.json`. Keep the full list local. Run this read-only check in the directory with those two files using jq 1.6 or newer.

```sh
jq -e --slurpfile guide selection.json '
.submissions as $rows |
$guide[0].comparison_profile as $p |
$guide[0].official_comparison as $cases |
($guide | length) == 1 and
($cases | length) == 3 and
([$cases[].submission_id] | unique | length) == 3 and
all($cases[];
  . as $case |
  [$rows[] | select(.id == $case.submission_id)] as $matches |
  ($matches | length) == 1 and
  ($matches[0] |
    .benchmarkId == $case.benchmark_id and
    .createdAt == $case.created_at and .scorePublishedAt == $case.score_published_at and
    has("promotionFinishedAt") and .promotionFinishedAt == $case.promotion_finished_at and
    .status == $case.status and has("promotionStatus") and
    .promotionStatus == $case.promotion_status and
    .officialScore == $case.official_ns and
    (.officialMetrics |
      .profile_compliant == true and $p.profile_compliant == true and
      .profile_id == $p.profile_id and
      .profile_sha256 == $p.profile_sha256 and
      .contract_sha256 == $p.contract_sha256 and
      .seed_commitment == $p.seed_commitment)))
' submissions.json
```

A successful comparison prints `true` and exits with status zero. It checks the presence of one record per ID, the creation, score publication and promotion finish timestamps, the outcomes and the evaluation fields. For the rejection, the promotion status and finish time are both null. It does not verify the private run, check the current leader or authenticate the two files. Use only the dated time differences if the fields are missing.

## Hypothesis

An older comparison may still use 121,614,416 ns. The accepted result at capture was 64 ns faster.

## Test protocol

Compare the current full-track source and best accepted result with the dated brief. Recompute the difference in nanoseconds. Keep the public development run and the official measurement in separate columns.

## Proof or resource obligation

Match the benchmark ID, lower-is-better scoring direction and official profile consensus-fast-dev-v5. Check the profile and contract digests and seed commitment in data/selection.json against the official records. Record both accepted submission IDs and check that the reference was promoted.

## Stop criteria

Stop if the track is closed, the source has moved or the profile differs. If the official fields are unavailable or disagree, report only the recorded time difference. Refresh the reference before interpreting a new comparison.
