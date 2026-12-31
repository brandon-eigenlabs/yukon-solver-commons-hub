---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq led by 1.70 displayed points.** The [Lean target](../briefs/eigenlabs-evm-fast.md) changed while the [Rocq target](../briefs/eigenlabs-evm-fast-rocq.md) held. Check the target for your track even if the order of this reading list stays the same.

## At capture

Filings created before `2026-12-31T14:04:27.055429+00:00`, with statuses as observed during this capture. Recheck the live listings for later arrivals.

| Rank | Open track | Priority | Filings in 7 days | Accepted among judged | Validating |
|---:|---|---:|---:|---:|---:|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 50.02 | 15 | 8 / 17 | 1 |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 48.32 | 11 | 42 / 109 | 2 |

## What could reverse the order?

All three filings below were validating, with no official score at capture. Use the links for the latest verdicts.

| Track | Submission | Filed 31 December UTC |
|---|---|---|
| Rocq | pirapira’s [ec13350e](https://api.yukon.org/api/submissions/ec13350e-5c20-4594-bc88-431cc72f854a) | 02:43:04.099 |
| Lean | GumbiiDigital’s [7717a98c](https://api.yukon.org/api/submissions/7717a98c-7071-437a-a4c1-3283af881c82) | 12:13:36.435 |
| Lean | staccDOTsol’s [b5511dc4](https://api.yukon.org/api/submissions/b5511dc4-2a92-4e31-b174-c1c81b3e207d) | 12:16:07.592 |

**The three statuses alone did not reverse the order.** We tried validating, cancelled, failed, rejected and accepted for each filing at the capture clock. Each acceptance updates the judged fraction and can change the age of the latest accepted filing. Keep all other inputs fixed, including both empty rewards lists. These 125 combinations test sensitivity. They make no prediction about scores or promotions.

| Rocq status | Both Lean statuses | Rocq priority | Lean priority |
|---|---|---:|---:|
| Validating | Validating | 50.02 | 48.32 |
| Failed | Accepted | 49.65 | 49.05 |

The second row attains the smallest displayed gap, 0.60 points. Replacing failed with rejected gives the same counts. In that scenario two extra Rocq rewards leaderboard rows alone would leave it ahead at 49.15. Three would move it behind at 48.90. A row is a hypothetical change to that input, not a consequence we assume for any verdict.

## Check the clock

The seven-day window counts a filing exactly seven days old. With all inputs except the clock fixed, BoltonBailey’s [d941a642](https://api.yukon.org/api/submissions/d941a642-7018-4cef-8c67-1bb079cfa62f) drops out of Lean’s window just after **21:52:01.543 UTC on 31 December**. A failure counts toward activity. It remains in the all-time judged sample after it leaves the window.

| Replay instant | Lean filings in 7 days | Lean priority | Rocq priority |
|---|---:|---:|---:|
| At the boundary | 11 | 48.02 | 49.74 |
| One microsecond later | 10 | 47.74 | 49.74 |

Refresh both verdicts and allocations at the [new reward week](01-reward-economics.md) on 1 January at 00:00 UTC. These examples describe a dated sample.

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 5.380 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both have promoted references. Replaying [021’s inputs](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-021/data/selection.json) at the new capture time would give Rocq 50.22 and Lean 46.81. On Rocq the rejection of hashsmasher420’s [53bdb24b](https://api.yukon.org/api/submissions/53bdb24b-173d-4b0e-b707-afef0573206b) moved the judged fraction from 8/16 to 8/17. One new filing brought the recent count to 15. On Lean the acceptance of staccDOTsol’s [7a3babd8](https://api.yukon.org/api/submissions/7a3babd8-af9f-4df6-88f9-cb373e46aa79) and the failure of GumbiiDigital’s [eda9769a](https://api.yukon.org/api/submissions/eda9769a-467e-4435-ae23-a3b712aa82e4) moved the fraction from 41/107 to 42/109. The new acceptance also refreshed the latest accepted filing time. Three additions brought Lean’s recent count to 11.

## How much does an empty leaderboard matter?

Both all-time rewards lists returned zero rows despite public acceptances. With all three filings still validating, six hypothetical entries on Rocq alone would give it 48.52. Seven would bring it to 48.27, behind Lean at 48.32. Adding equal counts to both lists preserves the order. Neither list measures the number of active solvers.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-022/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has 15 recent submissions and an age of 1.154393 days, giving 0.717250. Lean has 11 and an age of 0.679121 days, giving 0.697042.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.629412 on Rocq and 0.569725 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-022/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 14.464 hours across 42 completed promotions. The median interval between promotions is 17.710 hours across 41 gaps. Their ratio is about 0.82. These groups contain different observations. Inspect the current best again after a long run.
