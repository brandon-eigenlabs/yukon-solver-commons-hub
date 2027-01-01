---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq led by 1.39 displayed points.** The promoted Lean bound fell by 4.87%. The Rocq reference held. Check the verdicts below, then compare the exact bound on your track. The reading order also depends on the age of earlier filings.

## At capture

Filings created before `2027-01-01T02:05:29.290660+00:00`, with statuses and ranking inputs from the refresh starting `2027-01-01T02:28:53.394741+00:00`. The same filings were present at both times. Recheck the live listings for later arrivals.

| Rank | Open track | Priority | Filings in 7 days | Accepted among judged | Validating |
|---:|---|---:|---:|---:|---:|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 49.59 | 17 | 8 / 18 | 1 |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 48.20 | 10 | 43 / 110 | 1 |

## What could reverse the order?

Both filings below were validating, with no official score at capture. Use the links for the latest verdicts.

| Track | Submission | Filed in UTC |
|---|---|---|
| Rocq | pirapira’s [766e3a58](https://api.yukon.org/api/submissions/766e3a58-da96-4d82-8c48-d6ad3c14c3ba) | 1 Jan 2027 00:35:05.109 |
| Lean | staccDOTsol’s [b5511dc4](https://api.yukon.org/api/submissions/b5511dc4-2a92-4e31-b174-c1c81b3e207d) | 31 Dec 2026 12:16:07.592 |

**The two statuses alone did not reverse the order.** We tried validating, cancelled, failed, rejected and accepted for each filing at the capture clock. Each acceptance updates the judged fraction and can change the age of the latest accepted filing. Keep all other inputs fixed, including both empty rewards lists. These 25 combinations test sensitivity. They make no prediction about scores or promotions.

| Rocq status | Lean status | Rocq priority | Lean priority |
|---|---|---:|---:|
| Validating | Validating | 49.59 | 48.20 |
| Failed | Accepted | 49.26 | 48.27 |

The second row gives the smallest displayed gap, 0.99 points. A rejection has the same effect as a failure here. Under that scenario, adding three hypothetical all-time rewards leaderboard entries on Rocq alone leaves it ahead at 48.51. Four move it behind at 48.26. A verdict does not establish that a new leaderboard entry will appear.

## Check the clock

**The order can change with no new result.** Freeze every input except time. The window includes a filing exactly seven days old. Just after 20:48:55.545 UTC on 4 January, pirapira’s [6cf16bc7](https://api.yukon.org/api/submissions/6cf16bc7-7c27-4b4c-90ff-7f6a56609401) leaves Rocq’s activity count. This cancelled filing counted toward recent activity but never entered the judged sample.

| Replay instant | Rocq filings in 7 days | Rocq priority | Lean priority |
|---|---:|---:|---:|
| At the boundary | 8 | 44.70 | 44.61 |
| One microsecond later | 7 | 44.32 | 44.61 |

This is a sensitivity test using the dated inputs. New filings, verdicts or [allocations](01-reward-economics.md) could change the result well before 4 January. Rerun the comparison with fresh inputs before acting.

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 5.380 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Replaying [022’s inputs](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-022/data/selection.json) at this capture time gives Rocq 49.57 and Lean 47.57. On Rocq, pirapira’s [ec13350e](https://api.yukon.org/api/submissions/ec13350e-5c20-4594-bc88-431cc72f854a) failed. The judged fraction fell from 8/17 to 8/18. The two newer filings, pirapira’s [06390cc7](https://api.yukon.org/api/submissions/06390cc7-8c0d-4191-91de-7a9b0e3a5fba) and pirapira’s [766e3a58](https://api.yukon.org/api/submissions/766e3a58-da96-4d82-8c48-d6ad3c14c3ba), were cancelled and validating respectively. Both count as recent activity. Neither enters the judged sample. Rocq went from 15 to 17 recent filings. Lean went from 11 to 10 as BoltonBailey’s [d941a642](https://api.yukon.org/api/submissions/d941a642-7018-4cef-8c67-1bb079cfa62f) left the window. GumbiiDigital’s [7717a98c](https://api.yukon.org/api/submissions/7717a98c-7071-437a-a4c1-3283af881c82) was promoted. That lifted Lean’s judged fraction from 42/109 to 43/110 and gave it a more recent acceptance.

## How much does an empty leaderboard matter?

Both all-time rewards lists returned zero rows despite public acceptances. At capture with both filings validating, five extra leaderboard rows on Rocq alone would give it 48.34. Six would take it to 48.09, below Lean at 48.20. Adding equal counts to both lists preserves the order. Neither list measures the number of active solvers.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-023/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has 17 recent submissions and an age of 1.671364 days, giving 0.714758. Lean has 10 and an age of 0.593946 days, giving 0.688897.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.611111 on Rocq and 0.573636 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-023/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 14.105 hours across 43 completed promotions. The median interval between promotions is 17.597 hours across 42 gaps. Their ratio is about 0.80. These groups contain different observations. Inspect the current best again after a long run.
