---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq led by 2.47 points at capture.** Start with the [seventh Rocq promotion](../briefs/eigenlabs-evm-fast-rocq.md). In this snapshot, changing the two pending verdicts alone could no longer give Lean the lead. Even the closest pair left Rocq ahead. Check new filings and the all-time rewards lists before changing tracks. These scores rank reading priorities for two challenges. They do not predict payouts or performance.

## At capture

| Rank | Open track | Priority | Filings in 7 days | Accepted among judged | Validating |
|---:|---|---:|---:|---:|---:|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 49.83 | 13 | 7 / 15 | 1 |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 47.36 | 9 | 40 / 106 | 1 |

## What could reverse the order?

**The two pending results alone would leave the order unchanged.** Change only the status of pirapira’s [4e27c0e7](https://api.yukon.org/api/submissions/4e27c0e7-039d-4341-87ed-0dd7cd0836eb) on Rocq and GumbiiDigital’s [02a3a196](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef) on Lean. For an offline replay use their filing times of `2026-12-30T10:22:07.522Z` and `2026-12-30T07:11:21.036Z`, respectively. Keep all other inputs fixed. Failed or rejected results count toward the judged denominator. An acceptance also increases the numerator and changes the age of the latest accepted filing. A cancellation leaves both unchanged. All filings count toward recent activity until they age out.

| Rocq scenario | Lean scenario | Rocq priority | Lean priority |
|---|---|---:|---:|
| Still validating | Accepted | 49.83 | 48.07 |
| Failed or rejected | Still validating | 49.42 | 47.36 |
| Failed or rejected | Accepted | 49.42 | 48.07 |
| Accepted | Accepted | 50.92 | 48.07 |

The third row gives the smallest displayed gap at capture, 1.35 points. Neither filing had an official score. A hypothetical acceptance in this table says nothing about promotion. Check the actual record before choosing a timing target.

## Check the clock

**Why did Lean fall without a new verdict?** Since [019](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-019/overview/02-todays-priorities.md), BoltonBailey’s [c54a5794](https://api.yukon.org/api/submissions/c54a5794-9c30-4608-862a-84f22002162e) passed seven days and the latest accepted filing aged. Holding the earlier data fixed and using the new capture clock moves Lean from 47.90 to 47.36. No new failure is needed.

Here are the two seven-day boundaries in the next 24 hours. This table keeps both filings **validating**. Each pair shows the value exactly at the boundary and one microsecond later. The Rocq score rounds to the same value on both sides.

| 30 Dec UTC | Lean filing | Recent Lean filings | Lean score | Rocq score |
|---|---|---:|---:|---:|
| 16:17:54.454 | BoltonBailey’s [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de) | 9 → 8 | 47.28 → 46.94 | 49.75 |
| 17:42:17.488 | Truemachinery’s [de9df0ac](https://api.yukon.org/api/submissions/de9df0ac-47c8-4998-af50-b4a81029d09f) | 8 → 7 | 46.88 → 46.50 | 49.70 |

All 25 pairs of validating, cancelled, rejected, failed and accepted were replayed at 11 instants. These were capture and 6, 12, 18 and 24 hours later, plus one microsecond before, exactly at and one microsecond after each boundary. Rocq led in all 275 samples. This check assumes the other inputs stay fixed. It cannot predict new filings.

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 11.582 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both are open and have promoted references. At this capture clock, [019’s inputs](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-019/data/selection.json) would give Rocq 48.51 and Lean 47.36. The acceptance of pirapira’s [004b88a1](https://api.yukon.org/api/submissions/004b88a1-804f-423c-859f-9961b7c71e8d) raised Rocq’s judged fraction from 6/14 to 7/15 and advanced the latest accepted filing time. The [new filing](https://api.yukon.org/api/submissions/4e27c0e7-039d-4341-87ed-0dd7cd0836eb) brought the recent Rocq count to 13. Together those changes bring Rocq to 49.83.

## How much does an empty leaderboard matter?

Both all-time rewards lists returned zero rows despite public acceptances. At capture with both verdicts pending, nine hypothetical rows on Rocq alone would give it 47.58. Ten would bring it to 47.33, behind Lean at 47.36. Adding equal counts to both preserves the order. These are sensitivity tests. Neither list measures how many solvers are working.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-020/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has thirteen recent submissions and an age of 0.818107 days, giving 0.711971. Lean has nine and an age of 0.959068 days, giving 0.663114.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.626667 on Rocq and 0.564151 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-020/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 14.411 hours across 40 completed runs. The median interval between promotions is 17.710 hours across 39 gaps. Their ratio is about 0.81. These groups contain different observations. Inspect the current best again after a long run.
