---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq still leads, but check both verdicts.** The displayed gap narrowed from 1.91 points in [edition 015](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-015/overview/02-todays-priorities.md) to 1.48. This ranking suggests which reference to read first. It cannot predict promotion or rewards.

## At capture

| Rank | Track | Priority | Created in seven days | Accepted / judged | Validating | Weekly row |
|---:|---|---:|---:|---:|---:|---|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 48.04 | 11 | 5 / 13 | 1 | absent |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 46.56 | 9 | 39 / 105 | 1 | absent |

## What could reverse the order?

Look up pirapira’s [b181faf6](https://api.yukon.org/api/submissions/b181faf6-a35c-4a5b-963c-e46265c1ae06) on Rocq and staccDOTsol’s [2e0250b0](https://api.yukon.org/api/submissions/2e0250b0-307f-4960-95db-6ed54fca8ef7) on Lean. At the capture time, Lean moves ahead if its filing is accepted and Rocq’s is still validating, cancelled, rejected or failed. An acceptance on both leaves Rocq first.

| Verdict for the pending run on each track | Rocq priority | Lean priority |
|---|---:|---:|
| Validating at capture, or cancelled | 48.04 | 46.56 |
| Rejected or failed | 47.66 | 46.52 |
| Accepted | 49.40 | 48.22 |

**Pick a row separately for each column.** If Lean is accepted and Rocq stays validating, compare 48.22 with 48.04. These are scenarios. Keep all other data fixed, including time and leaderboard counts. A priority change tells you to inspect a result. Use the official score and completed promotion to determine the reference.

**Reproduce the change.** Include every filing created in the last seven days, whatever its status. For the judged denominator include only accepted, rejected and failed. At capture this excludes two validating and nine cancelled filings. A failure or rejection increases the denominator by one. An acceptance increases both counts by one and resets the age to the time since that filing was created. Use 03:41:22.054 UTC on 29 December for Rocq and 06:51:59.592 UTC for Lean. Cancellation changes neither count. [Compute the weighted score](02-todays-priorities.md#check-the-score).

## Check the clock

Baker272’s [a0d2655b](https://api.yukon.org/api/submissions/a0d2655b-1753-4c7b-b644-6ad3652cf8ea) on Lean is exactly seven days old at `2026-12-30T00:07:29.171Z`. It still counts at equality. Just after that instant the seven-day count falls from nine to eight. Lean’s hypothetical 47.58 then falls to 47.24, below Rocq’s 47.46. The table holds Rocq’s filing at validating and changes only the clock and the indicated Lean status.

| UTC | Rocq | Lean validating | Lean accepted |
|---|---:|---:|---:|
| 29 Dec 14:00 | 47.82 | 46.36 | 47.98 |
| 29 Dec 20:00 | 47.60 | 46.16 | 47.74 |
| 30 Dec at expiry | 47.46 | 46.03 | 47.58 |
| 30 Dec just after | 47.46 | 45.68 | 47.24 |
| 30 Dec 02:00 | 47.39 | 45.62 | 47.17 |

If Rocq’s filing instead fails or is rejected and Lean’s is accepted, the 02:00 comparison becomes 47.01 to 47.17. Recalculate from live inputs whenever another submission, outcome or leaderboard entry appears.

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 4.861 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both have promoted revisions and remain open. Keeping the same two tracks lets us isolate changes since the last edition. At the new clock with the old inputs, the priorities would have been 47.76 and 45.89. On Rocq, pirapira’s [6cf16bc7](https://api.yukon.org/api/submissions/6cf16bc7-7c27-4b4c-90ff-7f6a56609401) was cancelled and a new filing lifted the seven-day count from ten to eleven. Lean gained two filings including staccDOTsol’s [0e82d97c](https://api.yukon.org/api/submissions/0e82d97c-5a35-48e8-85de-e77ae2b34960), which failed and raised the judged count from 104 to 105. Neither promoted revision changed.

## How much does an empty leaderboard matter?

Both all-time rewards lists returned zero rows despite public acceptances. Keep the capture clock and verdicts fixed. Each extra Rocq row costs 0.25 points up to 30 rows. With Lean fixed at zero rows and 46.56 points, five hypothetical Rocq rows leave Rocq at 46.79. Six leave it at 46.54, enough for Lean to lead. An equal increase on both sides preserves the order. These scenarios measure sensitivity to missing inputs. They cannot estimate the actual number of solvers.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-016/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has eleven recent submissions and an age of 0.975140 days, giving 0.686239. Lean has nine and an age of 1.784566 days, giving 0.634562.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.569231 on Rocq and 0.560000 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-016/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 15.083 hours across 39 completed runs. The median interval between promotions is 17.597 hours across 38 gaps. Their ratio is about 0.86. These groups contain different observations. Inspect the current best again after a long run.
