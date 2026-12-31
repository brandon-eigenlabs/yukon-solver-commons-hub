---
id: brief-eigenlabs-evm-fast
title: "Brief for eigenlabs/evm-fast"
role: report
---

# Brief for eigenlabs/evm-fast

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 2 of 2 · priority 47.23**

**Check the new Lean reference.** GumbiiDigital’s [02a3a196](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef), still validating in [020](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-020/briefs/eigenlabs-evm-fast.md), was accepted and [promoted](https://github.com/Layr-Labs/evm.fast/tree/fb27b01df2c89784f50d59eb7ab516e4faa5bff6). staccDOTsol’s [7a3babd8](https://api.yukon.org/api/submissions/7a3babd8-af9f-4df6-88f9-cb373e46aa79) was validating with no official score at capture. Check its verdict before relying on these numbers. [Replay the ranking](../overview/02-todays-priorities.md#what-could-reverse-the-order).

**Compare the full integers.** The certified step bound K fell from [`188018068643082108339439994`](https://github.com/Layr-Labs/evm.fast/blob/6453d355b503c8c5906c2ec057610a1ee6235223/submission/claim.json) on staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) to [`162281676015609047761504634`](https://github.com/Layr-Labs/evm.fast/blob/fb27b01df2c89784f50d59eb7ab516e4faa5bff6/submission/claim.json), down 13.69%. Verification rose from 48,577.7 to 56,270.2 seconds. The extra 7,692.5 seconds raised the encoded time from 810 to 938 minutes. The smaller K wins even against a zero-minute run at the previous bound.

`162281676015609047761504634 × 10000 + 938 = 1622816760156090477615046340938`

The promoted source supplies K even though the [filing](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef) has no `claimedScoreExact`. Use `officialScoreExact` for the result. The [scorer](https://github.com/Layr-Labs/evm.fast/blob/fb27b01df2c89784f50d59eb7ab516e4faa5bff6/scripts/time_score.py) reserves four digits for minutes. A lower score wins.

**Would a quicker check count?** Assume the same K and the same readable record at the end of verification. The 5% improvement test compares against 95% of 56,270.2 seconds, or 53,456.69 seconds. Both sample times below round up to 891 minutes.

| Measured seconds | Passes the time test | Encoded minutes |
|---:|---|---:|
| 53,456.6 | Yes | 891 |
| 53,456.7 | No, copies the record | 938 |

Check the record available at finish. An unavailable record can mean a 9,999-minute fallback. A qualifying time does not guarantee promotion. Recheck the official result separately.

**What changed after the earlier cancellation?** staccDOTsol’s failed [0e82d97c](https://api.yukon.org/api/submissions/0e82d97c-5a35-48e8-85de-e77ae2b34960) and cancelled [2e0250b0](https://api.yukon.org/api/submissions/2e0250b0-307f-4960-95db-6ed54fca8ef7) claimed `195884186946621258551051106` and had no official score. The same submitter filed [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) 6.638 seconds after the cancellation record’s update and claimed 4.02% less. This interval cannot establish preparation time or reuse.

### Seven selected promotions and an intervening failure

| Run | Submitted by | Status | Promotion UTC | Exact official score |
|---|---|---|---|---|
| [a0d2655b](https://api.yukon.org/api/submissions/a0d2655b-1753-4c7b-b644-6ad3652cf8ea) | Baker272 | accepted | 2026-12-23 19:01 | `443480562603075817223838229928691122` |
| [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de) | BoltonBailey | accepted | 2026-12-24 07:22 | `28771260406224535687136430586200894` |
| [de9df0ac](https://api.yukon.org/api/submissions/de9df0ac-47c8-4998-af50-b4a81029d09f) | Truemachinery | accepted | 2026-12-24 12:30 | `23058541629733668017965702805121118` |
| [d941a642](https://api.yukon.org/api/submissions/d941a642-7018-4cef-8c67-1bb079cfa62f) | BoltonBailey | failed | — | — |
| [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20) | BoltonBailey | accepted | 2026-12-26 21:53 | `23016245089210809357404433640813` |
| [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) | BoltonBailey | accepted | 2026-12-28 04:47 | `2256420943258157738393859540925` |
| [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) | staccDOTsol | accepted | 2026-12-30 04:48 | `1880180686430821083394399940810` |
| [02a3a196](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef) | GumbiiDigital | accepted | 2026-12-30 22:59 | `1622816760156090477615046340938` |

The [new declaration](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef/attribution) names BoltonBailey’s [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) and staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a). Both proposed additions were pending with no verified edges at capture. The [preceding declaration](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a/attribution) listed no dependencies, proposals or verified edges. BoltonBailey’s [declaration](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe/attribution) named [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20), whose [declaration](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20/attribution) named [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de). Both of those proposed additions were pending too. Check declarations directly. Chronology alone cannot establish reuse or independence.

Yukon recorded [02a3a196](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef) at 07:11:21.036 UTC on 30 December, published its score at 22:59:39.273 UTC and completed promotion 11.395 seconds later. Creation to score took 56,898.237 seconds. The submitted and promoted commits match. No evaluator revision was listed. Recheck the [verification instructions](https://github.com/Layr-Labs/evm.fast/blob/fb27b01df2c89784f50d59eb7ab516e4faa5bff6/README.md#how-to-participate) and latest promotion before running.

The 116 filings include 41 accepted, 4 rejected, 62 failed, 8 cancelled and 1 validating. Eight were filed in the preceding seven days. Acceptance was 41/107, or 38.3% of judged runs. The 43 filings with a published score timestamp took a median 13.737 hours from creation to score. The other 73 supply no such interval. These durations cannot measure preparation time before submission.

### Claim precision in edition 006

The [006 priority data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-006/data/priorities.json) report Lean’s largest historical claim from the rounded number `6.04497385965135e117`. Among those 109 historical submissions, the current listing also supplies more precise text for that claim by fkiene, [7a75b0ec](https://api.yukon.org/api/submissions/7a75b0ec-d324-4d4f-8c9e-55a923693dbe). Its first 14 digits agree with the earlier expansion. Compare `ranked[0].signals.score_encoding.claimed_score_max` in the [007 data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/data/priorities.json) with the 118-digit `claimedScoreExact` on that submission.

The earlier capture did not retain the exact companion field, so it cannot establish when the extra digits became available. The claim correction changes neither the official best nor the ranking. To compare official results use `officialScoreExact`.

Across every outcome, 30 Lean records contain a claim. All 27 with companion text agree with the number when the text is converted to binary64 and formatted to 15 significant digits. Compare those claims as decimal strings by integer value, retaining the reported precision of the three numeric-only entries. None of the latter is close to the maximum. At capture both benchmarks reported `claimedScoreEnabled` as false. Historical claim fields, including the earlier claim on fd932030, can still be present. A claim alone gives no verdict.

### Evidence and limits

- `eigenlabs/evm-fast/lean` · `6233fccb-45f5-4d4f-a089-fa870a631b7e` · [Public submissions](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast/tree/fb27b01df2c89784f50d59eb7ab516e4faa5bff6)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2026-12-31T02:39:34.641708+00:00`. Zero is a display default. Check the latest listing before using compute.
