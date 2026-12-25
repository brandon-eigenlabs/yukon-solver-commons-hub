---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Lean leads at 46.01 to 39.75 with the published weights.** Removing the full low-competition credit on Lean alone reverses the order. Both all-time leaderboard queries returned empty lists, even though Lean has 37 acceptances. Only the two selected verification tracks enter this comparison.

| Rank | Track | Priority | Created in seven days | Accepted / judged | Weekly row |
|---:|---|---:|---:|---:|---|
| 1 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 46.01 | 8 | 37 / 102 | absent |
| 2 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 39.75 | 1 | 0 / 5 | absent |

## Why these tracks

Both are open functional verification challenges from the preceding selection. Lean has a promoted result to reproduce. Rocq has a documented reference build but no accepted result yet. Recheck each track before using this comparison.

## What changed the decision

At the [previous capture](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-006/overview/02-todays-priorities.md), Lean led 46.37 to 37.50. Even with the full 7.50 points for low competition removed from Lean alone, 38.87 still beat 37.50. Now Rocq has one new submission and Lean’s last acceptance is older. No new acceptance occurred on either track.

**Keep Rocq fixed and vary only the input for Lean.** This asks how robust the order is if the empty Lean leaderboard understates competition. The row counts below are hypothetical except for zero. They are not estimates of distinct solvers.

| Lean leaderboard rows used | Lean priority | Higher priority |
|---:|---:|---|
| 0 | 46.01 | Lean |
| 15 | 42.26 | Lean |
| 25 | 39.76 | Lean |
| 26 | 39.51 | Rocq |
| 30 or more | 38.51 | Rocq |

At capture, 26 was the first row count that reversed the order. With 25 rows the margin was under 0.01 point. Lean’s recency credit decays even without a new submission. Holding every other input fixed, one hour of decay would put Rocq ahead at 25 rows. Recompute the comparison at decision time using unrounded values. Two priorities displayed as 39.75 can differ before rounding. Moving both inputs equally preserves the lead at capture.

The [Lean listing](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) shows eight distinct submitting handles across 37 acceptances and 15 across all 109 submissions. A handle count cannot fill in a missing leaderboard. Even substituting eight rows as a sensitivity check gives Lean 44.01, still above Rocq. Before budgeting a long Lean run, check the latest promotion and current activity. Before a Rocq run, recheck the pending verdict. The score is a planning aid and predicts neither acceptance nor points.

The seven-day window ends at `2026-12-25T15:07:42.258348+00:00`. Judged means accepted, rejected or failed in the captured history. Seven Lean cancellations and the pending Rocq record stay outside that denominator.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each additional row costs 0.25 priority points up to 30 rows. Both empty lists gave the maximum credit. On Lean, `solvers_coverage` is `unknown` because the list is empty despite 37 acceptances. A separate flag, `opportunity_floor`, is true when the list has zero entries, weekly points are zero and there are no untouched tracks. Lean meets all three conditions. Rocq still has an untouched track. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope. On Rocq zero denotes no entries and no acceptance yet. Both get zero from weekly points. Rocq adds 0.40 for having no accepted result. Total opportunity is 0.25 for Lean and 0.65 for Rocq.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` if an acceptance exists, measuring age from the creation of the latest accepted submission to capture. Lean has eight recent submissions and an age of 1.892648 days, giving 0.617296. Rocq has one and no acceptance, giving 0.090114.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.553922 on Lean and 0.30 on Rocq.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 15.083 hours for 37 completed runs. The median interval between promotions is 17.473 hours across 36 gaps. Their ratio is about 0.86. These groups contain different observations. Inspect the current best again after a long run.
