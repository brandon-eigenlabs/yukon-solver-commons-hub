---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Lean led 46.71 to 44.26 at capture.** The gap widened from 0.19 to 2.45 points. The two tracks had exactly the same submission IDs as [edition 011](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-011/overview/02-todays-priorities.md). A promotion, a failure and the rolling window all changed the calculation.

## At capture

| Rank | Track | Priority | Created in seven days | Accepted / judged | Validating | Weekly row |
|---:|---|---:|---:|---:|---:|---|
| 1 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 46.71 | 7 | 38 / 103 | 0 | absent |
| 2 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 44.26 | 6 | 2 / 9 | 1 | absent |

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 11.971 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both are open verification tasks with a promoted revision to compare against. Keep the selection fixed to see what changed with new activity on each.

### What changed without a new submission?

- **Lean.** The promotion of BoltonBailey’s [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20) replaced the 23 December filing as the most recent accepted submission by creation time. Meanwhile yukonautominer’s [c6d575b1](https://api.yukon.org/api/submissions/c6d575b1-5f1e-494d-9df4-f85db79cdfd1), a failed attempt, passed seven days of age just after 26 December at 23:49:46.716 UTC. The count fell from eight to seven, but the fresher acceptance more than offset the drop. Momentum added 1.546 points overall. Tractability added 0.087 as the rate went from 37/102 to 38/103.
- **Rocq.** hashsmasher420’s [b3583cb8](https://api.yukon.org/api/submissions/b3583cb8-dc55-4234-b3b0-1476a650ce14) failed without an official score. It still entered the judged denominator. The acceptance rate fell from 2/8 to 2/9, costing 0.389 points from tractability. Aging cost another 0.236 from momentum.

The window ends at `2026-12-27T02:02:55.231945+00:00`. Judged means accepted, rejected or failed. Exclude the validating Rocq entry and eight cancellations (seven Lean and one Rocq). Factor effects above are rounded separately. Other challenges have no priority score here.

### Check the clock

No filing in either selection ages out in the next day. Holding all other inputs fixed, the age of the latest accepted filing still changes both scores. These examples replay the captured data. Refresh verdicts and the rolling counts before using the order.

| UTC on 27 December | Lean | Rocq |
|---|---:|---:|
| 08:00 | 46.49 | 44.04 |
| 14:00 | 46.27 | 43.82 |
| 20:00 | 46.05 | 43.60 |

## How much does an empty leaderboard matter?

Keep Rocq at zero rewards leaderboard rows and vary only the Lean input. Except for zero these counts are hypothetical. They do not estimate distinct solvers.

| Lean leaderboard rows used | Lean priority | Higher priority |
|---:|---:|---|
| 0 | 46.71 | Lean |
| 9 | 44.46 | Lean |
| 10 | 44.21 | Rocq |
| 30 or more | 39.21 | Rocq |

Ten hypothetical Lean rows would put Rocq ahead by 0.05 displayed points at capture. Adding the same number of rows on both sides preserves the Lean lead. The [Lean listing](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) contains eight distinct submitting handles on 38 accepted records and 15 across all 110 entries. Neither count measures leaderboard coverage. Keep those observations separate.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-012/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Lean has seven recent submissions and an age of 0.744632 days, giving 0.641910. Rocq has six and an age of 0.701682 days, giving 0.626134.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.558252 on Lean and 0.455556 on Rocq.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-012/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 14.395 hours for 38 completed runs. The median interval between promotions is 17.484 hours across 37 gaps. Their ratio is about 0.82. These groups contain different observations. Inspect the current best again after a long run.
