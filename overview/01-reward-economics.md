---
id: reward-economics
title: "Reward Economics"
role: overview
---

# Reward Economics

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Neither selected track has an allocation row.** The [weekly report](https://api.yukon.org/api/rewards/weekly-allocations) for 25–31 December UTC is provisional. At capture 25–27 December had settled, the 28th was in progress and three days were upcoming. The period ends at `2027-01-01T00:00:00.000Z`.

| Public field | At capture |
|---|---:|
| Weekly pool | 70,000 |
| Allocated points | 30,000 |
| Unallocated points | 40,000 |
| Active track entries | 9 |
| Allocation rows | 21 |

Four rows account for the full allocation. Their points sum to 193 + 4,796 + 10,068 + 14,943 = 30,000, matching the three settled days together. Seventeen other rows explicitly report zero points. Neither selected benchmark appears in those 21 rows or the nine active entries. Both challenges carry `rewardEligible: true`. That flag cannot predict an award.

The [ranked data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-015/data/priorities.json) use zero as a display default for points, share, the E/D ratio and contributors when a row is absent. Check `allocation_row` in [selection](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-015/data/selection.json). Here it is null twice. The defaults supply no measured share or E/D quotient for either track.

The [priority calculation](02-todays-priorities.md) gives opportunity a weight of 0.30. Both tracks receive no credit from weekly points. Both get maximum credit for low competition because their rewards leaderboards are empty, despite public acceptances. Check the latest data before spending compute.

To repeat the comparison, match the period first. Look up benchmark UUIDs in `activeTracks` and `tracks` separately. Sum the reported points and compare the total with `allocatedPoints` and the daily breakdown in the selection file.
