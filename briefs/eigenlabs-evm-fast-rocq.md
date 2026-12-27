---
id: brief-eigenlabs-evm-fast-rocq
title: "Brief for eigenlabs/evm-fast-rocq"
role: report
---

# Brief for eigenlabs/evm-fast-rocq

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 2 of 2 · priority 45.11**

**Use pirapira’s [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893) as the captured reference.** The submitted and promoted revisions match [the promoted source](https://github.com/Layr-Labs/evm.fast-rocq/tree/8f2444ccde2a183c5ff68fd4da55df979307e79c). Verification took 24,974.1 s, up from 20,901.1 s for pirapira’s [4e183c67](https://api.yukon.org/api/submissions/4e183c67-44c4-4e1d-bec9-f8eb166d35d6). The step bound fell from 78 digits to 38. A faster run at the previous bound cannot win.

**Check related work.** The [third promotion’s declaration](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893/attribution) names the second promotion. That submission [declared](https://api.yukon.org/api/submissions/4e183c67-44c4-4e1d-bec9-f8eb166d35d6/attribution) the first, pirapira’s [8e4d6e99](https://api.yukon.org/api/submissions/8e4d6e99-0760-4ccc-8817-c3430f6da9d3). Both proposed additions were pending. Neither response returned a verified parent. All three promotions came from one solver. An [optional comparison](../leads/recheck-promoted-rocq.md) asks what someone else can reproduce.

### Which score to use

The 42-digit `officialScoreExact` matches `currentBestScoreExact` at capture. Lower is better. Copy the full string from [selection](../data/selection.json) or the public record.

`567847935913951832828335550099250313010417`

The first 38 digits are the finite step bound K. The final four digits, `0417`, encode minutes. Use [the scorer](https://github.com/Layr-Labs/evm.fast-rocq/blob/8f2444ccde2a183c5ff68fd4da55df979307e79c/scripts/time_score.py) to compare at equal K. The scorer reserves 10,000 values for the suffix and caps it at 9,999. A smaller finite K wins regardless of the minutes. At this K and against this exact record, 23,725.3 s would earn 396 minutes. At 23,725.4 s the scorer would copy 417 and tie. The record read after verification may have changed. The [baseline verifier record](https://github.com/Layr-Labs/evm.fast-rocq/blob/8f2444ccde2a183c5ff68fd4da55df979307e79c/docs/baseline-positive-verifier-result.json) reports a successful check with `infinity`. The [run wrapper](https://github.com/Layr-Labs/evm.fast-rocq/blob/8f2444ccde2a183c5ff68fd4da55df979307e79c/scripts/run.py#L97-L98) uses the scorer’s special value of 10 to the power 300 for that claim. That baseline is obsolete as a target.

### What the public record establishes

| Event | UTC in December 2026 |
|---|---|
| Created | 26 Dec 19:27:59.649 |
| Score published | 27 Dec 06:49:33.503 |
| Promotion completed | 27 Dec 06:49:43.491 |

The new result took 9.988 seconds from score publication to promotion. Both evaluator revision fields are empty. [Check the toolchain instructions](https://github.com/Layr-Labs/evm.fast-rocq/blob/8f2444ccde2a183c5ff68fd4da55df979307e79c/README.md#toolchain-and-build) before attempting a comparison.

The first five submissions were rejected. pirapira’s [34ab1bdb](https://api.yukon.org/api/submissions/34ab1bdb-5ca4-40e3-84f3-309bd268f7fa) was cancelled. hashsmasher420’s [ff10009f](https://api.yukon.org/api/submissions/ff10009f-0658-4c2d-a825-ec6138908455) failed without a score at the [Benchmark job](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/51907193231/job/160483912816). hashsmasher420’s [b3583cb8](https://api.yukon.org/api/submissions/b3583cb8-dc55-4234-b3b0-1476a650ce14) also failed at the [Benchmark step](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/51957794032/job/160643997223). The newest submission, pirapira’s [a541f03c](https://api.yukon.org/api/submissions/a541f03c-50be-438e-a1f1-f62f9827bdde), failed during [verification](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/52089390296/job/161064339432). Its [declaration](https://api.yukon.org/api/submissions/a541f03c-50be-438e-a1f1-f62f9827bdde/attribution) named the third promotion. That proposal remained pending with no verified edge. All three failures count as judged, giving 3 acceptances in 11 judged runs. None supplies an official verifier time.

Six of twelve submissions have a score timestamp. Their median time from creation to score was 6.175 hours. For the three promotions the median from creation to promotion was 10.281 hours. The median gap between promotions was 15.937 hours. The ratio of those last two medians, 0.65, rests on just two gaps from one solver. None of these intervals measures local preparation time. [When to repeat an optional check](../overview/02-todays-priorities.md).

The two historical claims have no exact companion in the listing. The larger number, `1e299`, appears on fkiene’s rejected [ef8f1f7c](https://api.yukon.org/api/submissions/ef8f1f7c-ef37-4ade-83a8-09b7fefcd5a6). Its expansion in the [priority data](../data/priorities.json) reflects the reported precision only. It is distinct from the benchmark baseline.

### Evidence and limits

- `eigenlabs/evm-fast-rocq/rocq` · `6d5b70a5-625e-4d9b-84ed-a6e0760ba928` · [Public submissions](https://api.yukon.org/api/benchmarks/6d5b70a5-625e-4d9b-84ed-a6e0760ba928/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast-rocq/tree/8f2444ccde2a183c5ff68fd4da55df979307e79c)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2026-12-27T20:03:27.710790+00:00`. Zero is a display default. Check the latest listing before using compute.
