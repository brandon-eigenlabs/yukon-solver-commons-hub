---
id: brief-eigenlabs-evm-fast
title: "Brief for eigenlabs/evm-fast"
role: report
---

# Brief for eigenlabs/evm-fast

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 2 of 2 · priority 48.20**

**Use the 43rd promotion.** GumbiiDigital’s [7717a98c](https://api.yukon.org/api/submissions/7717a98c-7071-437a-a4c1-3283af881c82), still validating in [022](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-022/briefs/eigenlabs-evm-fast.md), was accepted and [promoted](https://github.com/Layr-Labs/evm.fast/tree/9c3d7f18b022691d499e63d532f0278da0be174b). Check staccDOTsol’s [b5511dc4](https://api.yukon.org/api/submissions/b5511dc4-2a92-4e31-b174-c1c81b3e207d) before running. It was still validating with no official score. [Replay the ranking](../overview/02-todays-priorities.md#what-could-reverse-the-order).

**Why did a slower run win?** The certified step bound K fell from [`158686855480767266830371194`](https://github.com/Layr-Labs/evm.fast/blob/c2aa1b08c2c0df7c0c8aa61f95ef648690e5bb4a/submission/claim.json) on staccDOTsol’s [7a3babd8](https://api.yukon.org/api/submissions/7a3babd8-af9f-4df6-88f9-cb373e46aa79) to [`150965702593425710954449514`](https://github.com/Layr-Labs/evm.fast/blob/9c3d7f18b022691d499e63d532f0278da0be174b/submission/claim.json), down 4.87%. Verification rose from 49,177.0 to 49,907.7 seconds. Those extra 730.7 seconds raised the encoded time from 820 to 832 minutes. The smaller K would win even against a zero-minute run at the previous bound.

`150965702593425710954449514 × 10000 + 832 = 1509657025934257109544495140832`

The [filing](https://api.yukon.org/api/submissions/7717a98c-7071-437a-a4c1-3283af881c82) has no `claimedScoreExact`. Read K from the promoted source and use `officialScoreExact` for the result. The [scorer](https://github.com/Layr-Labs/evm.fast/blob/9c3d7f18b022691d499e63d532f0278da0be174b/scripts/time_score.py) reserves four digits for minutes. A lower score wins.

**Would a quicker check count?** Assume the same K and a readable, unchanged record at the end of verification. The inclusive 5% improvement test uses 95% of 49,907.7 seconds, or 47,412.315 seconds. Both example times round up to 791 minutes. The second misses the cutoff and the scorer keeps the record’s suffix.

| Measured seconds | Passes the time test | Encoded minutes |
|---:|---|---:|
| 47,412.3 | Yes | 791 |
| 47,412.4 | No, copies the record | 832 |

Check the record available at finish. An unavailable record can mean a 9,999-minute fallback. A qualifying time does not guarantee promotion. Recheck the official result separately.

**What changed after the earlier cancellation?** staccDOTsol’s failed [0e82d97c](https://api.yukon.org/api/submissions/0e82d97c-5a35-48e8-85de-e77ae2b34960) and cancelled [2e0250b0](https://api.yukon.org/api/submissions/2e0250b0-307f-4960-95db-6ed54fca8ef7) claimed `195884186946621258551051106` and had no official score. The same submitter filed [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a) 6.638 seconds after the cancellation record’s update and claimed 4.02% less. This interval cannot establish preparation time or reuse.

### Nine selected promotions and an intervening failure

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
| [7717a98c](https://api.yukon.org/api/submissions/7717a98c-7071-437a-a4c1-3283af881c82) | GumbiiDigital | accepted | 2027-01-01 02:19 | `1509657025934257109544495140832` |

The [latest declaration](https://api.yukon.org/api/submissions/7717a98c-7071-437a-a4c1-3283af881c82/attribution) names GumbiiDigital’s [02a3a196](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef), BoltonBailey’s [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) and staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a). All three proposed additions were pending with no verified edges. The [declaration for 7a3babd8](https://api.yukon.org/api/submissions/7a3babd8-af9f-4df6-88f9-cb373e46aa79/attribution) names staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a). Its one proposed addition was pending with no verified edge. The [declaration for 02a3a196](https://api.yukon.org/api/submissions/02a3a196-295f-4741-8883-4fefc76a25ef/attribution) names BoltonBailey’s [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) and staccDOTsol’s [fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a). Both proposed additions were pending with no verified edges at capture. The [declaration for fd932030](https://api.yukon.org/api/submissions/fd932030-bc6e-4db4-89d4-4063c6d2fb4a/attribution) listed no dependencies, proposals or verified edges. BoltonBailey’s [declaration](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe/attribution) named [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20), whose [declaration](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20/attribution) named [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de). Both of those proposed additions were pending too. Check declarations directly. Chronology alone cannot establish reuse or independence.

Yukon recorded [7717a98c](https://api.yukon.org/api/submissions/7717a98c-7071-437a-a4c1-3283af881c82) at 12:13:36.435 UTC on 31 December, published its score at 02:19:52.687 UTC on 1 January and completed promotion 3.544 seconds later. Creation to score took 50,776.252 seconds. The [submitted and promoted source](https://github.com/Layr-Labs/evm.fast/tree/9c3d7f18b022691d499e63d532f0278da0be174b/submission) has the same commit ID in both fields. Neither evaluator revision field was populated. Recheck the [verification instructions](https://github.com/Layr-Labs/evm.fast/blob/9c3d7f18b022691d499e63d532f0278da0be174b/README.md#how-to-participate) and the latest promotion before running.

The 119 filings include 43 accepted, 4 rejected, 63 failed, 8 cancelled and 1 validating. Ten were filed in the preceding seven days. Acceptance was 43/110, or 39.1% of judged runs. An earlier filing, GumbiiDigital’s [eda9769a](https://api.yukon.org/api/submissions/eda9769a-467e-4435-ae23-a3b712aa82e4), [failed](https://github.com/Layr-Labs/evm.fast/actions/runs/52909370054) without an official score. The 45 filings with a published score timestamp took a median 13.841 hours from creation to score. The other 74 supply no such interval. These durations cannot measure preparation time before submission.

### Claim precision in edition 006

The [006 priority data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-006/data/priorities.json) report Lean’s largest historical claim from the rounded number `6.04497385965135e117`. Among those 109 historical submissions, the current listing also supplies more precise text for that claim by fkiene, [7a75b0ec](https://api.yukon.org/api/submissions/7a75b0ec-d324-4d4f-8c9e-55a923693dbe). Its first 14 digits agree with the earlier expansion. Compare `ranked[0].signals.score_encoding.claimed_score_max` in the [007 data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/data/priorities.json) with the 118-digit `claimedScoreExact` on that submission.

The earlier capture did not retain the exact companion field, so it cannot establish when the extra digits became available. The claim correction changes neither the official best nor the ranking. To compare official results use `officialScoreExact`.

Across every outcome, 31 Lean records contain a claim. All 28 with companion text agree with the number when the text is converted to binary64 and formatted to 15 significant digits. Compare those claims as decimal strings by integer value, retaining the reported precision of the three numeric-only entries. None of the latter is close to the maximum. At capture both benchmarks reported `claimedScoreEnabled` as false. Historical claim fields, including the earlier claim on fd932030, can still be present. A claim alone gives no verdict.

### Evidence and limits

- `eigenlabs/evm-fast/lean` · `6233fccb-45f5-4d4f-a089-fa870a631b7e` · [Public submissions](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast/tree/9c3d7f18b022691d499e63d532f0278da0be174b)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2027-01-01T02:28:53.394741+00:00`. Zero is a display default. Check the latest listing before using compute.
