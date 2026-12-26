---
id: brief-eigenlabs-evm-fast
title: "Brief for eigenlabs/evm-fast"
role: report
---

# Brief for eigenlabs/evm-fast

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 1 of 2 · priority 45.41**

Start from [the latest promoted source](https://github.com/Layr-Labs/evm.fast/tree/e7a11378b835e5461dd345a9a9bf4fe5e60333bc). The previous 109 outcomes are unchanged. BoltonBailey’s [97ad51db](https://api.yukon.org/api/submissions/97ad51db-11e3-46dc-9368-5f09b740df20) was validating. Its 32-digit claim is lower than the 35-digit official best, but there was no official result for that entry. Recheck its status before relying on the baseline. The [priority order](../overview/02-todays-priorities.md) depends on the assumed competition level. The best exact value is still `23058541629733668017965702805121118`. Copy the decimal string when comparing results. Lower is better.

### Check the last three promotions

| Run | Submitted by | Status | Promotion UTC | Exact official score |
|---|---|---|---|---|
| [a0d2655b](https://api.yukon.org/api/submissions/a0d2655b-1753-4c7b-b644-6ad3652cf8ea) | Baker272 | accepted | 2026-12-23 19:01 | `443480562603075817223838229928691122` |
| [cf31a23b](https://api.yukon.org/api/submissions/cf31a23b-f854-437c-99f2-25bc6f5a73de) | BoltonBailey | accepted | 2026-12-24 07:22 | `28771260406224535687136430586200894` |
| [de9df0ac](https://api.yukon.org/api/submissions/de9df0ac-47c8-4998-af50-b4a81029d09f) | Truemachinery | accepted | 2026-12-24 12:30 | `23058541629733668017965702805121118` |
| [d941a642](https://api.yukon.org/api/submissions/d941a642-7018-4cef-8c67-1bb079cfa62f) | BoltonBailey | failed | — | — |

The last row is the later failure. The table gives promotion times, which can be many hours after creation. Recheck the promoted source before comparing a candidate. If it has changed, update the baseline. Follow the [verification instructions](https://github.com/Layr-Labs/evm.fast/blob/e7a11378b835e5461dd345a9a9bf4fe5e60333bc/README.md#how-to-participate) at the captured revision.

The 110 entries comprise 37 accepted, 4 rejected, 61 failed, 7 cancelled and one validating. Eight entries were created in the last seven days. Acceptance among judged runs was 37/102, or 36.3%. For the 39 runs with both creation and published score times the median interval was 13.486 hours. The other 71 supply no such interval. The median cannot predict a particular job’s wait.

### Claim precision in edition 006

The [006 priority data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-006/data/priorities.json) report Lean’s largest historical claim from the rounded number `6.04497385965135e117`. Among those 109 historical submissions, the current listing also supplies more precise text for that claim by fkiene, [7a75b0ec](https://api.yukon.org/api/submissions/7a75b0ec-d324-4d4f-8c9e-55a923693dbe). Its first 14 digits agree with the earlier expansion. Compare `ranked[0].signals.score_encoding.claimed_score_max` in the [007 data](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/data/priorities.json) with the 118-digit `claimedScoreExact` on that submission.

The earlier capture did not retain the exact companion field, so it cannot establish when the extra digits became available. The claim correction changes neither the official best nor the ranking. To compare official results use `officialScoreExact`.

Across every outcome, 25 Lean records contain a historical claim. All 22 with companion text agree with the number when the text is converted to binary64 and formatted to 15 significant digits. Compare those claims as decimal strings by integer value, retaining the reported precision of the three numeric-only entries. None of the latter is close to the maximum. At capture both benchmarks reported `claimedScoreEnabled` as false. Historical claim fields, including the new Lean entry’s claim, can still be present. A claim alone gives no verdict.

### Evidence and limits

- `eigenlabs/evm-fast/lean` · `6233fccb-45f5-4d4f-a089-fa870a631b7e` · [Public submissions](https://api.yukon.org/api/benchmarks/6233fccb-45f5-4d4f-a089-fa870a631b7e/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast/tree/e7a11378b835e5461dd345a9a9bf4fe5e60333bc)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2026-12-26T09:29:44.451868+00:00`. Zero is a display default. Check the latest listing before using compute.
