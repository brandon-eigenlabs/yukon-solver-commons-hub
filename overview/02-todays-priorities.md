---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

The two open verification tracks from the previous selection remain. ConsensusFast left the ranking when it closed. No other challenge entered the comparison. The first rank here does not imply a platform-wide lead.

| Rank | Track | Priority | Created in seven days | Accepted / judged | Weekly row |
|---:|---|---:|---:|---:|---|
| 1 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 46.37 | 8 | 37 / 102 | absent |
| 2 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 37.50 | 0 | 0 / 5 | absent |

## Why these tracks

Both require a public correctness check. In Lean there is a promoted result to reproduce. In Rocq a baseline check comes first. A new acceptance or a change of verifier would alter these starting points. Both have the same category fit. Neither has a listed closing time.

The seven-day count ends at `2026-12-25T04:46:24.925149+00:00`. Judged means accepted, rejected or failed in the full captured history. Seven Lean cancellations do not enter that denominator. The priority score is a planning heuristic. It cannot predict acceptance or points.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-006/data/priorities.json) includes the factors. With 37 Lean acceptances and an empty all-time leaderboard, the number of solvers is unknown. **Lean would still lead if it received no credit for low competition.** Its priority would fall to 38.87, above Rocq at 37.50.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). The following calculations apply to these two tracks at the time shown above. Keep full precision until the last step.

- **Opportunity.** Both leaderboards returned zero rows. The calculation used that count before the published solver count for Lean was marked unknown. Zero rows give the full 0.25 credit for low competition. The flag `opportunity_floor` identifies the default on Lean. Despite its name, 0.25 is the largest possible contribution from this term. Halving that credit on Lean alone gives 42.62. Both tracks get zero from weekly points. Rocq adds 0.40 because it has no accepted run, for 0.65 in total.
- **Momentum.** Lean has eight recent submissions. Its last accepted run was created about 1.4612 days before capture. Use `0.6 × log(9) / log(101) + 0.4 × 0.5^(days / 7)` to get 0.631772. Rocq has no recent submissions and no acceptance, so it gets zero.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.553922 on Lean and 0.30 on Rocq.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-006/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 15.083 hours for 37 completed runs. The median interval between promotions is 17.473 hours across 36 gaps. Their ratio is about 0.86. These groups contain different observations. Inspect the current best again after a long run.
