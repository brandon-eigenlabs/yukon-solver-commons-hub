---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq moved into first place.** In [edition 014](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-014/overview/02-todays-priorities.md), Lean led 46.43 to 45.11. The new order reflects recent activity and judged results. A higher priority suggests which record to inspect first. It cannot predict a promotion or a reward.

## At capture

| Rank | Track | Priority | Created in seven days | Accepted / judged | Validating | Weekly row |
|---:|---|---:|---:|---:|---:|---|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 48.18 | 10 | 5 / 13 | 1 | absent |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 46.27 | 7 | 39 / 104 | 0 | absent |

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 4.861 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both challenges remain open and have a promoted revision a researcher can compare against. Keeping the previous selection lets us separate movement in the ranking from a change in coverage.

### Why the order changed

- **Rocq.** pirapira’s [789fbef4](https://api.yukon.org/api/submissions/789fbef4-0f88-48ed-89a0-67d11b5c8758) and [01ec27f1](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863) were promoted. The acceptance share rose from 3/11 to 5/13, adding 1.566 points through tractability. Those filings and pirapira’s [6cf16bc7](https://api.yukon.org/api/submissions/6cf16bc7-7c27-4b4c-90ff-7f6a56609401) raised the seven-day count from seven to ten. With a newer acceptance, momentum added another 1.497 points.
- **Lean.** BoltonBailey’s [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) raised the acceptance share from 38/103 to 39/104, adding 0.085 points. It already counted as a filing. An older filing left the week, so the count fell from eight to seven. Even with a newer acceptance, momentum lost 0.241 points.

The window ends at `2026-12-28T21:08:33.299353+00:00`. Judged means accepted, rejected or failed. Exclude the validating Rocq filing and eight cancellations, seven on Lean and one on Rocq. Keep all filings in the activity count while they are within the window.

## What could reverse the order?

Hold capture time, all other outcomes and the Lean leaderboard input fixed. Vary only the status of pirapira’s [6cf16bc7](https://api.yukon.org/api/submissions/6cf16bc7-7c27-4b4c-90ff-7f6a56609401). For an acceptance, measure age from that filing’s creation. This sensitivity check makes no prediction about a verdict, step bound or promotion.

| Rocq status in the calculation | Accepted / judged | Rocq priority | Extra Rocq leaderboard rows for Lean to lead |
|---|---:|---:|---:|
| Validating at capture, or cancelled | 5 / 13 | 48.18 | 8 |
| Failed or rejected | 5 / 14 | 47.79 | 7 |
| Accepted | 6 / 14 | 49.28 | 13 |

The pending verdict alone leaves Rocq first in every scenario. A promotion could still change the target a solver must beat. Recheck the live track before choosing a run.

### Check the clock

Hold the captured inputs fixed except for time. No filing ages out of the seven-day window in the following 24 hours. Both latest acceptances age. A new submission or verdict requires a fresh calculation.

| 29 December UTC | Rocq | Lean |
|---|---:|---:|
| 02:00 | 47.99 | 46.10 |
| 08:00 | 47.76 | 45.89 |
| 14:00 | 47.54 | 45.69 |

## How much does an empty leaderboard matter?

Both all-time rewards lists were empty despite accepted work. With Lean fixed at zero, vary the Rocq row count. Only the first row below uses observed inputs. Other counts test the formula. They do not estimate the number of solvers.

| Rocq leaderboard rows | Rocq priority | Higher priority |
|---:|---:|---|
| 0 | 48.18 | Rocq |
| 7 | 46.43 | Rocq |
| 8 | 46.18 | Lean |
| 30 or more | 40.68 | Lean |

At eight hypothetical rows, Lean leads by 0.09 displayed points. Adding equal counts on both sides preserves the Rocq lead. The [Rocq listing](https://api.yukon.org/api/benchmarks/6d5b70a5-625e-4d9b-84ed-a6e0760ba928/submissions) credits one submitter for all five acceptances. That observation cannot tell us how many people might compete.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-015/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has ten recent submissions and an age of 0.521242 days, giving 0.691622. Lean has seven and an age of 1.330668 days, giving 0.620962.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.569231 on Rocq and 0.562500 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-015/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 15.083 hours across 39 completed runs. The median interval between promotions is 17.597 hours across 38 gaps. Their ratio is about 0.86. These groups contain different observations. Inspect the current best again after a long run.
