---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Lean led 46.49 to 45.52 at capture.** The gap narrowed from 2.45 to 0.97 displayed points. The same 121 submissions as in [edition 012](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-012/overview/02-todays-priorities.md) now include one more Rocq acceptance.

## At capture

| Rank | Track | Priority | Created in seven days | Accepted / judged | Validating | Weekly row |
|---:|---|---:|---:|---:|---:|---|
| 1 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 46.49 | 7 | 38 / 103 | 0 | absent |
| 2 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 45.52 | 6 | 3 / 10 | 0 | absent |

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 9.988 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both are open verification tasks with a promoted revision to compare against. Keep the selection fixed to see what changed with new activity on each.

### What changed without a new submission?

- **Lean.** All 110 submissions kept their outcomes. Seven remained in the seven-day window. As the latest accepted filing aged, its contribution to momentum fell by 0.225 priority points.
- **Rocq.** pirapira’s [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893) moved from validating to accepted and promoted. The fraction accepted rose from 2/9 to 3/10. That raised priority by 1.089 points from tractability. The newer accepted filing raised it by another 0.167 from momentum, even though the seven-day count stayed at six.

The window ends at `2026-12-27T08:00:07.847517+00:00`. Judged means accepted, rejected or failed. The only exclusions from those denominators are eight cancellations, seven on Lean and one on Rocq. Factor changes are rounded separately. Only the two selected tracks have priority scores here.

### Check the clock

No filing in either selection ages out before 08:00 UTC on 28 December. The latest accepted filing on each still ages. These examples change only the time in the calculation. Recheck the two listings and leaderboard coverage before acting.

| Time in UTC | Lean | Rocq |
|---|---:|---:|
| 27 Dec 14:00 | 46.27 | 45.29 |
| 27 Dec 20:00 | 46.05 | 45.06 |
| 28 Dec 02:00 | 45.84 | 44.84 |

## How much does an empty leaderboard matter?

Keep Rocq at zero rewards leaderboard rows and vary only the Lean input. Except for zero these counts are hypothetical. They do not estimate distinct solvers.

| Lean leaderboard rows used | Lean priority | Higher priority |
|---:|---:|---|
| 0 | 46.49 | Lean |
| 3 | 45.74 | Lean |
| 4 | 45.49 | Rocq |
| 30 or more | 38.99 | Rocq |

Four hypothetical Lean rows would put Rocq ahead by 0.03 displayed points at capture. Adding the same number on both sides preserves the Lean lead. The [Lean listing](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) contains eight distinct submitting handles on 38 accepted records and 15 across all 110 entries. Neither count measures leaderboard coverage. Keep those observations separate.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-013/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Lean has seven recent submissions and an age of 0.992695 days, giving 0.632895. Rocq has six and an age of 0.522317 days, giving 0.632821.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.558252 on Lean and 0.510000 on Rocq.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-013/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 14.395 hours for 38 completed runs. The median interval between promotions is 17.484 hours across 37 gaps. Their ratio is about 0.82. These groups contain different observations. Inspect the current best again after a long run.
