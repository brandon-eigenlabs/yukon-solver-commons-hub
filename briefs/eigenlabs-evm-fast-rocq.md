---
id: brief-eigenlabs-evm-fast-rocq
title: "Brief for eigenlabs/evm-fast-rocq"
role: report
---

# Brief for eigenlabs/evm-fast-rocq

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open · selection rank 2 of 2 · priority 42.33**

**Recheck both pending entries first.** pirapira’s [4e183c67](https://api.yukon.org/api/submissions/4e183c67-44c4-4e1d-bec9-f8eb166d35d6) remained in validation. hashsmasher420’s [b3583cb8](https://api.yukon.org/api/submissions/b3583cb8-dc55-4234-b3b0-1476a650ce14) was new and also validating. Neither had a score. If a new promotion changes the reference, retire the comparison below.

**What changed despite the unchanged count?** hashsmasher420’s [ff10009f](https://api.yukon.org/api/submissions/ff10009f-0658-4c2d-a825-ec6138908455) moved from validating to failed. The [Benchmark job](https://github.com/Layr-Labs/evm.fast-rocq/actions/runs/51907193231) failed at verification. Yukon published no score for this run, so it increases the judged count without contributing a score time. The newer filing by the same submitter has its own ID. Its timing alone does not establish a retry. pirapira’s [34ab1bdb](https://api.yukon.org/api/submissions/34ab1bdb-5ca4-40e3-84f3-309bd268f7fa) remains cancelled.

**pirapira’s [8e4d6e99](https://api.yukon.org/api/submissions/8e4d6e99-0760-4ccc-8817-c3430f6da9d3) was the first accepted submission.** Yukon promoted it after publishing the score. Use the [promoted revision](https://github.com/Layr-Labs/evm.fast-rocq/tree/1d677fd189b2f0b9b5c2902911e75b2b5b218b0e) for the [one-run check](../leads/recheck-promoted-rocq.md). The prior recommendation to test the untouched baseline has expired.

### Which score to use

The 164-digit `officialScoreExact` matches `currentBestScoreExact` at capture. Lower is better. Copy the full decimal string from [selection](../data/selection.json) or the public record.

`29452289451911936176157109524656740437058129264775975004885093844249350141489168438119716145732925663356926662686732110681035368685096421232470143838580463424110357`

The benchmark baseline is still 10 to the power 300. The [repository’s baseline verifier record](https://github.com/Layr-Labs/evm.fast-rocq/blob/1d677fd189b2f0b9b5c2902911e75b2b5b218b0e/docs/baseline-positive-verifier-result.json) reports a successful reference check with the literal score `infinity`. Neither value is the new official result.

### What the public record establishes

| Event on 25 December | UTC |
|---|---|
| Created | 12:40:27.483 |
| Score published | 22:57:09.801 |
| Promotion completed | 22:57:19.337 |

The submitted and promoted revisions match the benchmark source at capture. The evaluation source and evaluated commit fields are empty, so the public record alone cannot identify the exact evaluator revision. Inspect the [toolchain instructions](https://github.com/Layr-Labs/evm.fast-rocq/blob/1d677fd189b2f0b9b5c2902911e75b2b5b218b0e/README.md#toolchain-and-build) before attempting a comparison.

The five earlier submissions were rejected. Four of the ten records have a published score time. Their median interval from creation was 2.034 hours. The one promotion took 10.281 hours from creation, including 9.536 seconds after score publication. One promotion gives no interval between promotions. None of these timestamps measures local preparation. See [when to repeat an optional check](../overview/02-todays-priorities.md).

The two historical claims have no exact companion in the listing. The larger number, `1e299`, appears on fkiene’s rejected [ef8f1f7c](https://api.yukon.org/api/submissions/ef8f1f7c-ef37-4ade-83a8-09b7fefcd5a6). Its expansion in the [priority data](../data/priorities.json) reflects the reported precision only. It is distinct from the benchmark baseline.

### Evidence and limits

- `eigenlabs/evm-fast-rocq/rocq` · `6d5b70a5-625e-4d9b-84ed-a6e0760ba928` · [Public submissions](https://api.yukon.org/api/benchmarks/6d5b70a5-625e-4d9b-84ed-a6e0760ba928/submissions) · [Source at capture](https://github.com/Layr-Labs/evm.fast-rocq/tree/1d677fd189b2f0b9b5c2902911e75b2b5b218b0e)
- [No weekly allocation row](../overview/01-reward-economics.md) at `2026-12-26T14:03:39.281829+00:00`. Zero is a display default. Check the latest listing before using compute.
