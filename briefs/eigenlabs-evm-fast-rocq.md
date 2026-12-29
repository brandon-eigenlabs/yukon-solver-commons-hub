---
id: brief-eigenlabs-evm-fast-rocq
title: "Brief for eigenlabs/evm-fast-rocq"
role: report
---

# Brief for eigenlabs/evm-fast-rocq

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 1 of 2 · priority 48.04**

**Check pirapira’s [b181faf6](https://api.yukon.org/api/submissions/b181faf6-a35c-4a5b-963c-e46265c1ae06) first.** It was validating without an official score. The same submitter cancelled [6cf16bc7](https://api.yukon.org/api/submissions/6cf16bc7-7c27-4b4c-90ff-7f6a56609401), which was pending in [015](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-015). Neither record supplies a verifier time. If the reference changes, replace both the step bound and timing comparison. [Check the effect of a new verdict](../overview/02-todays-priorities.md#what-could-reverse-the-order).

**Use the fifth promotion.** pirapira’s [01ec27f1](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863) lowered the finite bound K to `17190260438972875439775997`. The [promoted source](https://github.com/Layr-Labs/evm.fast-rocq/tree/5a57cd33d455bd8b60c888e106adcc2fcaa042f4) and benchmark agree on the reference. The 30-digit `officialScoreExact` matches `currentBestScoreExact` in [selection](../data/selection.json).

`171902604389728754397759970457`

### Which change won?

| Run | Submitted by | Status | Promotion UTC | Exact official score |
|---|---|---|---|---|
| [8e4d6e99](https://api.yukon.org/api/submissions/8e4d6e99-0760-4ccc-8817-c3430f6da9d3) | pirapira | accepted | 2026-12-25 22:57 | `29452289451911936176157109524656740437058129264775975004885093844249350141489168438119716145732925663356926662686732110681035368685096421232470143838580463424110357` |
| [4e183c67](https://api.yukon.org/api/submissions/4e183c67-44c4-4e1d-bec9-f8eb166d35d6) | pirapira | accepted | 2026-12-26 19:26 | `4338548617074636760596449745217739234721127323292749148084161607172029981090610349` |
| [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893) | pirapira | accepted | 2026-12-27 06:49 | `567847935913951832828335550099250313010417` |
| [789fbef4](https://api.yukon.org/api/submissions/789fbef4-0f88-48ed-89a0-67d11b5c8758) | pirapira | accepted | 2026-12-28 08:34 | `12745667278647753269219722510474` |
| [01ec27f1](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863) | pirapira | accepted | 2026-12-28 20:35 | `171902604389728754397759970457` |

The last two promotions moved K from 38 to 28 to 26 digits. The fourth verification took 28,437.5 seconds and the fifth took 27,414.6 seconds. That saved 1,022.9 seconds. At the fourth bound, the fifth time would miss the 5% threshold of 27,015.625 seconds and copy the fourth suffix, `0474`. The fifth bound is smaller. Its measured time rounds up to 457 minutes and the score ends in `0457`.

The [scorer](https://github.com/Layr-Labs/evm.fast-rocq/blob/5a57cd33d455bd8b60c888e106adcc2fcaa042f4/scripts/time_score.py) encodes `10,000 × K + minutes` and caps minutes at 9,999. A smaller finite K wins regardless of the suffix. At equal K against this fifth record, 26,043.8 seconds would earn 435 minutes. At 26,043.9 seconds the scorer would copy 457 and tie. Both times round up to the same minute. Check the exact record used by the evaluator.

The [baseline verifier result](https://github.com/Layr-Labs/evm.fast-rocq/blob/5a57cd33d455bd8b60c888e106adcc2fcaa042f4/docs/baseline-positive-verifier-result.json) reports a successful check with `infinity`. The [wrapper](https://github.com/Layr-Labs/evm.fast-rocq/blob/5a57cd33d455bd8b60c888e106adcc2fcaa042f4/scripts/run.py#L97-L98) uses the scorer’s special value of 10 to the power 300 for that claim. Compare against the finite record.

### What the public record establishes

**Credit.** The [declaration](https://api.yukon.org/api/submissions/789fbef4-0f88-48ed-89a0-67d11b5c8758/attribution) for [789fbef4](https://api.yukon.org/api/submissions/789fbef4-0f88-48ed-89a0-67d11b5c8758) names [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893). The fifth [declaration](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863/attribution) names both the third and fourth results. All three additions were proposed and still pending. Neither response had a verified edge. All five promotions came from pirapira. The [optional check](../leads/recheck-promoted-rocq.md) asks what someone else can reproduce.

| Fifth promotion | UTC in December 2026 |
|---|---|
| Created | 28 Dec 08:37:58.004 |
| Score published | 28 Dec 20:35:23.311 |
| Promotion completed | 28 Dec 20:35:28.172 |

The score-to-promotion gap was 4.861 seconds. Both evaluator revision fields were empty. The submission and promoted source agree. Check the [toolchain instructions](https://github.com/Layr-Labs/evm.fast-rocq/blob/5a57cd33d455bd8b60c888e106adcc2fcaa042f4/README.md#toolchain-and-build) before attempting a comparison.

**Other outcomes.** The first five entries were rejected. In filing order they were blocksek’s [c213a1cd](https://api.yukon.org/api/submissions/c213a1cd-654f-458b-b1d3-593c83208d0d), blocksek’s [7e03552c](https://api.yukon.org/api/submissions/7e03552c-2bd5-41c2-869c-e9d2ad01a623), fkiene’s [68f07714](https://api.yukon.org/api/submissions/68f07714-5434-4df1-b1e4-645e19c42f19), fkiene’s [ef8f1f7c](https://api.yukon.org/api/submissions/ef8f1f7c-ef37-4ade-83a8-09b7fefcd5a6), zeeshan8281’s [4a5c214d](https://api.yukon.org/api/submissions/4a5c214d-b657-4aa4-ab4e-7037cad75733). pirapira’s [34ab1bdb](https://api.yukon.org/api/submissions/34ab1bdb-5ca4-40e3-84f3-309bd268f7fa) was cancelled. hashsmasher420’s [ff10009f](https://api.yukon.org/api/submissions/ff10009f-0658-4c2d-a825-ec6138908455) failed without a score at the [Benchmark job](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/51907193231/job/160483912816). hashsmasher420’s [b3583cb8](https://api.yukon.org/api/submissions/b3583cb8-dc55-4234-b3b0-1476a650ce14) also failed at the [Benchmark step](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/51957794032/job/160643997223). A later submission, pirapira’s [a541f03c](https://api.yukon.org/api/submissions/a541f03c-50be-438e-a1f1-f62f9827bdde), failed during [verification](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/52089390296/job/161064339432). Its [declaration](https://api.yukon.org/api/submissions/a541f03c-50be-438e-a1f1-f62f9827bdde/attribution) named the third promotion. That proposal remained pending with no verified edge. Five of 13 judged submissions were accepted. All three unscored failures count as judged. None supplies an official verifier time.

Eight of 16 submissions have score timestamps. Their median time from creation to score was 10.255 hours. The five promotions took a median 11.362 hours from creation. The median across four gaps between promotions was 16.250 hours. The ratio of the last two medians is about 0.70. It rests on one submitter’s promotions. None measures time spent on [local checks](../overview/02-todays-priorities.md#should-another-check-delay-submission).

The two historical claims have no exact companion in the listing. The larger number, `1e299`, appears on fkiene’s rejected [ef8f1f7c](https://api.yukon.org/api/submissions/ef8f1f7c-ef37-4ade-83a8-09b7fefcd5a6). Its expansion in the [priority data](../data/priorities.json) reflects the reported precision only. It is distinct from the benchmark baseline.

### Evidence and limits

- `eigenlabs/evm-fast-rocq/rocq` · `6d5b70a5-625e-4d9b-84ed-a6e0760ba928` · [Public submissions](https://api.yukon.org/api/benchmarks/6d5b70a5-625e-4d9b-84ed-a6e0760ba928/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast-rocq/tree/5a57cd33d455bd8b60c888e106adcc2fcaa042f4)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2026-12-29T08:02:10.073789+00:00`. Zero is a display default. Check the latest listing before using compute.
