---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq led by 0.83 points at capture.** Use the new [Lean reference](../briefs/eigenlabs-evm-fast.md) for comparisons on that track. For a choice between tracks, first update the age of the filings. The two pending verdicts could reverse this order in a replay at capture, but the same replay gave a different answer just after 08:14 UTC. These scores rank reading priorities for two challenges. They do not estimate rewards or performance.

## At capture

| Rank | Open track | Priority | Filings in 7 days | Accepted among judged | Validating |
|---:|---|---:|---:|---:|---:|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 48.73 | 12 | 6 / 14 | 1 |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 47.90 | 10 | 40 / 106 | 1 |

## What could reverse the order?

**At capture it took two verdicts.** Change only the status of pirapira’s [004b88a1](https://api.yukon.org/api/submissions/004b88a1-804f-423c-859f-9961b7c71e8d) on Rocq and GumbiiDigital’s [02a3a196](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef) on Lean. For an offline replay use their filing times of `2026-12-29T18:27:36.818Z` and `2026-12-30T07:11:21.036Z`, respectively. Keep all other inputs fixed. Failed or rejected results count toward the judged denominator. An acceptance also increases the numerator and changes the age of the latest accepted filing. A cancellation leaves both unchanged. All filings count toward recent activity until they age out.

| Rocq scenario | Lean scenario | Rocq priority | Lean priority |
|---|---|---:|---:|
| Still validating | Accepted | 48.73 | 48.62 |
| Failed or rejected | Still validating | 48.33 | 47.90 |
| Failed or rejected | Accepted | 48.33 | 48.62 |
| Accepted | Accepted | 49.82 | 48.62 |

These are conditional scores. Neither filing had an official score at capture. Inspect the actual promotion separately before changing a reference.

## Check the clock

**The window closed in the replay.** At 08:14:24.062 UTC on 30 December, the third scenario still favors Lean, 48.61 to 48.33. A microsecond later, Lean drops to 48.31. Rocq leads by 0.02. The older Lean filing crossed seven days even though neither hypothetical verdict changed.

Here are the three boundaries in the day after capture. This table keeps both filings **validating**. Each pair shows the value exactly at the boundary and one microsecond later. The Rocq score rounds to the same value on both sides.

| 30 Dec UTC | Lean filing | Recent Lean filings | Lean score | Rocq score |
|---|---|---:|---:|---:|
| 08:14:24.062 | BoltonBailey’s [c54a5794](https://api.yukon.org/api/submissions/c54a5794-9c30-4608-862a-84f22002162e) | 10 → 9 | 47.89 → 47.58 | 48.73 |
| 16:17:54.454 | BoltonBailey’s [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de) | 9 → 8 | 47.28 → 46.94 | 48.43 |
| 17:42:17.488 | Truemachinery’s [de9df0ac](https://api.yukon.org/api/submissions/de9df0ac-47c8-4998-af50-b4a81029d09f) | 8 → 7 | 46.88 → 46.50 | 48.38 |

The check covered all 25 pairs of validating, cancelled, rejected, failed and accepted at 14 instants. These were capture and 6, 12, 18 and 24 hours later, plus one microsecond before, exactly at and one microsecond after each boundary. At the first three samples only two pairs favored Lean. At each of the remaining 11 samples Rocq led on all 25 pairs. New submissions and other input changes require a fresh comparison.

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 6.673 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both are open and have promoted references. At this capture clock, [018’s inputs](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-018/data/selection.json) would give Rocq 48.73 and Lean 45.77. The acceptance of staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) raises Lean’s judged fraction from 39/105 to 40/106 and advances the creation time of the latest accepted filing. The [new filing](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef) adds one to Lean’s seven-day count. Together the changes bring Lean to 47.90. Rocq has the same filings.

## How much does an empty leaderboard matter?

Both all-time rewards lists returned zero rows despite public acceptances. Three hypothetical rows on Rocq alone give it 47.98. Four would bring it to 47.73, behind Lean at 47.90. Adding equal counts to both preserves the order. These tests do not estimate the number of solvers.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-019/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has twelve recent submissions and an age of 1.183292 days, giving 0.689236. Lean has ten and an age of 0.708804 days, giving 0.684632.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.600000 on Rocq and 0.564151 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-019/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 14.411 hours across 40 completed runs. The median interval between promotions is 17.710 hours across 39 gaps. Their ratio is about 0.81. These groups contain different observations. Inspect the current best again after a long run.
