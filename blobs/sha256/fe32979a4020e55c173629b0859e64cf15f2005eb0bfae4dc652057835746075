---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq led by 3.14 priority points.** Its ninth promotion lowered the step bound by 92.42%. The Lean reference held. Check the pending verdict below and compare your bound with the latest confirmed one before timing an improvement.

## At capture

Filings created before `2027-01-01T20:08:31.071327+00:00`, with outcomes observed during the capture starting then. The ranking uses the same clock. Recheck the live lists for later arrivals.

| Rank | Open track | Priority | Filings in 7 days | Accepted among judged | Validating |
|---:|---|---:|---:|---:|---:|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 50.75 | 17 | 9 / 19 | 1 |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 47.61 | 10 | 44 / 111 | 0 |

## What could reverse the order?

One filing was validating with no official score. Check the public record for its current verdict.

| Track | Submission | Filed in UTC |
|---|---|---|
| Rocq | pirapira’s [d23fd947](https://api.yukon.org/api/submissions/d23fd947-67e9-4581-b16c-ce98d493571a) | 1 Jan 2027 18:43:46.600 |

**A verdict alone does not change which track to read first.** Vary only the pending filing’s status at capture. An acceptance changes the judged fraction and the newest accepted filing. A cancellation leaves both unchanged. The rewards lists remain empty in all five cases. The table makes no prediction of a score or promotion.

| Rocq status | Rocq priority | Lean priority |
|---|---:|---:|
| Validating | 50.75 | 47.61 |
| Cancelled | 50.75 | 47.61 |
| Failed | 50.42 | 47.61 |
| Rejected | 50.42 | 47.61 |
| Accepted | 51.84 | 47.61 |

A failure or rejection gives the smallest displayed gap, 2.81 points. In either case, eleven additional all-time rewards leaderboard rows on Rocq alone would leave it ahead at 47.67. Twelve would move it behind at 47.42. A verdict alone does not establish that a new leaderboard row will appear.

## Check the clock

**The clock alone no longer reverses this order before the week ends.** The [earlier test](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-024/overview/02-todays-priorities.md#check-the-clock) used the previous record and an older set of filings. With the new inputs, Rocq stays ahead even when pirapira’s cancelled [34ab1bdb](https://api.yukon.org/api/submissions/34ab1bdb-5ca4-40e3-84f3-309bd268f7fa) leaves the seven-day count, and again when pirapira’s accepted [01ec27f1](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863) leaves. A filing counts at exactly seven days old. It drops out one microsecond later in this replay.

| January 2027 UTC | Rocq filings in 7 days | Lean filings in 7 days | Rocq priority | Lean priority |
|---|---:|---:|---:|---:|
| 2 Jan 02:58:33.725 | 17 | 10 | 50.49 | 47.37 |
| One microsecond later | 16 | 10 | 50.31 | 47.37 |
| 4 Jan 08:37:58.004 | 10 | 8 | 47.11 | 45.02 |
| One microsecond later | 9 | 8 | 46.80 | 45.02 |
| 5 Jan 05:09:13.547 | 7 | 8 | 45.49 | 44.47 |
| One microsecond later | 7 | 7 | 45.49 | 44.08 |

**Closest call.** The table keeps the filing pending. If it fails or is rejected, Rocq would be at 45.16 against Lean’s 44.47 at 05:09:13.547 UTC on 5 January. That is the narrowest unrounded gap across the five cases, about 0.695 points. Then staccDOTsol’s failed Lean filing [0e82d97c](https://api.yukon.org/api/submissions/0e82d97c-5a35-48e8-85de-e77ae2b34960) leaves the activity count. Both failed and accepted results stay in the judged sample after leaving the seven-day count.

**How to repeat it.** Use all 25 filing expirations from capture through 7 January UTC. Evaluate each boundary and one microsecond later, plus capture and the final microsecond of 7 January. Five statuses at 52 instants give 260 comparisons. Between expirations the difference has a constant term plus one decaying term with a seven-day half-life. Its minimum is at an endpoint. Even allowing 0.01 points for rounding both displayed scores leaves more than 0.68 points.

The test holds other inputs fixed. New filings, changed rewards lists or [allocations](01-reward-economics.md) can change the decision sooner. Refresh the live records before acting.

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 7.794 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Replay [024’s inputs](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-024/data/selection.json) at the new capture clock. Rocq would score 48.81 and Lean 47.61. The promotion of pirapira’s [766e3a58](https://api.yukon.org/api/submissions/766e3a58-da96-4d82-8c48-d6ad3c14c3ba) raises the judged fraction from 8/18 to 9/19 and moves the newest accepted filing forward to 1 January. The new validating filing also counts toward activity. Together the changes take Rocq to 50.75 at the same clock. A smaller bound changes the target, but the size of that improvement is not a ranking factor.

## How much does an empty leaderboard matter?

Both all-time rewards lists returned zero rows despite public acceptances. At capture with one Rocq filing validating, twelve extra rows on Rocq alone would give it 47.75. Thirteen would take it to 47.50, below Lean at 47.61. Adding equal counts to both lists preserves the order. Neither list measures the number of active solvers.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-025/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has 17 recent submissions and an age of 0.814884 days, giving 0.744761. Lean has 10 and an age of 1.328050 days, giving 0.662454.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.631579 on Rocq and 0.577477 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-025/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 14.594 hours across 44 completed promotions. The median interval between promotions is 17.484 hours across 43 gaps. Their ratio is about 0.83. These groups contain different observations. Inspect the current best again after a long run.
