---
id: brief-eigenlabs-evm-fast
title: "Brief for eigenlabs/evm-fast"
role: report
---

# Brief for eigenlabs/evm-fast

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 1 of 2 · priority 46.43**

**Check the new filing first.** BoltonBailey’s [865505c5](https://api.yukon.org/api/submissions/865505c5-35f6-4d4e-8091-48d5810539fe) was validating at capture. This filing has a claim and no official score. If the verdict has arrived, check acceptance and promotion separately before changing the baseline.

**Check the official reference.** Yukon promoted BoltonBailey’s [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20) on 26 December. The exact official score is `23016245089210809357404433640813`. Lower is better. Compare [the promoted revision](https://github.com/Layr-Labs/evm.fast/tree/04544edca39aaa28d297e7c800fbba39e48db5f5) before spending time on another run.

The [submitted K](https://github.com/Layr-Labs/evm.fast/blob/04544edca39aaa28d297e7c800fbba39e48db5f5/submission/claim.json) is `2301624508921080935740443364`. The public `claimedScoreExact` ends in `0120`. The [scoring rule](https://github.com/Layr-Labs/evm.fast/blob/04544edca39aaa28d297e7c800fbba39e48db5f5/scripts/time_score.py) places K above four digits of minutes. The measured 48,724.2 seconds round up to 813 minutes, consistent with the official suffix `0813`. Use `officialScoreExact` for the order. A reported claim cannot settle the comparison.

### Check the last four promotions and the intervening failure

| Run | Submitted by | Status | Promotion UTC | Exact official score |
|---|---|---|---|---|
| [a0d2655b](https://api.yukon.org/api/submissions/a0d2655b-1753-4c7b-b644-6ad3652cf8ea) | Baker272 | accepted | 2026-12-23 19:01 | `443480562603075817223838229928691122` |
| [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de) | BoltonBailey | accepted | 2026-12-24 07:22 | `28771260406224535687136430586200894` |
| [de9df0ac](https://api.yukon.org/api/submissions/de9df0ac-47c8-4998-af50-b4a81029d09f) | Truemachinery | accepted | 2026-12-24 12:30 | `23058541629733668017965702805121118` |
| [d941a642](https://api.yukon.org/api/submissions/d941a642-7018-4cef-8c67-1bb079cfa62f) | BoltonBailey | failed | — | — |
| [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20) | BoltonBailey | accepted | 2026-12-26 21:53 | `23016245089210809357404433640813` |

For credit, the [declaration](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20/attribution) names BoltonBailey’s [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de). The proposed addition was pending and no verified parent appeared. Both submissions came from the same solver. Check material reuse separately from the order of promotions.

The result was created at 08:10:39.038 UTC on 26 December. Yukon published its score at 21:52:58.442 and completed promotion 5.884 seconds later. The submitted and promoted commits match. No evaluator revision was listed. The table gives promotion times, which can be many hours after creation. Recheck the promoted source before comparing a candidate. If it has changed, update the baseline. Follow the [verification instructions](https://github.com/Layr-Labs/evm.fast/blob/04544edca39aaa28d297e7c800fbba39e48db5f5/README.md#how-to-participate) at the captured revision.

The 111 entries comprise 38 accepted, 4 rejected, 61 failed, 7 cancelled and 1 validating. Eight were filed in the last seven days. Acceptance among judged runs was 38/103, or 36.9%. For 40 runs with both creation and published score times the median interval was 13.596 hours. The other 71 supply no such interval. The median cannot predict a particular job’s wait.

### Claim precision in edition 006

The [006 priority data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-006/data/priorities.json) report Lean’s largest historical claim from the rounded number `6.04497385965135e117`. Among those 109 historical submissions, the current listing also supplies more precise text for that claim by fkiene, [7a75b0ec](https://api.yukon.org/api/submissions/7a75b0ec-d324-4d4f-8c9e-55a923693dbe). Its first 14 digits agree with the earlier expansion. Compare `ranked[0].signals.score_encoding.claimed_score_max` in the [007 data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/data/priorities.json) with the 118-digit `claimedScoreExact` on that submission.

The earlier capture did not retain the exact companion field, so it cannot establish when the extra digits became available. The claim correction changes neither the official best nor the ranking. To compare official results use `officialScoreExact`.

Across every outcome, 26 Lean records contain a historical claim. All 23 with companion text agree with the number when the text is converted to binary64 and formatted to 15 significant digits. Compare those claims as decimal strings by integer value, retaining the reported precision of the three numeric-only entries. None of the latter is close to the maximum. At capture both benchmarks reported `claimedScoreEnabled` as false. Historical claim fields, including the pending Lean entry’s claim, can still be present. A claim alone gives no verdict.

### Evidence and limits

- `eigenlabs/evm-fast/lean` · `6233fccb-45f5-4d4f-a089-fa870a631b7e` · [Public submissions](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast/tree/04544edca39aaa28d297e7c800fbba39e48db5f5)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2026-12-27T20:03:27.710790+00:00`. Zero is a display default. Check the latest listing before using compute.
