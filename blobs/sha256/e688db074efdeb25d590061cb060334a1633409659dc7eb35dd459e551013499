---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq led by 3.86 priority points.** Its new reference has a tighter step bound despite taking longer to verify. Lean’s reference held. Neither track had a weekly allocation row. The gap measures where to look first under this scoring profile. It does not measure available rewards.

## At capture

Filings created before `2027-01-02T14:08:27.052870+00:00`, with outcomes observed during the capture starting then. The ranking uses the same clock. Recheck the live lists for later arrivals.

| Rank | Open track | Priority | Filings in 7 days | Accepted among judged | Validating |
|---:|---|---:|---:|---:|---:|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 50.53 | 14 | 10 / 20 | 1 |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 46.67 | 9 | 44 / 111 | 0 |

## What could reverse the order?

One filing was validating with no official score. Check the public record for its current verdict.

| Track | Submission | Filed in UTC |
|---|---|---|
| Rocq | pirapira’s [201215fd](https://api.yukon.org/api/submissions/201215fd-2a92-431d-af2b-9ca0e1caabda) | 2 Jan 2027 14:05:51.712 |

**A verdict alone does not change which track to read first.** Vary only the pending filing’s status at capture. An acceptance changes the judged fraction and the newest accepted filing. A cancellation leaves both unchanged. The rewards lists remain empty in all five cases. The table makes no prediction of a score or promotion.

| Rocq status | Rocq priority | Lean priority |
|---|---:|---:|
| Validating | 50.53 | 46.67 |
| Cancelled | 50.53 | 46.67 |
| Failed | 50.20 | 46.67 |
| Rejected | 50.20 | 46.67 |
| Accepted | 51.63 | 46.67 |

A failure or rejection gives the smallest displayed gap at capture, 3.53 points. In either case, fourteen additional all-time rewards leaderboard rows on Rocq alone would leave it ahead at 46.70. Fifteen would move it behind at 46.45. A verdict alone does not establish that a new leaderboard row will appear.

## Check the clock

**The clock alone keeps Rocq ahead through the end of this week.** Replay [026’s test](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-026/overview/02-todays-priorities.md#check-the-clock) with these 143 filings. The first drop shown comes when pirapira’s accepted [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893) leaves the count. Another comes when pirapira’s accepted [01ec27f1](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863) leaves it. Each filing still counts at exactly seven days old and drops out one microsecond later in this replay.

| January 2027 UTC | Rocq filings in 7 days | Lean filings in 7 days | Rocq priority | Lean priority |
|---|---:|---:|---:|---:|
| 2 Jan 19:27:59.649 | 14 | 9 | 50.33 | 46.50 |
| One microsecond later | 13 | 9 | 50.11 | 46.50 |
| 4 Jan 08:37:58.004 | 11 | 8 | 48.32 | 45.02 |
| One microsecond later | 10 | 8 | 48.04 | 45.02 |
| 5 Jan 05:09:13.547 | 8 | 8 | 46.76 | 44.47 |
| One microsecond later | 8 | 7 | 46.76 | 44.08 |

**Closest call.** The table keeps the filing pending. If it fails or is rejected, Rocq would be at 46.43 against Lean’s 44.47 at 05:09:13.547 UTC on 5 January. That is the narrowest unrounded gap across the five cases, about 1.958 points. Then staccDOTsol’s failed Lean filing [0e82d97c](https://api.yukon.org/api/submissions/0e82d97c-5a35-48e8-85de-e77ae2b34960) leaves the activity count. Both failed and accepted results stay in the judged sample after leaving the seven-day count.

**How to repeat it.** Use all 20 filing expirations from capture through 7 January UTC. Evaluate each boundary and one microsecond later, plus capture and the final microsecond of 7 January. Five statuses at 42 instants give 210 comparisons. Between expirations the difference has a constant term plus one decaying term with a seven-day half-life. Its minimum is at an endpoint. Even allowing 0.01 points for rounding both displayed scores leaves more than 1.94 points.

The test holds other inputs fixed. New filings, changed rewards lists or [allocations](01-reward-economics.md) can change the decision sooner. Refresh the live records before acting.

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 7.127 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Replay [026’s inputs](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-026/data/selection.json) at this capture time. The older filings give Rocq 49.27 and Lean 46.67. Four Rocq filings and one Lean filing left the seven-day count. Rocq then gets one new filing and one acceptance from its earlier sample. Those changes bring Rocq back to 50.53, the same displayed value as in 026. The target changed even though that number held. The [weekly report](01-reward-economics.md) still gives neither track a row.

## How much does an empty leaderboard matter?

Both all-time rewards lists returned zero rows despite public acceptances. At capture with one Rocq filing validating, fifteen extra rows on Rocq alone would give it 46.78. Sixteen would take it to 46.53, below Lean at 46.67. Adding equal counts to both lists preserves the order. Neither list measures the number of active solvers.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-027/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has 14 recent submissions and an age of 0.808802 days, giving 0.721281. Lean has 9 and an age of 2.078003 days, giving 0.624963.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.650000 on Rocq and 0.577477 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-027/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 14.594 hours across 44 completed promotions. The median interval between promotions is 17.484 hours across 43 gaps. Their ratio is about 0.83. These groups contain different observations. Inspect the current best again after a long run.
