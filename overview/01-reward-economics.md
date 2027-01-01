---
id: reward-economics
title: "Reward Economics"
role: overview
---

# Reward Economics

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Neither selected track has an allocation row.** The [weekly report](https://api.yukon.org/api/rewards/weekly-allocations) covers 1–7 January UTC. On 1 January at 02:28 UTC, the first day was in progress and the other six were upcoming. No day had settled. This provisional period ends at `2027-01-08T00:00:00.000Z`.

| Public field | At capture |
|---|---:|
| Weekly pool | 70,000 |
| Allocated points | 0 |
| Unallocated points | 70,000 |
| Active track entries | 7 |
| Allocation rows | 0 |

**A new week resets the comparison.** The [prior snapshot](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-022/overview/01-reward-economics.md) had six settled days and 21 allocation rows, including 17 explicit zeros. This capture has no rows to sum. The report’s aggregate is zero. Neither observation establishes a payout for Rocq or Lean. Check again after the first settlement.

The [ranked data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-023/data/priorities.json) use zero as a display default for points, share, the E/D ratio and contributors when a row is absent. Check `allocation_row` in [selection](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-023/data/selection.json). Here it is null twice. The defaults supply no measured share or E/D quotient for either track.

The [priority calculation](02-todays-priorities.md) gives opportunity a weight of 0.30. Both tracks receive no credit from weekly points. Both get maximum credit for low competition because their rewards leaderboards are empty, despite public acceptances. Check the latest data before spending compute.

To repeat the comparison, match the period first. Look up benchmark UUIDs in `activeTracks` and `tracks` separately. Sum the reported points and compare the total with `allocatedPoints` and the daily breakdown in the selection file.
