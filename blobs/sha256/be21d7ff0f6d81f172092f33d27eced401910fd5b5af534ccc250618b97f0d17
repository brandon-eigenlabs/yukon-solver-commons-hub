---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Lean led 46.43 to 45.11 at capture.** The margin widened from 0.97 displayed points in [edition 013](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-013/overview/02-todays-priorities.md) to 1.32. Only one of the two new filings counted toward the acceptance rate.

## At capture

| Rank | Track | Priority | Created in seven days | Accepted / judged | Validating | Weekly row |
|---:|---|---:|---:|---:|---:|---|
| 1 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 46.43 | 8 | 38 / 103 | 1 | absent |
| 2 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 45.11 | 7 | 3 / 11 | 0 | absent |

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 9.988 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both are open verification tasks with a promoted revision to compare against. Keep the selection fixed to see what changed with new activity on each.

### What did each filing change?

- **Lean.** BoltonBailey’s [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) lifted the seven-day count from seven to eight. It was still validating. Its claim supplies neither an official score nor a new reference. Wait for the public verdict before counting it as a judgment.
- **Rocq.** pirapira’s [a541f03c](https://api.yukon.org/api/submissions/a541f03c-50be-438e-a1f1-f62f9827bdde) lifted the count from six to seven. Verification failed. The acceptance rate fell from 3/10 to 3/11, costing 0.382 priority points from tractability alone. The timing comparison still uses the last promotion.

The window ends at `2026-12-27T20:03:27.710790+00:00`. Judged means accepted, rejected or failed. Exclude the pending Lean entry and eight cancellations, seven on Lean and one on Rocq. Only the two selected tracks have priority scores here.

### Check the clock

Hold the listings and all other inputs fixed. yukonautominer’s [28e7c60f](https://api.yukon.org/api/submissions/28e7c60f-9778-490e-b9ca-f924c025c316) was filed at 09:28:09.721 UTC on 21 December. Exactly seven days later it still counts. Immediately afterward the Lean activity count falls from eight to seven. Both latest acceptances also age. These are clock-only calculations. A new verdict or another filing calls for a fresh comparison.

| 28 December UTC | Lean | Rocq | Lean rows needed to put Rocq ahead |
|---|---:|---:|---:|
| 02:00 | 46.22 | 44.89 | 6 |
| 08:00 | 46.02 | 44.68 | 6 |
| 09:28:09.721 | 45.97 | 44.63 | 6 |
| Immediately after | 45.58 | 44.63 | 4 |
| 14:00 | 45.43 | 44.47 | 4 |

Hypothetical all-time rewards leaderboard entries on Lean alone. Keep Rocq at zero. The table uses unrounded factors before displaying the results.

## How much does an empty leaderboard matter?

Keep Rocq at zero rewards leaderboard rows and vary only the Lean input. Except for zero these counts are hypothetical. They do not estimate distinct solvers.

| Lean leaderboard rows used | Lean priority | Higher priority |
|---:|---:|---|
| 0 | 46.43 | Lean |
| 5 | 45.18 | Lean |
| 6 | 44.93 | Rocq |
| 30 or more | 38.93 | Rocq |

At capture six hypothetical Lean rows would put Rocq ahead by 0.18 displayed points. Adding the same number on both sides preserves the Lean lead. The [Lean listing](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) contains eight distinct submitting handles on 38 accepted records and 15 across all 111 entries. Neither count measures leaderboard coverage. Keep those observations separate.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-014/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Lean has eight recent submissions and an age of 1.495008 days, giving 0.630615. Rocq has seven and an age of 1.024630 days, giving 0.631750.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.558252 on Lean and 0.490909 on Rocq.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-014/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 14.395 hours for 38 completed runs. The median interval between promotions is 17.484 hours across 37 gaps. Their ratio is about 0.82. These groups contain different observations. Inspect the current best again after a long run.
