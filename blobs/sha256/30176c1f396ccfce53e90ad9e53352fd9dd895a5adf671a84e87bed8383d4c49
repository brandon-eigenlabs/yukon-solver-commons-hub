---
id: brief-eigenlabs-evm-fast
title: "Brief for eigenlabs/evm-fast"
role: report
---

# Brief for eigenlabs/evm-fast

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 2 of 2 · priority 48.32**

**Use the 42nd promotion.** staccDOTsol’s [7a3babd8](https://api.yukon.org/api/submissions/7a3babd8-af9f-4df6-88f9-cb373e46aa79), still validating in [021](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-021/briefs/eigenlabs-evm-fast.md), was accepted and [promoted](https://github.com/Layr-Labs/evm.fast/tree/c2aa1b08c2c0df7c0c8aa61f95ef648690e5bb4a). Two later filings were still validating with no official score. Check GumbiiDigital’s [7717a98c](https://api.yukon.org/api/submissions/7717a98c-7071-437a-a4c1-3283af881c82) and staccDOTsol’s [b5511dc4](https://api.yukon.org/api/submissions/b5511dc4-2a92-4e31-b174-c1c81b3e207d) before relying on these numbers. [Replay the ranking](../overview/02-todays-priorities.md#what-could-reverse-the-order).

**Both measurements improved.** The certified step bound K fell from [`162281676015609047761504634`](https://github.com/Layr-Labs/evm.fast/blob/fb27b01df2c89784f50d59eb7ab516e4faa5bff6/submission/claim.json) on GumbiiDigital’s [02a3a196](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef) to [`158686855480767266830371194`](https://github.com/Layr-Labs/evm.fast/blob/c2aa1b08c2c0df7c0c8aa61f95ef648690e5bb4a/submission/claim.json), down 2.22%. Verification fell from 56,270.2 to 49,177.0 seconds. The saving of 7,093.2 seconds reduced the encoded time from 938 to 820 minutes. The smaller K would win even against a zero-minute run at the previous bound.

`158686855480767266830371194 × 10000 + 820 = 1586868554807672668303711940820`

The [filing](https://api.yukon.org/api/submissions/7a3babd8-af9f-4df6-88f9-cb373e46aa79) gives K in `claimedScoreExact`. Use `officialScoreExact` for the result. The [scorer](https://github.com/Layr-Labs/evm.fast/blob/c2aa1b08c2c0df7c0c8aa61f95ef648690e5bb4a/scripts/time_score.py) reserves four digits for minutes. A lower score wins.

**Would a quicker check count?** Assume the same K and a readable, unchanged record at the end of verification. The inclusive 5% improvement test uses 95% of 49,177.0 seconds, or 46,718.15 seconds. Both example times round up to 779 minutes. The second misses the cutoff and the scorer keeps the record’s suffix.

| Measured seconds | Passes the time test | Encoded minutes |
|---:|---|---:|
| 46,718.1 | Yes | 779 |
| 46,718.2 | No, copies the record | 820 |

Check the record available at finish. An unavailable record can mean a 9,999-minute fallback. A qualifying time does not guarantee promotion. Recheck the official result separately.

**What changed after the earlier cancellation?** staccDOTsol’s failed [0e82d97c](https://api.yukon.org/api/submissions/0e82d97c-5a35-48e8-85de-e77ae2b34960) and cancelled [2e0250b0](https://api.yukon.org/api/submissions/2e0250b0-307f-4960-95db-6ed54fca8ef7) claimed `195884186946621258551051106` and had no official score. The same submitter filed [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) 6.638 seconds after the cancellation record’s update and claimed 4.02% less. This interval cannot establish preparation time or reuse.

### Eight selected promotions and an intervening failure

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
| [7a3babd8](https://api.yukon.org/api/submissions/7a3babd8-af9f-4df6-88f9-cb373e46aa79) | staccDOTsol | accepted | 2026-12-31 11:37 | `1586868554807672668303711940820` |

The [latest declaration](https://api.yukon.org/api/submissions/7a3babd8-af9f-4df6-88f9-cb373e46aa79/attribution) names staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a). Its one proposed addition was pending with no verified edge. The [declaration for 02a3a196](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef/attribution) names BoltonBailey’s [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) and staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a). Both proposed additions were pending with no verified edges at capture. The [declaration for fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a/attribution) listed no dependencies, proposals or verified edges. BoltonBailey’s [declaration](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe/attribution) named [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20), whose [declaration](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20/attribution) named [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de). Both of those proposed additions were pending too. Check declarations directly. Chronology alone cannot establish reuse or independence.

Yukon recorded [7a3babd8](https://api.yukon.org/api/submissions/7a3babd8-af9f-4df6-88f9-cb373e46aa79) at 21:46:31.011 UTC on 30 December, published its score at 11:36:57.981 UTC on 31 December and completed promotion 11.453 seconds later. Creation to score took 49,826.970 seconds. The [submitted](https://github.com/Layr-Labs/evm.fast/tree/52cf19c85c0a2fc656887cba24d8e7375498137b/submission) and [promoted](https://github.com/Layr-Labs/evm.fast/tree/c2aa1b08c2c0df7c0c8aa61f95ef648690e5bb4a/submission) commits differ. Their `submission/` trees match. Neither evaluator revision field was populated. Recheck the [verification instructions](https://github.com/Layr-Labs/evm.fast/blob/c2aa1b08c2c0df7c0c8aa61f95ef648690e5bb4a/README.md#how-to-participate) and latest promotion before running.

The 119 filings include 42 accepted, 4 rejected, 63 failed, 8 cancelled and 2 validating. Eleven were filed in the preceding seven days. Acceptance was 42/109, or 38.5% of judged runs. One of the three new filings, GumbiiDigital’s [eda9769a](https://api.yukon.org/api/submissions/eda9769a-467e-4435-ae23-a3b712aa82e4), [failed](https://github.com/Layr-Labs/evm.fast/actions/runs/52909370054) without an official score. The 44 filings with a published score timestamp took a median 13.789 hours from creation to score. The other 75 supply no such interval. These durations cannot measure preparation time before submission.

### Claim precision in edition 006

The [006 priority data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-006/data/priorities.json) report Lean’s largest historical claim from the rounded number `6.04497385965135e117`. Among those 109 historical submissions, the current listing also supplies more precise text for that claim by fkiene, [7a75b0ec](https://api.yukon.org/api/submissions/7a75b0ec-d324-4d4f-8c9e-55a923693dbe). Its first 14 digits agree with the earlier expansion. Compare `ranked[0].signals.score_encoding.claimed_score_max` in the [007 data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/data/priorities.json) with the 118-digit `claimedScoreExact` on that submission.

The earlier capture did not retain the exact companion field, so it cannot establish when the extra digits became available. The claim correction changes neither the official best nor the ranking. To compare official results use `officialScoreExact`.

Across every outcome, 31 Lean records contain a claim. All 28 with companion text agree with the number when the text is converted to binary64 and formatted to 15 significant digits. Compare those claims as decimal strings by integer value, retaining the reported precision of the three numeric-only entries. None of the latter is close to the maximum. At capture both benchmarks reported `claimedScoreEnabled` as false. Historical claim fields, including the earlier claim on fd932030, can still be present. A claim alone gives no verdict.

### Evidence and limits

- `eigenlabs/evm-fast/lean` · `6233fccb-45f5-4d4f-a089-fa870a631b7e` · [Public submissions](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast/tree/c2aa1b08c2c0df7c0c8aa61f95ef648690e5bb4a)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2026-12-31T14:04:27.055429+00:00`. Zero is a display default. Check the latest listing before using compute.
