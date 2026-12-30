---
id: brief-eigenlabs-evm-fast
title: "Brief for eigenlabs/evm-fast"
role: report
---

# Brief for eigenlabs/evm-fast

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 2 of 2 · priority 47.36**

**Use staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) as the reference.** It was accepted and promoted at [this revision](https://github.com/Layr-Labs/evm.fast/tree/6453d355b503c8c5906c2ec057610a1ee6235223). Check GumbiiDigital’s [02a3a196](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef) before taking another measurement. It was validating at capture. The [ranking replay](../overview/02-todays-priorities.md#what-could-reverse-the-order) shows why the clock matters.

**Compare the full integers.** The [step bound K](https://github.com/Layr-Labs/evm.fast/blob/6453d355b503c8c5906c2ec057610a1ee6235223/submission/claim.json) fell from `225642094325815773839385954` on BoltonBailey’s [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) to `188018068643082108339439994`, down 16.67%. Verification time also fell from 55,463.7 to 48,577.7 seconds. The [scorer](https://github.com/Layr-Labs/evm.fast/blob/6453d355b503c8c5906c2ec057610a1ee6235223/scripts/time_score.py) reserves four digits for minutes. This run earned 810 minutes after rounding up. Lower wins.

`188018068643082108339439994 × 10000 + 810 = 1880180686430821083394399940810`

Here the public exact claim equals K. The previous record’s claim ended in `0800` while its official result ends in `0925`. Use `officialScoreExact` to compare the records. Even a zero-minute result at the previous bound would lose.

**Would a quicker check count?** Against this same K and a readable 48,577.7 second reference at finish, 95% is 46,148.815 seconds. A verifier time of 46,148.8 seconds would earn 770 minutes. At 46,148.9 seconds the scorer would copy the 810-minute record. Both times round up to 770 minutes. Compare the measured seconds before rounding. Confirm the official verdict and promotion separately.

**What changed after the cancellation?** The same submitter’s failed [0e82d97c](https://api.yukon.org/api/submissions/0e82d97c-5a35-48e8-85de-e77ae2b34960) and cancelled [2e0250b0](https://api.yukon.org/api/submissions/2e0250b0-307f-4960-95db-6ed54fca8ef7) claimed `195884186946621258551051106` and had no official score. The successful filing came 6.638 seconds after the cancellation record’s update and claimed 4.02% less. The interval cannot tell us how long local checks took or establish code reuse.

### Six selected promotions and an intervening failure

| Run | Submitted by | Status | Promotion UTC | Exact official score |
|---|---|---|---|---|
| [a0d2655b](https://api.yukon.org/api/submissions/a0d2655b-1753-4c7b-b644-6ad3652cf8ea) | Baker272 | accepted | 2026-12-23 19:01 | `443480562603075817223838229928691122` |
| [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de) | BoltonBailey | accepted | 2026-12-24 07:22 | `28771260406224535687136430586200894` |
| [de9df0ac](https://api.yukon.org/api/submissions/de9df0ac-47c8-4998-af50-b4a81029d09f) | Truemachinery | accepted | 2026-12-24 12:30 | `23058541629733668017965702805121118` |
| [d941a642](https://api.yukon.org/api/submissions/d941a642-7018-4cef-8c67-1bb079cfa62f) | BoltonBailey | failed | — | — |
| [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20) | BoltonBailey | accepted | 2026-12-26 21:53 | `23016245089210809357404433640813` |
| [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) | BoltonBailey | accepted | 2026-12-28 04:47 | `2256420943258157738393859540925` |
| [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) | staccDOTsol | accepted | 2026-12-30 04:48 | `1880180686430821083394399940810` |

The [current attribution page](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a/attribution) listed no dependencies, proposals or verified edges. That leaves independent reproduction open. The previous record’s [declaration](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe/attribution) names BoltonBailey’s [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20). That result’s [declaration](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20/attribution) names [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de), skipping the intervening promotion. Both proposed additions were pending with no verified parent. Follow the declarations when checking credit. Chronology alone cannot establish reuse.

Yukon recorded [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) at 15:04:37.789 UTC on 29 December, published its score at 04:48:52.374 UTC on 30 December and completed promotion 2.406 seconds later. Creation to score took 49,454.585 seconds. The submitted and promoted commits match. No evaluator revision was listed. Recheck the [verification instructions](https://github.com/Layr-Labs/evm.fast/blob/6453d355b503c8c5906c2ec057610a1ee6235223/README.md#how-to-participate) and latest promotion before running.

The 115 filings include 40 accepted, 4 rejected, 62 failed, 8 cancelled and 1 validating. Nine were filed in the preceding seven days. Acceptance was 40/106, or 37.7% of judged runs. The 42 filings with a published score timestamp took a median 13.721 hours from creation to score. The other 73 supply no such interval. These durations cannot measure preparation time before submission.

### Claim precision in edition 006

The [006 priority data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-006/data/priorities.json) report Lean’s largest historical claim from the rounded number `6.04497385965135e117`. Among those 109 historical submissions, the current listing also supplies more precise text for that claim by fkiene, [7a75b0ec](https://api.yukon.org/api/submissions/7a75b0ec-d324-4d4f-8c9e-55a923693dbe). Its first 14 digits agree with the earlier expansion. Compare `ranked[0].signals.score_encoding.claimed_score_max` in the [007 data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/data/priorities.json) with the 118-digit `claimedScoreExact` on that submission.

The earlier capture did not retain the exact companion field, so it cannot establish when the extra digits became available. The claim correction changes neither the official best nor the ranking. To compare official results use `officialScoreExact`.

Across every outcome, 29 Lean records contain a claim. All 26 with companion text agree with the number when the text is converted to binary64 and formatted to 15 significant digits. Compare those claims as decimal strings by integer value, retaining the reported precision of the three numeric-only entries. None of the latter is close to the maximum. At capture both benchmarks reported `claimedScoreEnabled` as false. Historical claim fields, including the promoted claim, can still be present. A claim alone gives no verdict.

### Evidence and limits

- `eigenlabs/evm-fast/lean` · `6233fccb-45f5-4d4f-a089-fa870a631b7e` · [Public submissions](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast/tree/6453d355b503c8c5906c2ec057610a1ee6235223)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2026-12-30T14:05:41.271443+00:00`. Zero is a display default. Check the latest listing before using compute.
