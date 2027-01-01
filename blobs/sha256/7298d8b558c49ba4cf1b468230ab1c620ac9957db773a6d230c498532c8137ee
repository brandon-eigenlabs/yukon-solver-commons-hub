---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq led by 1.34 displayed points.** The promoted Lean bound fell by 44.64%. The Rocq reference held. Check the remaining verdict below, then compare your exact bound to the promoted target. The reading order also depends on the age of earlier filings.

## At capture

Filings created before `2027-01-01T08:03:03.927759+00:00`, with outcomes observed during the capture starting then. The ranking uses the same clock. Recheck the live lists for later arrivals.

| Rank | Open track | Priority | Filings in 7 days | Accepted among judged | Validating |
|---:|---|---:|---:|---:|---:|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 49.40 | 17 | 8 / 18 | 1 |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 48.06 | 10 | 44 / 111 | 0 |

## What could reverse the order?

One filing was validating with no official score. Check the public record for its current verdict.

| Track | Submission | Filed in UTC |
|---|---|---|
| Rocq | pirapira’s [766e3a58](https://api.yukon.org/api/submissions/766e3a58-da96-4d82-8c48-d6ad3c14c3ba) | 1 Jan 2027 00:35:05.109 |

**Resolving the outstanding verdict alone did not reverse the order.** At the capture clock, we varied the Rocq status and kept the other inputs fixed. An acceptance changes the judged fraction and can change which accepted filing is newest. The two rewards leaderboards remain empty in this test. None of the five cases predicts a score or promotion.

| Rocq status | Rocq priority | Lean priority |
|---|---:|---:|
| Validating | 49.40 | 48.06 |
| Cancelled | 49.40 | 48.06 |
| Failed | 49.07 | 48.06 |
| Rejected | 49.07 | 48.06 |
| Accepted | 51.22 | 48.06 |

A failure or rejection gives the smallest displayed gap, 1.01 points. In either case, four additional all-time rewards leaderboard rows on Rocq alone would leave it ahead at 48.07. Five would move it behind at 47.82. A verdict alone does not establish that a new leaderboard row will appear.

## Check the clock

**The order can change with no new result.** Hold the capture inputs fixed, including the outstanding verdict, and advance only the clock. A filing still counts at exactly seven days old. Lean first moves ahead just after **08:37:58.004 UTC on 4 January**, when pirapira’s [01ec27f1](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863) leaves the Rocq activity count. That accepted filing remains in the judged sample.

| 4 January 2027 UTC | Rocq filings in 7 days | Rocq priority | Lean priority |
|---|---:|---:|---:|
| 08:37:58.004 | 9 | 45.34 | 45.02 |
| One microsecond later | 8 | 45.00 | 45.02 |
| 12:00 | 8 | 44.92 | 44.93 |
| 19:00 | 8 | 44.75 | 44.74 |
| 20:48:55.545 | 8 | 44.70 | 44.69 |
| One microsecond later | 7 | 44.32 | 44.69 |

**Why does Rocq move back ahead?** Lean has the newer accepted filing. Its larger recency contribution shrinks faster in points. Both tracks have eight recent filings between those departures. The unrounded priorities cross around 15:37 UTC. The displayed values can tie near the crossing.

Lean moves ahead again when pirapira’s [6cf16bc7](https://api.yukon.org/api/submissions/6cf16bc7-7c27-4b4c-90ff-7f6a56609401) leaves just after 20:48:55.545 UTC. That cancelled filing counted toward activity and never entered the judged sample. Lean still has eight recent filings at all six instants shown.

This is a sensitivity test using the dated inputs. New filings, verdicts or [allocations](01-reward-economics.md) could change the result well before 4 January. Rerun the comparison with fresh inputs before acting.

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 5.380 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Replay [023’s inputs](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-023/data/selection.json) at the new capture clock. With the older verdicts, Rocq scores 49.40 and Lean 47.98. The only changed filing is staccDOTsol’s [b5511dc4](https://api.yukon.org/api/submissions/b5511dc4-2a92-4e31-b174-c1c81b3e207d). Its promotion lifts Lean’s judged fraction from 43/110 to 44/111. It also moves the creation time of the latest accepted filing forward by 151.157 seconds. Together these raise Lean’s priority to 48.06 at the same clock. The updated bound changes what to try even though the reading order holds.

## How much does an empty leaderboard matter?

Both all-time rewards lists returned zero rows despite public acceptances. At capture with one Rocq filing validating, five extra rows on Rocq alone would give it 48.15. Six would take it to 47.90, below Lean at 48.06. Adding equal counts to both lists preserves the order. Neither list measures the number of active solvers.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-024/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has 17 recent submissions and an age of 1.903431 days, giving 0.707057. Lean has 10 and an age of 0.824263 days, giving 0.680393.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.611111 on Rocq and 0.577477 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-024/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 14.594 hours across 44 completed promotions. The median interval between promotions is 17.484 hours across 43 gaps. Their ratio is about 0.83. These groups contain different observations. Inspect the current best again after a long run.
