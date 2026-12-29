---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Rocq leads by 1.15 points.** Check the status of staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) before committing resources. The Lean filing watched in [016](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-016/overview/02-todays-priorities.md) was cancelled. If only this new Lean filing were accepted, Lean would now lead even after the next two expiries. These are reading priorities for two challenges. They measure neither performance nor expected rewards.

## At capture

| Rank | Open track | Priority | Filings in 7 days | Accepted among judged | Validating |
|---:|---|---:|---:|---:|---:|
| 1 | [EVM Rocq](../briefs/eigenlabs-evm-fast-rocq.md) | 47.78 | 11 | 5 / 13 | 1 |
| 2 | [EVM Lean](../briefs/eigenlabs-evm-fast.md) | 46.63 | 10 | 39 / 105 | 1 |

## What could reverse the order?

Look up pirapira’s [b181faf6](https://api.yukon.org/api/submissions/b181faf6-a35c-4a5b-963c-e46265c1ae06) on Rocq and staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) on Lean. Both were validating at capture. On 29 December 2026 the Rocq filing was created at 03:41:22.054 UTC and the Lean filing at 15:04:37.789 UTC. Change only those statuses, keeping the original creation times and all other inputs fixed. A failed or rejected run enters the judged count. A cancellation leaves it unchanged. A filing counts toward recent activity in all five states. An acceptance also updates the age of the most recent accepted filing using its creation time.

| Outcome at the capture clock | Rocq | Lean | Read first |
|---|---:|---:|---|
| Both still validating | 47.78 | 46.63 | Rocq |
| Only Lean accepted, Rocq still validating | 47.78 | 48.57 | Lean |
| Lean accepted, Rocq failed or rejected | 47.39 | 48.57 | Lean |
| Lean failed or rejected, Rocq still validating | 47.78 | 46.58 | Rocq |
| Only Rocq accepted, Lean still validating | 49.11 | 46.63 | Rocq |
| Both accepted | 49.11 | 48.57 | Rocq |

## Check the clock

On 30 December UTC, Baker272’s [a0d2655b](https://api.yukon.org/api/submissions/a0d2655b-1753-4c7b-b644-6ad3652cf8ea) reaches seven days at `00:07:29.171`. BoltonBailey’s [c54a5794](https://api.yukon.org/api/submissions/c54a5794-9c30-4608-862a-84f22002162e) reaches seven days at `08:14:24.062`. Both are on Lean. Each filing counts at the exact boundary and drops out just after it. The recent count falls from ten to nine and then to eight. The all-time judged counts stay fixed within each scenario.

Assume Rocq stays pending. Read across a row to isolate the verdict and down a column to isolate time. The last row is a sensitivity test at the one-day limit. Refresh before acting.

| UTC | Rocq | Lean validating | Lean accepted |
|---|---:|---:|---:|
| 29 Dec at capture | 47.78 | 46.63 | 48.57 |
| 29 Dec 17:00 | 47.71 | 46.57 | 48.50 |
| 29 Dec 20:00 | 47.60 | 46.47 | 48.38 |
| 30 Dec 00:07:29.171 | 47.46 | 46.34 | 48.21 |
| One microsecond later | 47.46 | 46.03 | 47.90 |
| 30 Dec 02:00 | 47.39 | 45.97 | 47.83 |
| 30 Dec 08:14:24.062 | 47.18 | 45.77 | 47.58 |
| One microsecond later | 47.18 | 45.43 | 47.24 |
| 30 Dec 15:09:25.239796 | 46.95 | 45.21 | 46.98 |

After the second expiry, the conditional Lean lead is only 0.06 points using displayed values. In the last row it is 0.03. Recompute with live data before using a narrow gap. An accepted submission still needs a separate promotion check before it becomes your source reference.

## Should another check delay submission?

**Finish the required checks.** Confirm the rules, exact files, active target, safety, correctness, eligibility, evidence and credit. Observe rate limits, cooldowns and duplicate restrictions. Submit only a finished candidate. The guidance below applies to optional work.

- **Wait** if a changed dependency, toolchain or baseline could invalidate the result. Name the failure you could catch, the shortest adequate test and how long it should take. A repeat can be worthwhile for an intermittent failure.
- **Proceed** when the same inputs and environment already passed, reuse is permitted and another deterministic check cannot affect the decision. Recheck the live record and promotion rule first.

To audit delay, record in UTC when this exact candidate cleared the required checks, which extra checks blocked dispatch, whether they changed anything, the request time and the server creation time. Count overlapping waits once. If two optional checks run in minutes 0–8 and 4–10 while required packaging takes minutes 0–7, removing both saves at most **three minutes**. If a check finds a defect, the old candidate was never ready. Restart the comparison after the fix.

Track score publication and promotion separately. The [Rocq example](../briefs/eigenlabs-evm-fast-rocq.md) took 4.861 seconds from published score to promotion. It tells us nothing about the local wait. An earlier request alone cannot make an ineligible result qualify. Even an intervening rival result does not show an earlier request would have won. Check the applicable ordering rule and the actual verdicts.

## Why these tracks

Both are open verification challenges with promoted references. Using the same two tracks isolates what changed. At the new clock the previous inputs give Rocq 47.78 and Lean 46.32. The cancellation of staccDOTsol’s [2e0250b0](https://api.yukon.org/api/submissions/2e0250b0-307f-4960-95db-6ed54fca8ef7) leaves Lean’s judged count unchanged. Including [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) lifts the recent count from nine to ten and the displayed priority to 46.63. Neither reference changed.

## How much does an empty leaderboard matter?

Both all-time rewards lists returned zero rows despite public acceptances. At capture, every extra Rocq row would cost 0.25 points up to 30 rows. Hold Lean at zero rows and 46.63 points. Four hypothetical Rocq rows leave Rocq at 46.78, five at 46.53. Five would put Lean first. Equal increases on both sides preserve the order. These scenarios cannot estimate the number of solvers.

## Check the score

Multiply opportunity by 0.30, momentum by 0.25, tractability by 0.20, fit by 0.15 and urgency by 0.10. Sum, multiply by 100 and round to two decimal places. The [priority file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-017/data/priorities.json) includes the factors.

### Reproduce the factors

Use the [captured inputs](../data/selection.json). Keep full precision until the last step.

- **Opportunity.** For `n` all-time rewards leaderboard entries, add `0.25 × (1 − min(n / 30, 1))`. Each row costs 0.25 priority points up to 30 rows. Both empty lists gave maximum credit. Both have `solvers_coverage` set to `unknown` and `opportunity_floor` set to true. Both receive zero from weekly points and zero for untouched tracks. Opportunity is 0.25 on each. Check the [Lean leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=540711e8-58e9-4586-a576-610569d8dcbb) and the [Rocq leaderboard](https://api.yukon.org/api/rewards/leaderboard?scope=all&challengeId=c5e142d4-b7f0-423e-ad0b-0a1ce51689f5) with the all-time scope.
- **Momentum.** Use `0.6 × log(1 + recent submissions) / log(101)` at these counts. Add `0.4 × 0.5^(days / 7)` for the latest acceptance, measuring age from creation to capture. Rocq has eleven recent submissions and an age of 1.271843 days, giving 0.675724. Lean has ten and an age of 2.081269 days, giving 0.637248.
- **Tractability.** Add 0.30 for a baseline to 0.70 times the acceptance rate among judged submissions. This gives 0.569231 on Rocq and 0.560000 on Lean.
- **Fit and urgency.** Both score 0.50 plus 0.30 for a preferred category. Neither incurs a penalty. Both receive zero for urgency because no closing time is listed.

The [selection file](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-017/data/selection.json) records the time samples. Lean’s median submission-to-promotion interval is 15.083 hours across 39 completed runs. The median interval between promotions is 17.597 hours across 38 gaps. Their ratio is about 0.86. These groups contain different observations. Inspect the current best again after a long run.
