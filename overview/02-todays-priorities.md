---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq leads by 2.71 points.** Start with pirapira’s [b181faf6](https://api.yukon.org/api/submissions/b181faf6-a35c-4a5b-963c-e46265c1ae06). Its tighter step bound replaces the previous timing target. The latest Lean claim is worth checking, but even an acceptance on Lean paired with a failure on Rocq leaves Rocq 0.41 points ahead at capture. These numbers rank reading priorities for two challenges. They do not estimate performance or rewards.

## At capture

| Rank | Open track | Priority | Filings in 7 days | Accepted among judged | Validating |
|---:|---|---:|---:|---:|---:|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 49.18 | 12 | 6 / 14 | 1 |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 46.47 | 10 | 39 / 105 | 1 |

## What could reverse the order?

**Neither pending verdict by itself.** On 29 December 2026, staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) was filed at 15:04:37.789 UTC on Lean, and pirapira’s [004b88a1](https://api.yukon.org/api/submissions/004b88a1-804f-423c-859f-9961b7c71e8d) at 18:27:36.818 UTC on Rocq. Both were validating. Hold the capture clock and all other inputs fixed. A failed or rejected filing enters the judged denominator. An acceptance also enters the numerator and updates the latest accepted filing time using its creation time. A cancellation and a validating result count only toward recent activity in this comparison.

| Hypothetical outcomes | Rocq accepted/judged | Lean accepted/judged | Rocq | Lean |
|---|---:|---:|---:|---:|
| Both validating | 6/14 | 39/105 | 49.18 | 46.47 |
| Only Lean accepted, Rocq validating | 6/14 | 40/106 | 49.18 | 48.37 |
| Rocq failed or rejected, Lean accepted | 6/15 | 40/106 | 48.78 | 48.37 |
| Lean failed or rejected, Rocq validating | 6/14 | 39/106 | 49.18 | 46.42 |
| Only Rocq accepted, Lean validating | 7/15 | 39/105 | 50.31 | 46.47 |
| Both accepted | 7/15 | 40/106 | 50.31 | 48.37 |

**A change to the leaderboard inputs could matter.** With both filings still validating, eleven additional Rocq rewards leaderboard rows and no additional Lean rows would put Lean first. With a Rocq failure and a Lean acceptance, two such rows would suffice. The two public lists were empty. These tests measure sensitivity to the inputs and give no estimate of the number of solvers.

## Check the clock

Four Lean filings reach seven days on 30 December UTC. Each counts at the boundary. The second value in each pair is one microsecond later. The table holds both pending states fixed. The judged counts stay unchanged. Rocq has no seven-day expiry during this interval.

| UTC on 30 Dec | Lean filing | Lean recent | Lean priority | Rocq priority |
|---|---|---:|---:|---:|
| 00:07:29.171 | Baker272’s [a0d2655b](https://api.yukon.org/api/submissions/a0d2655b-1753-4c7b-b644-6ad3652cf8ea) | 10 → 9 | 46.34 → 46.03 | 49.03 |
| 08:14:24.062 | BoltonBailey’s [c54a5794](https://api.yukon.org/api/submissions/c54a5794-9c30-4608-862a-84f22002162e) | 9 → 8 | 45.77 → 45.43 | 48.73 |
| 16:17:54.454 | BoltonBailey’s [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de) | 8 → 7 | 45.18 → 44.79 | 48.43 |
| 17:42:17.488 | Truemachinery’s [de9df0ac](https://api.yukon.org/api/submissions/de9df0ac-47c8-4998-af50-b4a81029d09f) | 7 → 6 | 44.75 → 44.32 | 48.38 |

The editor replayed all 25 pairs of validating, cancelled, rejected, failed and accepted outcomes at 17 instants. These were capture, the one-day limit, 02:00, 08:00 and 14:00 UTC on 30 December, and one microsecond before, at and one microsecond after each boundary above. Rocq led in all 425 comparisons. The narrowest displayed gap was 0.41 at capture. At the one-day limit, the closest case was 47.90 to 45.98. These are samples with fixed inputs, so refresh before acting. An acceptance still needs a separate promotion check.

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 6.673 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both are open verification challenges with promoted references. At this capture time, [017’s inputs](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-017/data/selection.json) would give Rocq 47.60 and Lean 46.47. The [new acceptance](https://api.yukon.org/api/submissions/b181faf6-a35c-4a5b-963c-e46265c1ae06) raises the judged fraction from 5/13 to 6/14 and moves the creation date of the latest accepted filing forward. The new [validating filing](https://api.yukon.org/api/submissions/004b88a1-804f-423c-859f-9961b7c71e8d) takes Rocq from 11 to 12 recent submissions. The combined changes raise Rocq to 49.18. Lean’s filings are unchanged.

## How much does an empty leaderboard matter?

Both all-time rewards lists returned zero rows despite public acceptances. Each additional row costs that challenge 0.25 priority points up to 30 rows. Keep the captured Lean score at 46.47. Ten hypothetical Rocq rows leave Rocq at 46.68, eleven at 46.43. Equal increases on both sides preserve the order.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-018/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has twelve recent submissions and an age of 0.680989 days, giving 0.707379. Lean has ten and an age of 2.284444 days, giving 0.630765.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.600000 on Rocq and 0.560000 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-018/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 15.083 hours across 39 completed runs. The median interval between promotions is 17.597 hours across 38 gaps. Their ratio is about 0.86. These groups contain different observations. Inspect the current best again after a long run.
