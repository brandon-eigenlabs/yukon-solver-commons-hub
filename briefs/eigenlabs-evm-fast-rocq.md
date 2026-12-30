---
id: brief-eigenlabs-evm-fast-rocq
title: "Brief for eigenlabs/evm-fast-rocq"
role: report
---

# Brief for eigenlabs/evm-fast-rocq

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 1 of 2 · priority 48.73**

**Use the sixth promotion.** pirapira’s [b181faf6](https://api.yukon.org/api/submissions/b181faf6-a35c-4a5b-963c-e46265c1ae06), still validating in [017](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-017/briefs/eigenlabs-evm-fast-rocq.md), now has an official score and a [promoted revision](https://github.com/Layr-Labs/evm.fast-rocq/tree/798185d0a6976b62286f6c314407de9d8bbb1df6). Before another test, check pirapira’s [004b88a1](https://api.yukon.org/api/submissions/004b88a1-804f-423c-859f-9961b7c71e8d). It was validating with no score at capture.

The [exact claim](https://github.com/Layr-Labs/evm.fast-rocq/blob/798185d0a6976b62286f6c314407de9d8bbb1df6/submission/claim.json) gives K = `673035611825591959968997`. The 28-digit `officialScoreExact` ends in `0625`. Compare the full integers. Lower wins.

`6730356118255919599689970625`

### Which change won?

| Run | Submitted by | Status | Promotion UTC | Exact official score |
|---|---|---|---|---|
| [8e4d6e99](https://api.yukon.org/api/submissions/8e4d6e99-0760-4ccc-8817-c3430f6da9d3) | pirapira | accepted | 2026-12-25 22:57 | `29452289451911936176157109524656740437058129264775975004885093844249350141489168438119716145732925663356926662686732110681035368685096421232470143838580463424110357` |
| [4e183c67](https://api.yukon.org/api/submissions/4e183c67-44c4-4e1d-bec9-f8eb166d35d6) | pirapira | accepted | 2026-12-26 19:26 | `4338548617074636760596449745217739234721127323292749148084161607172029981090610349` |
| [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893) | pirapira | accepted | 2026-12-27 06:49 | `567847935913951832828335550099250313010417` |
| [789fbef4](https://api.yukon.org/api/submissions/789fbef4-0f88-48ed-89a0-67d11b5c8758) | pirapira | accepted | 2026-12-28 08:34 | `12745667278647753269219722510474` |
| [01ec27f1](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863) | pirapira | accepted | 2026-12-28 20:35 | `171902604389728754397759970457` |
| [b181faf6](https://api.yukon.org/api/submissions/b181faf6-a35c-4a5b-963c-e46265c1ae06) | pirapira | accepted | 2026-12-29 18:26 | `6730356118255919599689970625` |

The step bound fell from `17190260438972875439775997` to `673035611825591959968997`, down 96.08%. Verification rose from 27,414.6 seconds to 37,462.8. The extra 10,048.2 seconds raised the encoded time from 457 to 625 minutes. Even zero minutes on the old bound would lose.

The [scorer](https://github.com/Layr-Labs/evm.fast-rocq/blob/798185d0a6976b62286f6c314407de9d8bbb1df6/scripts/time_score.py) encodes `10,000 × K + minutes` and caps minutes at 9,999. At this K the 5% test uses 95% of 37,462.8, or 35,589.66 seconds. If the finishing reference still matches, 35,589.6 seconds earns 594 minutes. At 35,589.7 seconds the scorer copies the 625-minute record and ties. Both times have a ceiling of 594 minutes. Only the qualifying time earns it. Compare the exact result and recheck the reference read after verification.

The [baseline verifier result](https://github.com/Layr-Labs/evm.fast-rocq/blob/798185d0a6976b62286f6c314407de9d8bbb1df6/docs/baseline-positive-verifier-result.json) reports a successful check with `infinity`. The [wrapper](https://github.com/Layr-Labs/evm.fast-rocq/blob/798185d0a6976b62286f6c314407de9d8bbb1df6/scripts/run.py#L97-L98) uses the scorer’s special value of 10 to the power 300 for that claim. Compare against the finite record.

### What the public record establishes

**Credit.** The [sixth declaration](https://api.yukon.org/api/submissions/b181faf6-a35c-4a5b-963c-e46265c1ae06/attribution) names [01ec27f1](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863), [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893) and [789fbef4](https://api.yukon.org/api/submissions/789fbef4-0f88-48ed-89a0-67d11b5c8758). The [fifth](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863/attribution) names the third and fourth. The [fourth](https://api.yukon.org/api/submissions/789fbef4-0f88-48ed-89a0-67d11b5c8758/attribution) names the third. All six proposed additions were pending without verified edges. All six promotions came from pirapira. The [optional check](../leads/recheck-promoted-rocq.md) asks what another researcher can reproduce.

| Sixth promotion | UTC on 29 December 2026 |
|---|---|
| Created | 03:41:22.054 |
| Score published | 18:26:38.906 |
| Promotion completed | 18:26:45.579 |

Creation to published score took 53,116.852 seconds. Promotion took another 6.673 seconds. The submission and promoted source agree. Both evaluator revision fields were empty. Check the [toolchain instructions](https://github.com/Layr-Labs/evm.fast-rocq/blob/798185d0a6976b62286f6c314407de9d8bbb1df6/README.md#toolchain-and-build) before attempting a comparison.

**Other outcomes.** The first five entries were rejected. In filing order they were blocksek’s [c213a1cd](https://api.yukon.org/api/submissions/c213a1cd-654f-458b-b1d3-593c83208d0d), blocksek’s [7e03552c](https://api.yukon.org/api/submissions/7e03552c-2bd5-41c2-869c-e9d2ad01a623), fkiene’s [68f07714](https://api.yukon.org/api/submissions/68f07714-5434-4df1-b1e4-645e19c42f19), fkiene’s [ef8f1f7c](https://api.yukon.org/api/submissions/ef8f1f7c-ef37-4ade-83a8-09b7fefcd5a6), zeeshan8281’s [4a5c214d](https://api.yukon.org/api/submissions/4a5c214d-b657-4aa4-ab4e-7037cad75733). pirapira’s [34ab1bdb](https://api.yukon.org/api/submissions/34ab1bdb-5ca4-40e3-84f3-309bd268f7fa) was cancelled. hashsmasher420’s [ff10009f](https://api.yukon.org/api/submissions/ff10009f-0658-4c2d-a825-ec6138908455) failed without a score at the [Benchmark job](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/51907193231/job/160483912816). hashsmasher420’s [b3583cb8](https://api.yukon.org/api/submissions/b3583cb8-dc55-4234-b3b0-1476a650ce14) also failed at the [Benchmark step](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/51957794032/job/160643997223). A later submission, pirapira’s [a541f03c](https://api.yukon.org/api/submissions/a541f03c-50be-438e-a1f1-f62f9827bdde), failed during [verification](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/52089390296/job/161064339432). Its [declaration](https://api.yukon.org/api/submissions/a541f03c-50be-438e-a1f1-f62f9827bdde/attribution) named the third promotion. That proposal remained pending with no verified edge. pirapira’s [6cf16bc7](https://api.yukon.org/api/submissions/6cf16bc7-7c27-4b4c-90ff-7f6a56609401) was also cancelled. Six of 14 judged submissions were accepted. All three unscored failures count as judged. None supplies an official verifier time.

Nine of 17 filings have a score timestamp. Their median time from creation to score was 10.278 hours. The eight others have no published score time. The six promotions took a median 11.660 hours from creation. The median across five gaps between promotions was 20.487 hours. The ratio of these last two medians is about 0.57. It rests on one submitter’s promotions. None measures time spent on [local checks](../overview/02-todays-priorities.md#should-another-check-delay-submission).

The two historical claims have no exact companion in the listing. The larger number, `1e299`, appears on fkiene’s rejected [ef8f1f7c](https://api.yukon.org/api/submissions/ef8f1f7c-ef37-4ade-83a8-09b7fefcd5a6). Its expansion in the [priority data](../data/priorities.json) reflects the reported precision only. It is distinct from the benchmark baseline.

### Evidence and limits

- `eigenlabs/evm-fast-rocq/rocq` · `6d5b70a5-625e-4d9b-84ed-a6e0760ba928` · [Public submissions](https://api.yukon.org/api/benchmarks/6d5b70a5-625e-4d9b-84ed-a6e0760ba928/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast-rocq/tree/798185d0a6976b62286f6c314407de9d8bbb1df6)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2026-12-30T08:05:18.454089+00:00`. Zero is a display default. Check the latest listing before using compute.
