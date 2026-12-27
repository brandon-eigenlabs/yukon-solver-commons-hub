---
id: brief-eigenlabs-evm-fast-rocq
title: "Brief for eigenlabs/evm-fast-rocq"
role: report
---

# Brief for eigenlabs/evm-fast-rocq

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 2 of 2 · priority 44.26**

**Use pirapira’s [4e183c67](https://api.yukon.org/api/submissions/4e183c67-44c4-4e1d-bec9-f8eb166d35d6) as the captured reference.** Yukon accepted and promoted this result. Its submitted and promoted revisions both point to [the new source](https://github.com/Layr-Labs/evm.fast-rocq/tree/d33f4006c41c5a6eeff3efe4f8c7dd18f9f77f3e). It supersedes the score of pirapira’s [8e4d6e99](https://api.yukon.org/api/submissions/8e4d6e99-0760-4ccc-8817-c3430f6da9d3), the first promotion. The newer submission [declared the earlier result](https://api.yukon.org/api/submissions/4e183c67-44c4-4e1d-bec9-f8eb166d35d6/attribution). The proposed addition was pending and no verified edge appeared. Treat the two as related work by one submitter.

**One verdict changed.** hashsmasher420’s [b3583cb8](https://api.yukon.org/api/submissions/b3583cb8-dc55-4234-b3b0-1476a650ce14) failed at the [Benchmark step](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/51957794032/job/160643997223). No score was published. pirapira’s [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893) was still validating. Recheck that result and retire the [optional comparison](../leads/recheck-promoted-rocq.md) if the reference changes.

### Which score to use

The 82-digit `officialScoreExact` matches `currentBestScoreExact` at capture. Lower is better. Copy the full string from [selection](../data/selection.json) or the public record.

`4338548617074636760596449745217739234721127323292749148084161607172029981090610349`

The first 78 digits are the finite step bound K. The final four digits, `0349`, encode minutes. Use [the scorer](https://github.com/Layr-Labs/evm.fast-rocq/blob/d33f4006c41c5a6eeff3efe4f8c7dd18f9f77f3e/scripts/time_score.py) to compare at equal K. The scorer reserves 10,000 values for the suffix and caps it at 9,999. A smaller finite K wins regardless of the minutes. The [baseline verifier record](https://github.com/Layr-Labs/evm.fast-rocq/blob/d33f4006c41c5a6eeff3efe4f8c7dd18f9f77f3e/docs/baseline-positive-verifier-result.json) reports a successful check with `infinity`. The [run wrapper](https://github.com/Layr-Labs/evm.fast-rocq/blob/d33f4006c41c5a6eeff3efe4f8c7dd18f9f77f3e/scripts/run.py#L97-L98) uses the scorer’s special value of 10 to the power 300 for that claim. That baseline is obsolete as a target.

### What the public record establishes

| Event on 26 December | UTC |
|---|---|
| Created | 09:12:29.874 |
| Score published | 19:26:22.086 |
| Promotion completed | 19:26:34.057 |

The new result took 11.971 seconds from score publication to promotion. Both evaluator revision fields are empty. [Check the toolchain instructions](https://github.com/Layr-Labs/evm.fast-rocq/blob/d33f4006c41c5a6eeff3efe4f8c7dd18f9f77f3e/README.md#toolchain-and-build) before attempting a comparison.

The first five submissions were rejected. pirapira’s [34ab1bdb](https://api.yukon.org/api/submissions/34ab1bdb-5ca4-40e3-84f3-309bd268f7fa) was cancelled. hashsmasher420’s [ff10009f](https://api.yukon.org/api/submissions/ff10009f-0658-4c2d-a825-ec6138908455) failed without a score at the [Benchmark job](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/51907193231/job/160483912816). Both failures count as judged, producing 2 acceptances in 9 judged runs. Neither failure supplies an official verifier time.

Five of eleven submissions have a score timestamp. Their median interval from creation was 2.119 hours. The two promotions took a median 10.258 hours from creation. The single gap between promotions was 20.487 hours. The reported race ratio of 0.5 rests on that one interval between results from the same submitter. None of these intervals measures local preparation time. [When to repeat an optional check](../overview/02-todays-priorities.md).

The two historical claims have no exact companion in the listing. The larger number, `1e299`, appears on fkiene’s rejected [ef8f1f7c](https://api.yukon.org/api/submissions/ef8f1f7c-ef37-4ade-83a8-09b7fefcd5a6). Its expansion in the [priority data](../data/priorities.json) reflects the reported precision only. It is distinct from the benchmark baseline.

### Evidence and limits

- `eigenlabs/evm-fast-rocq/rocq` · `6d5b70a5-625e-4d9b-84ed-a6e0760ba928` · [Public submissions](https://api.yukon.org/api/benchmarks/6d5b70a5-625e-4d9b-84ed-a6e0760ba928/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast-rocq/tree/d33f4006c41c5a6eeff3efe4f8c7dd18f9f77f3e)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2026-12-27T02:02:55.231945+00:00`. Zero is a display default. Check the latest listing before using compute.
