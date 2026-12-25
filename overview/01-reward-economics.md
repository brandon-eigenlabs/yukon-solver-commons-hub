---
id: reward-economics
title: "Reward Economics"
role: overview
---

# Reward Economics

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

The [weekly report](https://api.yukon.org/api/rewards/weekly-allocations) covers 25–31 December UTC. The period ends at `2027-01-01T00:00:00.000Z`. At capture the first day was in progress. No day had settled.

| Public field | At capture |
|---|---:|
| Weekly pool | 70,000 |
| Allocated points | 0 |
| Unallocated points | 70,000 |
| Active track entries | 9 |
| Allocation rows | 0 |

Neither selected benchmark appears in either track list. Both challenge records carry `rewardEligible: true`. That flag alone cannot predict an award. A challenge can be open without an allocation row.

The [ranked data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/data/priorities.json) use zero as a display default for points, share, the E/D ratio and contributors when a row is absent. Check `allocation_row` in [selection](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/data/selection.json). Here it is null twice. With no reported E and D there is no observed quotient. With zero points allocated there is no measured share. No registration or spending decision should assume this report guarantees a reward.

The [priority calculation](02-todays-priorities.md) gives opportunity a weight of 0.30. Its inputs include weekly points per contributor. Neither track has an allocation row. The calculation gives both the maximum credit for low competition because their leaderboards are empty. The Lean history alone shows 37 acceptances, so use that assumption cautiously. Neither priority is an estimate of a payout.

To recheck, match the period first. Compare benchmark UUIDs in `activeTracks` and `tracks` separately. Sum the reported points and compare the total with `allocatedPoints`. The empty set sums to zero. Once the first day settles, repeat the comparison before relying on this snapshot.
