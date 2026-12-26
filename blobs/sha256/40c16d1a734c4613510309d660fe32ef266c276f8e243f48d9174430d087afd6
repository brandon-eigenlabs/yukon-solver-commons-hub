---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Lean leads at 45.26 to 42.33 with the published weights.** The display gap shrank from 3.17 to 2.93 points. One new Rocq filing raised recent activity. A different run failed, lowering the fraction accepted among judged Rocq results. The activity effect was larger. Neither official best changed.

| Rank | Track | Priority | Created in seven days | Accepted / judged | Validating | Weekly row |
|---:|---|---:|---:|---:|---:|---|
| 1 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 45.26 | 8 | 37 / 102 | 1 | absent |
| 2 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 42.33 | 5 | 1 / 7 | 2 | absent |

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 9.536 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both are open verification tasks with a promoted revision to compare against. Keep the selection fixed to see what changed with new activity on each.

### Why the gap narrowed

[Edition 009](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-009/overview/02-todays-priorities.md) put Lean ahead 45.41 to 42.24. Lean stayed at eight recent filings. Its latest acceptance aged, costing about 0.143 points. Rocq rose from four to five recent filings. After allowing for the age of its acceptance, it gained about 0.421 points from momentum and lost 0.333 from tractability. These changes use unrounded inputs. The other three factors stayed fixed.

The window ends at `2026-12-26T14:03:39.281829+00:00`. Judged means accepted, rejected or failed. A failed run counts here even without a score. Exclude three validating entries and eight cancellations (seven Lean, one Rocq). Other challenges have no priority score here.

## How much does an empty leaderboard matter?

Keep Rocq at zero rewards leaderboard rows and vary only the Lean input. Except for zero these counts are hypothetical. They do not estimate distinct solvers.

| Lean leaderboard rows used | Lean priority | Higher priority |
|---:|---:|---|
| 0 | 45.26 | Lean |
| 11 | 42.51 | Lean |
| 12 | 42.26 | Rocq |
| 30 or more | 37.76 | Rocq |

At capture, 12 was the first count that reversed the order, down from 13 in edition 009. Equal changes to both counts preserve the lead. The [Lean listing](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) has eight submitting handles across 37 acceptances and 15 across all 110 submissions. Handles cannot fill in leaderboard data. At 11 hypothetical rows on Lean alone, Lean would lead by 0.18 points. At 12, Rocq would lead by 0.07 on the displayed scores. Recheck both lists and the new verdicts before choosing.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-010/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Lean has eight recent submissions and an age of 2.848169 days, giving 0.587356. Rocq has five and an age of 1.057775 days, giving 0.593165.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.553922 on Lean and 0.400000 on Rocq.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-010/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 15.083 hours for 37 completed runs. The median interval between promotions is 17.473 hours across 36 gaps. Their ratio is about 0.86. These groups contain different observations. Inspect the current best again after a long run.
