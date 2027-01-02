---
id: brief-eigenlabs-evm-fast-rocq
title: "Brief for eigenlabs/evm-fast-rocq"
role: report
---

# Brief for eigenlabs/evm-fast-rocq

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 1 of 2 · priority 50.53**

**Use the tenth promotion.** pirapira’s [d23fd947](https://api.yukon.org/api/submissions/d23fd947-67e9-4581-b16c-ce98d493571a) was still validating in [026](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-026/briefs/eigenlabs-evm-fast-rocq.md). Yukon accepted it and [promoted this revision](https://github.com/Layr-Labs/evm.fast-rocq/tree/b7157cbde19b00978ea895fd420e4df087b96502) on 2 January. Check pirapira’s [201215fd](https://api.yukon.org/api/submissions/201215fd-2a92-431d-af2b-9ca0e1caabda) for a newer result. It was validating at capture.

**Why did a slower run win?** The step bound K fell from [`5633425181765282458613`](https://github.com/Layr-Labs/evm.fast-rocq/blob/6b0307d52abf1fba537e1d275ffdb3ac28f97ae8/submission/claim.json) on pirapira’s [766e3a58](https://api.yukon.org/api/submissions/766e3a58-da96-4d82-8c48-d6ad3c14c3ba) to [`2486999196676743655586`](https://github.com/Layr-Labs/evm.fast-rocq/blob/b7157cbde19b00978ea895fd420e4df087b96502/submission/claim.json), down 55.85%. Verification rose from 49,068.0 to 53,667.4 seconds. The extra 4,599.4 seconds pushed the encoded time from 818 to 895 minutes. Even zero minutes at the ninth bound would lose.

The listing had no claimed score for the tenth promotion. Divide `officialScoreExact` by 10,000 with integer arithmetic. The quotient gives K, and the four trailing digits `0895` give the minutes.

`2486999196676743655586 × 10000 + 895 = 24869991966767436555860895`

### Which change won?

| Run | Submitted by | Status | Promotion UTC | Exact official score |
|---|---|---|---|---|
| [8e4d6e99](https://api.yukon.org/api/submissions/8e4d6e99-0760-4ccc-8817-c3430f6da9d3) | pirapira | accepted | 2026-12-25 22:57 | `29452289451911936176157109524656740437058129264775975004885093844249350141489168438119716145732925663356926662686732110681035368685096421232470143838580463424110357` |
| [4e183c67](https://api.yukon.org/api/submissions/4e183c67-44c4-4e1d-bec9-f8eb166d35d6) | pirapira | accepted | 2026-12-26 19:26 | `4338548617074636760596449745217739234721127323292749148084161607172029981090610349` |
| [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893) | pirapira | accepted | 2026-12-27 06:49 | `567847935913951832828335550099250313010417` |
| [789fbef4](https://api.yukon.org/api/submissions/789fbef4-0f88-48ed-89a0-67d11b5c8758) | pirapira | accepted | 2026-12-28 08:34 | `12745667278647753269219722510474` |
| [01ec27f1](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863) | pirapira | accepted | 2026-12-28 20:35 | `171902604389728754397759970457` |
| [b181faf6](https://api.yukon.org/api/submissions/b181faf6-a35c-4a5b-963c-e46265c1ae06) | pirapira | accepted | 2026-12-29 18:26 | `6730356118255919599689970625` |
| [004b88a1](https://api.yukon.org/api/submissions/004b88a1-804f-423c-859f-9961b7c71e8d) | pirapira | accepted | 2026-12-30 10:15 | `1643597386497676233346750675` |
| [4e27c0e7](https://api.yukon.org/api/submissions/4e27c0e7-039d-4341-87ed-0dd7cd0836eb) | pirapira | accepted | 2026-12-31 02:39 | `742989363049338477953830711` |
| [766e3a58](https://api.yukon.org/api/submissions/766e3a58-da96-4d82-8c48-d6ad3c14c3ba) | pirapira | accepted | 2027-01-01 18:32 | `56334251817652824586130818` |
| [d23fd947](https://api.yukon.org/api/submissions/d23fd947-67e9-4581-b16c-ce98d493571a) | pirapira | accepted | 2027-01-02 13:59 | `24869991966767436555860895` |

**What can a scored rejection tell us?** hashsmasher420’s [53bdb24b](https://api.yukon.org/api/submissions/53bdb24b-173d-4b0e-b707-afef0573206b) verified in 38,820.2 seconds, 3,828.6 fewer than the eighth promotion. The rejection was recorded after the eighth promotion and before the ninth. The public score `1483307021781016424265570648` encodes K = `148330702178101642426557` and 648 minutes. That K exceeds the eighth bound, so the shorter time cannot win this comparison. This explains the score ordering only. We did not verify the rejected source or establish the reason for the verdict.

**At equal K, compare seconds before rounding.** The [scorer](https://github.com/Layr-Labs/evm.fast-rocq/blob/b7157cbde19b00978ea895fd420e4df087b96502/scripts/time_score.py) uses the readable record and an inclusive 5% improvement test. With the new bound and 53,667.4 seconds on record, the cutoff is `53,667.4 × 0.95 = 50,984.03` seconds. Both examples round up to 850 minutes, but only the first earns them.

| Verification seconds | Meets the cutoff | Encoded minutes |
|---:|---|---:|
| 50,984.0 | Yes, by 0.03 seconds | 850 |
| 50,984.1 | No, ties the record | 895 |

The scorer caps minutes at 9,999. An unreadable current score gives 9,999 minutes. Recheck the live target and scoring rule before timing a run.

The [baseline verifier result](https://github.com/Layr-Labs/evm.fast-rocq/blob/b7157cbde19b00978ea895fd420e4df087b96502/docs/baseline-positive-verifier-result.json) reports a successful check with `infinity`. The [wrapper](https://github.com/Layr-Labs/evm.fast-rocq/blob/b7157cbde19b00978ea895fd420e4df087b96502/scripts/run.py#L97-L98) uses the scorer’s special value of 10 to the power 300 for that claim. Compare against the finite record.

### What the public record establishes

**Credit.** The [tenth declaration](https://api.yukon.org/api/submissions/d23fd947-67e9-4581-b16c-ce98d493571a/attribution), [ninth](https://api.yukon.org/api/submissions/766e3a58-da96-4d82-8c48-d6ad3c14c3ba/attribution), [eighth](https://api.yukon.org/api/submissions/4e27c0e7-039d-4341-87ed-0dd7cd0836eb/attribution), [seventh](https://api.yukon.org/api/submissions/004b88a1-804f-423c-859f-9961b7c71e8d/attribution) and [sixth](https://api.yukon.org/api/submissions/b181faf6-a35c-4a5b-963c-e46265c1ae06/attribution) all name [01ec27f1](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863), [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893) and [789fbef4](https://api.yukon.org/api/submissions/789fbef4-0f88-48ed-89a0-67d11b5c8758). The [fifth](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863/attribution) names the third and fourth. The [fourth](https://api.yukon.org/api/submissions/789fbef4-0f88-48ed-89a0-67d11b5c8758/attribution) names the third. The [third](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893/attribution) names the second, 4e183c67. All nineteen proposed additions from the third through tenth promotions were pending without verified edges. The tenth does not declare the ninth. All ten promotions came from pirapira. Neither the sequence of promotions nor a matching submitter establishes reuse. The [optional check](../leads/recheck-promoted-rocq.md) asks what another researcher can reproduce.

| Tenth promotion | UTC in January 2027 |
|---|---|
| Created | 1 Jan 18:43:46.600 |
| Score published | 2 Jan 13:59:09.060 |
| Promoted | 2 Jan 13:59:16.187 |

Creation to published score took 69,322.460 seconds. Promotion took another 7.127 seconds. The submission and promoted source agree. Both evaluator revision fields were empty. Check the [toolchain instructions](https://github.com/Layr-Labs/evm.fast-rocq/blob/b7157cbde19b00978ea895fd420e4df087b96502/README.md#toolchain-and-build) before attempting a comparison.

**Other outcomes.** The first five entries were rejected. In filing order they were blocksek’s [c213a1cd](https://api.yukon.org/api/submissions/c213a1cd-654f-458b-b1d3-593c83208d0d), blocksek’s [7e03552c](https://api.yukon.org/api/submissions/7e03552c-2bd5-41c2-869c-e9d2ad01a623), fkiene’s [68f07714](https://api.yukon.org/api/submissions/68f07714-5434-4df1-b1e4-645e19c42f19), fkiene’s [ef8f1f7c](https://api.yukon.org/api/submissions/ef8f1f7c-ef37-4ade-83a8-09b7fefcd5a6), zeeshan8281’s [4a5c214d](https://api.yukon.org/api/submissions/4a5c214d-b657-4aa4-ab4e-7037cad75733). pirapira’s [34ab1bdb](https://api.yukon.org/api/submissions/34ab1bdb-5ca4-40e3-84f3-309bd268f7fa) was cancelled. hashsmasher420’s [ff10009f](https://api.yukon.org/api/submissions/ff10009f-0658-4c2d-a825-ec6138908455) failed without a score at the [Benchmark job](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/51907193231/job/160483912816). hashsmasher420’s [b3583cb8](https://api.yukon.org/api/submissions/b3583cb8-dc55-4234-b3b0-1476a650ce14) also failed at the [Benchmark step](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/51957794032/job/160643997223). A later submission, pirapira’s [a541f03c](https://api.yukon.org/api/submissions/a541f03c-50be-438e-a1f1-f62f9827bdde), failed during [verification](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/52089390296/job/161064339432). Its [declaration](https://api.yukon.org/api/submissions/a541f03c-50be-438e-a1f1-f62f9827bdde/attribution) named the third promotion. That proposal remained pending with no verified edge. pirapira’s [6cf16bc7](https://api.yukon.org/api/submissions/6cf16bc7-7c27-4b4c-90ff-7f6a56609401) was also cancelled. pirapira’s [ec13350e](https://api.yukon.org/api/submissions/ec13350e-5c20-4594-bc88-431cc72f854a) failed without an official score. pirapira’s [06390cc7](https://api.yukon.org/api/submissions/06390cc7-8c0d-4191-91de-7a9b0e3a5fba) was cancelled. Ten of 20 judged submissions were accepted. All four unscored failures count as judged. None supplies an official verifier time.

Fourteen of 24 filings have a score timestamp. Their median time from creation to score was 12.116 hours. The ten others have no published score time. The ten promotions took a median 13.516 hours from creation. The median across nine gaps between promotions was 19.440 hours. The ratio of these last two medians is about 0.70. It rests on one submitter’s promotions. None measures time spent on [local checks](../overview/02-todays-priorities.md#should-another-check-delay-submission).

The two historical claims have no exact companion in the listing. The larger number, `1e299`, appears on fkiene’s rejected [ef8f1f7c](https://api.yukon.org/api/submissions/ef8f1f7c-ef37-4ade-83a8-09b7fefcd5a6). Its expansion in the [priority data](../data/priorities.json) reflects the reported precision only. It is distinct from the benchmark baseline.

### Evidence and limits

- `eigenlabs/evm-fast-rocq/rocq` · `6d5b70a5-625e-4d9b-84ed-a6e0760ba928` · [Public submissions](https://api.yukon.org/api/benchmarks/6d5b70a5-625e-4d9b-84ed-a6e0760ba928/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast-rocq/tree/b7157cbde19b00978ea895fd420e4df087b96502)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2027-01-02T14:08:27.052870+00:00`. Zero is a display default. Check the latest listing before using compute.
