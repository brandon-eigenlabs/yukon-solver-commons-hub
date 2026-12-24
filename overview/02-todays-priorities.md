---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

The [platform](00-platform-state.md) has 18 open challenges. This edition selects ConsensusFast and the two EVM implementations for a closer look at results that require formal checks. These three have a single open track each. The selection keeps the original scores and orders them within this group. A lower score can still be a better fit for a particular team. No other open challenge is ranked in this edition.

| Rank | Brief | Priority | Submissions in 7 days | Accepted / judged | Weekly points |
|---:|---|---:|---:|---:|---:|
| 1 | [eigenlabs/consensus-fast](../briefs/eigenlabs-consensus-fast.md) | 54.94 | 20 | 101/379 | 0 explicit |
| 2 | [eigenlabs/evm-fast](../briefs/eigenlabs-evm-fast.md) | 46.51 | 7 | 37/101 | 0 by default |
| 3 | [eigenlabs/evm-fast-rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 37.50 | 0 | 0/5 | 0 by default |

The seven-day window ends at capture. Acceptance uses the full captured history of accepted, rejected and failed submissions. Cancelled and pending submissions are excluded from that denominator. [Reward economics](01-reward-economics.md) explains why the three point displays have different meanings.

## Why these tracks

- [eigenlabs/consensus-fast](../briefs/eigenlabs-consensus-fast.md) — First within this three-track selection. The promoted result improved by 64 ns on December 23. A tie on December 24 was rejected. At capture the track was scheduled to close December 25 at 01:00 UTC. Check the remaining time before a new run. Zero allocated points at capture.
- [eigenlabs/evm-fast](../briefs/eigenlabs-evm-fast.md) — Second within this three-track selection. Seven submissions in seven days. Two results were promoted on December 24. Check the latest accepted revision before comparing runs. The opportunity factor uses a fallback. The all-time solver count is unknown.
- [eigenlabs/evm-fast-rocq](../briefs/eigenlabs-evm-fast-rocq.md) — Third within this three-track selection. All five earlier submissions were rejected. Untouched means no accepted improvement in the capture. It does not mean nobody has tried. There were no submissions in the last seven days.

## How to check the scores

The [data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-005/data/priorities.json) provide the five factors. Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Add the results, multiply by 100 and round to two decimals. Fit reflects the configured profile, which can differ from your hardware and expertise. The EVM Lean opportunity score uses the 0.25 fallback and its solver count is unknown. The reader’s “Leaderboard entries” counts all-time leaderboard rows. When the leaderboard is empty despite an acceptance, the reader flags the solver count as unknown and the ranked data leave `solvers_all_time` null. A zero for Rocq means an empty leaderboard despite visible attempts. Weekly contributors come from allocation records and default to zero for absent rows.

### Why the closing time matters

The approaching close contributes 9.88 of ConsensusFast’s 54.94 priority points. To see what changes for a team that cannot finish in time, set the urgency term to zero for all three and leave the other weights unchanged. ConsensusFast then scores 45.07 and EVM Lean stays at 46.51. This sensitivity check explains the order. It does not change the published ranking or estimate rewards.

### Recompute the factors for this selection

Each challenge has one track. Use [the selection record](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-005/data/selection.json) for the creation time of the last accepted submission, the leaderboard row count and the outcome counts. Use fractional days of 86,400 seconds relative to the capture timestamp.

- **Opportunity** starts at 0.40 for an untouched track and zero for a track with a record. Then add `0.25 × (1 − leaderboard rows / 30)`. The points-per-contributor term is zero for all three. Both EVM leaderboards returned zero rows. For Lean that empty input affects the arithmetic even though the number of solvers is unknown.
- **Momentum** uses 0.60 times the base-ten log of one plus submissions in seven days, divided by the base-ten log of 101. Cap that contribution at 0.60. Add 0.40 times 0.5 raised to the age in weeks of the last accepted submission. Use zero for that second term when none was accepted.
- **Tractability** equals 0.70 times the acceptance fraction plus 0.30 for the available baseline. The denominator is the total of accepted, rejected and failed outcomes.
- **Fit** begins at 0.50. A match to any preferred category adds 0.30 once. All three selected challenges match and none triggers the configured penalty.
- **Urgency** is one minus the remaining days divided by 30, bounded between zero and one. With no close time it is zero.

### Read the timing and coverage fields

The seven counts in `submissions_by_age_day` start with the 24 hours immediately before capture and continue backward in 24-hour intervals. Sum them for seven-day activity. The collector includes creations exactly seven days old. No captured creation fell exactly on a boundary.

- `verdict_latency_hours` runs from creation to publication of a score. A status without a score timestamp contributes no interval.
- For accepted results, `promotion_lag_hours` runs from score publication to the recorded promotion finish. `time_to_land_hours` starts at creation instead. `inter_promotion_interval_hours` measures the gaps between consecutive sorted finish times.
- Omit missing and negative intervals. Use the median, maximum and 90th percentile, all rounded to three decimals of an hour. For the percentile, sort the intervals and take one-based position `ceil(0.9 × n)`. The selection gives the sorted intervals in milliseconds under `time_to_published_score_ms`, `promotion_lag_ms`, `time_to_land_ms` and `inter_promotion_interval_ms`. Divide by 3,600,000 for hours. The four lists are independent. Do not pair values by index. Check the original rows if you need to associate an interval with a submission.
- `race_ratio` divides the median time to land by the median gap between promotion finishes, rounded to two decimals when the latter is positive and both are available. It describes past observations.
- `solvers_coverage` is `present` with leaderboard entries. A missing board or an empty board despite an acceptance gives `unknown`. An empty board without an acceptance gives `none_yet`. Rejections can still exist.
- `opportunity_floor` flags zero leaderboard entries, zero weekly points and no untouched track together. `momentum_saturated` flags at least 100 submissions in seven days. The flags explain how to read the scores.

### Read the coordination signals

Coordination signals refer only to the selected tracks. A challenge is labeled crowded with at least five weekly contributors. The Guide flags a challenge as under-served when a checked track has no record or when at least one of its benchmarks appears in the weekly report’s `activeTracks` list and the challenge has at most one weekly contributor. Seven-day submissions and the report’s `tracks` allocation rows are separate measures. Only ConsensusFast appears in `activeTracks` among the three, and it has two contributors. Only EVM Rocq was flagged, because its track has no record. Here a track without a record means no accepted submission or observed improvement over its baseline. This classification allows earlier rejected attempts.

The race ratio, where available, compares median time from creation to promotion with median spacing between promotions. It is descriptive. Compare exact benchmark fields and official statuses before drawing conclusions from a large historical numeric claim.
