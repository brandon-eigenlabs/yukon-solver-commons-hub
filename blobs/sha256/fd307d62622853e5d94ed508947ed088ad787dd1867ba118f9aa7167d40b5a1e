---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq led by 3.42 displayed points at capture.** Both [Rocq](../briefs/eigenlabs-evm-fast-rocq.md) and [Lean](../briefs/eigenlabs-evm-fast.md) promoted a lower bound. Compare the exact bound before timing another run. These priorities order two briefs for reading. They do not predict a reward or a promotion.

## At capture

Filings created before `2026-12-31T02:39:34.641708+00:00`, with statuses as observed during this capture. Recheck the live listings for later arrivals.

| Rank | Open track | Priority | Filings in 7 days | Accepted among judged | Validating |
|---:|---|---:|---:|---:|---:|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 50.65 | 14 | 8 / 16 | 1 |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 47.23 | 8 | 41 / 107 | 1 |

## What could reverse the order?

**The two pending verdicts alone left Rocq first in every replay.** Here are the filings in the test, with creation times in UTC on 30 December.

| Filing | Track | Created |
|---|---|---|
| hashsmasher420’s [53bdb24b](https://api.yukon.org/api/submissions/53bdb24b-173d-4b0e-b707-afef0573206b) | Rocq | 18:43:58.077 |
| staccDOTsol’s [7a3babd8](https://api.yukon.org/api/submissions/7a3babd8-af9f-4df6-88f9-cb373e46aa79) | Lean | 21:46:31.011 |

Change only those statuses. Failed or rejected filings count as judged. An acceptance also increases the numerator and can advance the latest accepted filing time. A cancellation leaves both unchanged. All filings count toward recent activity until they age out. The table shows four of the 25 combinations at capture.

| Rocq filing | Lean filing | Rocq priority | Lean priority |
|---|---|---:|---:|
| Still validating | Accepted | 50.65 | 47.89 |
| Failed | Still validating | 50.24 | 47.23 |
| Failed | Accepted | 50.24 | 47.89 |
| Accepted | Accepted | 51.39 | 47.89 |

The third row gives the smallest displayed gap of 2.35 points. In that scenario, nine extra Rocq leaderboard entries would leave it ahead at 47.99. A tenth would put it behind at 47.74. Both lists were empty at capture. Neither filing had an official score. Check verdicts and promotions separately.

## Check the clock

**Lean gained a promotion but lost recent activity.** Two filings aged out of the seven-day count since [020](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-020/overview/02-todays-priorities.md), and one entered. Holding the previous data fixed and advancing only the clock would have lowered Lean from 47.36 to 46.18. With the actual changes, it reached 47.23.

Only one filing crosses seven days in the next 24 hours. Keep both unresolved filings validating for this comparison. The inclusive window still counts BoltonBailey’s [d941a642](https://api.yukon.org/api/submissions/d941a642-7018-4cef-8c67-1bb079cfa62f) at 21:52:01.543 UTC on 31 December.

| UTC relative to that instant | Recent Lean filings | Lean score | Rocq score |
|---|---:|---:|---:|
| One microsecond before | 8 | 46.53 | 49.94 |
| Exactly at the boundary | 8 | 46.53 | 49.94 |
| One microsecond after | 7 | 46.15 | 49.94 |

To reproduce the test, assign validating, cancelled, rejected, failed or accepted independently to each pending filing. Replay all 25 combinations at capture, 6, 12, 18 and 24 hours later and at the three instants above. Rocq led in all 200 samples. This holds all other inputs fixed even past the weekly rollover. Refresh the weekly report at 00:00 UTC on 1 January before acting on the result.

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 5.380 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both are open and have promoted references. At the same capture clock, [020’s inputs](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-020/data/selection.json) would give Rocq 49.37 and Lean 46.18. The new Rocq filing brought its recent count to 14. The acceptance of pirapira’s [4e27c0e7](https://api.yukon.org/api/submissions/4e27c0e7-039d-4341-87ed-0dd7cd0836eb) brought its judged fraction from 7/15 to 8/16. The acceptance of GumbiiDigital’s [02a3a196](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef) raised Lean’s judged fraction from 40/106 to 41/107 and advanced the latest accepted filing time. The [new Lean filing](https://api.yukon.org/api/submissions/7a3babd8-af9f-4df6-88f9-cb373e46aa79) brought its recent count to eight.

## How much does an empty leaderboard matter?

Both all-time rewards lists returned zero rows despite public acceptances. With both verdicts still pending, thirteen hypothetical entries on Rocq alone would give it 47.40. Fourteen would bring it to 47.15, behind Lean at 47.23. Adding equal counts to the two lists preserves the order. Neither list measures the number of active solvers.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-021/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has 14 recent submissions and an age of 0.678786 days, giving 0.726065. Lean has eight and an age of 0.811269 days, giving 0.654779.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.650000 on Rocq and 0.568224 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-021/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 15.083 hours across 41 completed runs. The median interval between promotions is 17.946 hours across 40 gaps. Their ratio is about 0.84. These groups contain different observations. Inspect the current best again after a long run.
