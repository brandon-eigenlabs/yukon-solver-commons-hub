---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Lean leads at 45.26 to 39.55 with the published weights.** The two empty rewards leaderboards hide an important uncertainty. Lean has 37 acceptances and Rocq has one. These two open verification tracks were also the full selection in edition 007.

| Rank | Track | Priority | Created in seven days | Accepted / judged | Weekly row |
|---:|---|---:|---:|---:|---|
| 1 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 45.26 | 7 | 37 / 102 | absent |
| 2 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 39.55 | 1 | 1 / 6 | absent |

## Why these tracks

Both remain open, test the same family of verification tasks in different proof assistants and now have a promoted result to check. Keeping the previous pair lets us isolate the effect of one verdict. The index gives other challenges no priority score.

## Why Rocq’s first acceptance lowers its priority

At the [previous capture](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/overview/02-todays-priorities.md) Lean led 46.01 to 39.75. The same six Rocq submissions now include one acceptance. The new result adds 9.47 points through momentum and 2.33 through tractability. It also removes 12 points for having no accepted result. The net change is -0.20 points. A lower priority can accompany a better result.

Lean’s last acceptance aged and one submission left the seven-day window. No Lean outcome changed. The window ends at `2026-12-26T01:59:53.169777+00:00`. Judged means accepted, rejected or failed in the captured history. Seven Lean cancellations stay outside that denominator.

## How much does an empty leaderboard matter?

Keep Rocq at zero leaderboard rows and vary only the input for Lean. Except for zero these row counts are hypothetical. They do not estimate distinct solvers.

| Lean leaderboard rows used | Lean priority | Higher priority |
|---:|---:|---|
| 0 | 45.26 | Lean |
| 15 | 41.51 | Lean |
| 22 | 39.76 | Lean |
| 23 | 39.51 | Rocq |
| 30 or more | 37.76 | Rocq |

At capture, 23 was the first row count that reversed the order. Adjusting both lists by the same number of rows preserves the lead. The [Lean listing](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) has eight submitting handles across 37 acceptances and 15 across all 109 submissions. Handles cannot fill in missing leaderboard data. Even using 15 as a test leaves Lean ahead. Check both promotions and current activity before committing compute.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-008/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Lean has seven recent submissions and an age of 2.345552 days, giving 0.587439. Rocq has one and an age of 0.555158 days, giving 0.468719.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.553922 on Lean and 0.416667 on Rocq.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-008/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 15.083 hours for 37 completed runs. The median interval between promotions is 17.473 hours across 36 gaps. Their ratio is about 0.86. These groups contain different observations. Inspect the current best again after a long run.
