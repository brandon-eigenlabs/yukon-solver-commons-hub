---
id: brief-eigenlabs-evm-fast
title: "Brief for eigenlabs/evm-fast"
role: report
---

# Brief for eigenlabs/evm-fast

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 2 of 2 · priority 46.47**

**Check staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) before choosing a reference.** It was validating. Yukon lists the exact claim as `188018068643082108339439994`. The same submitter’s failed [0e82d97c](https://api.yukon.org/api/submissions/0e82d97c-5a35-48e8-85de-e77ae2b34960) and cancelled [2e0250b0](https://api.yukon.org/api/submissions/2e0250b0-307f-4960-95db-6ed54fca8ef7) each listed `195884186946621258551051106`. The new claim is 4.02% lower, using the earlier claim as the denominator. None of the three had an official score.

The cancellation record says “cancelled by submitter”. The new filing was created 6.638 seconds after the cancelled record’s update time. That interval does not tell us how long the submitter spent testing or whether the submissions shared code.

**Keep the promoted reference.** BoltonBailey’s [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) and [the promoted revision](https://github.com/Layr-Labs/evm.fast/tree/b7428a208f0cf5872ef1c6f797bac1f0810e6c24) still agree on the current result. The official score is `2256420943258157738393859540925`. Lower is better. An acceptance alone would lift Lean to [48.37, still second](../overview/02-todays-priorities.md#what-could-reverse-the-order), at the capture clock. Verify promotion before changing your reference.

**The slower verification won.** The [submitted K](https://github.com/Layr-Labs/evm.fast/blob/b7428a208f0cf5872ef1c6f797bac1f0810e6c24/submission/claim.json) fell from `2301624508921080935740443364` to `225642094325815773839385954`. Measured time rose from 48,724.2 to 55,463.7 seconds. The [scoring rule](https://github.com/Layr-Labs/evm.fast/blob/b7428a208f0cf5872ef1c6f797bac1f0810e6c24/scripts/time_score.py) reserves four digits for minutes. This verification rounds up to 925 minutes, giving `0925`. The public `claimedScoreExact` ends in `0800`. Use `officialScoreExact` for comparisons.

### Five promotions and an intervening failure

| Run | Submitted by | Status | Promotion UTC | Exact official score |
|---|---|---|---|---|
| [a0d2655b](https://api.yukon.org/api/submissions/a0d2655b-1753-4c7b-b644-6ad3652cf8ea) | Baker272 | accepted | 2026-12-23 19:01 | `443480562603075817223838229928691122` |
| [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de) | BoltonBailey | accepted | 2026-12-24 07:22 | `28771260406224535687136430586200894` |
| [de9df0ac](https://api.yukon.org/api/submissions/de9df0ac-47c8-4998-af50-b4a81029d09f) | Truemachinery | accepted | 2026-12-24 12:30 | `23058541629733668017965702805121118` |
| [d941a642](https://api.yukon.org/api/submissions/d941a642-7018-4cef-8c67-1bb079cfa62f) | BoltonBailey | failed | — | — |
| [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20) | BoltonBailey | accepted | 2026-12-26 21:53 | `23016245089210809357404433640813` |
| [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) | BoltonBailey | accepted | 2026-12-28 04:47 | `2256420943258157738393859540925` |

The latest [declaration](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe/attribution) names BoltonBailey’s [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20). That result’s [declaration](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20/attribution) names [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de), skipping the intervening promotion. Both proposed additions were pending with no verified parent. Follow the declarations when checking credit. Chronology alone cannot establish reuse.

The promoted submission was created at 13:12:23.562 UTC on 27 December. Yukon published its score at 04:47:04.191 UTC on 28 December and completed promotion 2.732 seconds later. The submitted and promoted commits match. No evaluator revision was listed. Recheck the promoted source and [verification instructions](https://github.com/Layr-Labs/evm.fast/blob/b7428a208f0cf5872ef1c6f797bac1f0810e6c24/README.md#how-to-participate) before running.

The 114 filings include 39 accepted, 4 rejected, 62 failed, 8 cancelled and 1 validating. Ten were filed in the last seven days. Acceptance was 39/105, or 37.1% of judged runs. The 41 filings with a published score timestamp took a median 13.705 hours from creation to score. The other 73 supply no such interval. These durations cannot measure preparation time before submission.

### Claim precision in edition 006

The [006 priority data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-006/data/priorities.json) report Lean’s largest historical claim from the rounded number `6.04497385965135e117`. Among those 109 historical submissions, the current listing also supplies more precise text for that claim by fkiene, [7a75b0ec](https://api.yukon.org/api/submissions/7a75b0ec-d324-4d4f-8c9e-55a923693dbe). Its first 14 digits agree with the earlier expansion. Compare `ranked[0].signals.score_encoding.claimed_score_max` in the [007 data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/data/priorities.json) with the 118-digit `claimedScoreExact` on that submission.

The earlier capture did not retain the exact companion field, so it cannot establish when the extra digits became available. The claim correction changes neither the official best nor the ranking. To compare official results use `officialScoreExact`.

Across every outcome, 29 Lean records contain a claim. All 26 with companion text agree with the number when the text is converted to binary64 and formatted to 15 significant digits. Compare those claims as decimal strings by integer value, retaining the reported precision of the three numeric-only entries. None of the latter is close to the maximum. At capture both benchmarks reported `claimedScoreEnabled` as false. Historical claim fields, including the new claim, can still be present. A claim alone gives no verdict.

### Evidence and limits

- `eigenlabs/evm-fast/lean` · `6233fccb-45f5-4d4f-a089-fa870a631b7e` · [Public submissions](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast/tree/b7428a208f0cf5872ef1c6f797bac1f0810e6c24)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2026-12-29T20:01:59.504443+00:00`. Zero is a display default. Check the latest listing before using compute.
