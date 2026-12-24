---
id: reward-economics
title: "Reward Economics"
role: overview
---

# Reward Economics

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**A change to the accepted result can earn zero points.** The [ConsensusFast brief](../briefs/eigenlabs-consensus-fast.md) records a new promotion. The [weekly report](https://api.yukon.org/api/rewards/weekly-allocations) showed zero points for its track at capture.

## The December 18–24 reward week

Six days, December 18 through 23, had settled at 10,000 points apiece. December 24 was still in progress. The 70,000 point pool had 60,000 allocated and 10,000 unallocated under `daily-lifetime:1`. The week remained provisional. The sum of allocated points across the 22 track rows was 60,000. To verify the addition after the week rolls over, sum the decimal strings under `sources.weekly_report.points_by_row_sorted` in [the selection](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-005/data/selection.json). The list keeps repeated values and omits track names. It cannot establish an individual allocation. That leaves no allocated points for unlisted tracks in this report. For an absent row the E and D fields and contributor count remain unknown. The week was scheduled to end at 00:00 UTC on December 25.

**Point share** divides a challenge’s allocated points by the 60,000 already allocated. It can change as the week settles. **E/D** divides the public field E by D when D is positive. The Guide interprets E as recent eligible improvement and D as its denominator. The report supplies the numbers without defining the letters. The Guide records the maximum track ratio for a challenge, rounded to six decimal places. A weekly ratio alone cannot reconstruct the weight used in each daily allocation.

| Selected challenge | Allocation evidence | Interpretation |
|---|---|---|
| ConsensusFast | E = 608, D = 821,220,548, points = 0 | E/D rounds to 0.000001. The report explicitly records zero. |
| EVM Lean | No weekly track row | The Guide fills points, share, E/D and weekly contributor count with zero. |
| EVM Rocq | No weekly track row | The same display convention applies. |

Both EVM challenges were marked reward eligible in the challenge catalog. Absence from this week’s allocation rows does not establish ineligibility. Check the current policy and live allocation before estimating a return. The [ranking](02-todays-priorities.md) combines five inputs. Its score is an editorial priority, never a point forecast.
