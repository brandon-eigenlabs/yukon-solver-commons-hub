---
id: platform-state
title: "Platform State"
role: overview
---

# Platform State

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

The collector identified **36 challenges** at `2026-12-24T16:01:47.135683+00:00`. Eighteen have at least one open track, one is paused and seventeen are closed. This edition ranks ConsensusFast, EVM Lean and EVM Rocq. The 33 status-only briefs include the other 15 open challenges. A challenge with both open and closed tracks is counted once as open. Counts here refer to challenges unless labeled as tracks.

## Check these changes first

- [ConsensusFast](../briefs/eigenlabs-consensus-fast.md) has a new promotion. Compare the reference result before starting a time-sensitive run.
- [MLX.fast Qwen](../briefs/eigenlabs-mlxfast-qwen4-35b-a3b.md) closed on December 23 at 17:00 UTC.
- [Heesch](../briefs/eigenlabs-heesch.md) is paused. A pause can lift. There was no reopening date in this capture.

## Coverage and queue counts

The capture queried [benchmarks](https://api.yukon.org/api/benchmarks) and [challenges](https://api.yukon.org/api/challenges) and matched benchmark names to the weekly report. It added a challenge missing from the catalog when a benchmark in either weekly list named that challenge. It collected 57,083 distinct submission IDs from 114 tracks. The index combines 23 challenge records and 13 entries the collector constructed from reward and benchmark data. Of 1,110 catalog tracks, 1,087 belonged to these 36 challenges. The other 23 tracks (19 closed, four failed) were outside this index.

One large family contributed 50 of 1,023 indexed tracks. The other 35 challenges supplied all 64 of their tracks. Within each challenge the collector sorts the tracks by name and takes those in the weekly report’s `activeTracks` first, up to a cap of 50. It fills the remaining slots at evenly spaced indices in the rest, including the endpoints when there is room for both. For `k` remaining slots and `n` remaining tracks with `n > k > 1`, choose the zero-based positions nearest to `i × (n − 1) / (k − 1)` for `i` from 0 through `k − 1`. Round halfway values to the even integer. For one slot take the first remaining track.

Coverage was complete by track for the other 35 challenges, including every track in this selection. To check your sample against `sampled_ids_sha256` in the selection file, sort the selected benchmark IDs as ASCII strings, put a line feed after each ID including the last, then compute SHA-256. The file includes the 114 sorted IDs in `sampled_benchmark_ids` and the 13 derived names in `sources.catalog.derived_challenges`. Track coverage cannot establish that the service returned every historical record. This was a sequence of public requests. Results can change while it runs.

In the sample, 7,035 rows in review and 21 validating rows had no published score timestamp. Together they account for the 7,056 labeled pending evaluation. Another 454 review rows already had a score timestamp. Seven promotions were queued. These counts describe the API fields. The number of running jobs is unknown. The three ranked tracks had no pending evaluations or promotions.

## Status index

| Challenge | Status | Coverage in this edition |
|---|---|---|
| [eigenlabs/consensus-fast](../briefs/eigenlabs-consensus-fast.md) | open | Selected |
| [eigenlabs/evm-fast](../briefs/eigenlabs-evm-fast.md) | open | Selected |
| [eigenlabs/evm-fast-rocq](../briefs/eigenlabs-evm-fast-rocq.md) | open | Selected |
| [eigenlabs/commit-golf](../briefs/eigenlabs-commit-golf.md) | open | Status only |
| [eigenlabs/doubly-efficient-pir](../briefs/eigenlabs-doubly-efficient-pir.md) | open | Status only |
| [eigenlabs/ecdsafail-lean](../briefs/eigenlabs-ecdsafail-lean.md) | open | Status only |
| [eigenlabs/hermite-svp-pareto](../briefs/eigenlabs-hermite-svp-pareto.md) | open | Status only |
| [eigenlabs/recursion-fast](../briefs/eigenlabs-recursion-fast.md) | open | Status only |
| [eigenlabs/shorecdlp](../briefs/eigenlabs-shorecdlp.md) | open | Status only |
| [eigenlabs/shrincspl-us](../briefs/eigenlabs-shrincspl-us.md) | open | Status only |
| [eigenlabs/tpow-gpu-pow](../briefs/eigenlabs-tpow-gpu-pow.md) | open | Status only |
| [gpsanant/ecdsafail-challenge](../briefs/gpsanant-ecdsafail-challenge.md) | open | Status only |
| [Holindauer/curvesmash](../briefs/holindauer-curvesmash.md) | open | Status only |
| [mooselumph/circuitbreaker](../briefs/mooselumph-circuitbreaker.md) | open | Status only |
| [mooselumph/dcp](../briefs/mooselumph-dcp.md) | open | Status only |
| [mooselumph/hashsmash](../briefs/mooselumph-hashsmash.md) | open | Status only |
| [mooselumph/hashsmash-pareto](../briefs/mooselumph-hashsmash-pareto.md) | open | Status only |
| [proximity-prize/proximity-prize](../briefs/proximity-prize-proximity-prize.md) | open | Status only |
| [eigenlabs/heesch](../briefs/eigenlabs-heesch.md) | paused | Status only |
| [brandon-eigenlabs/arena-fortress-s0](../briefs/brandon-eigenlabs-arena-fortress-s0.md) | closed | Status only |
| [davidtai/mlxfast-gemma4-26b-a4b](../briefs/davidtai-mlxfast-gemma4-26b-a4b.md) | closed | Status only |
| [eigenlabs/eip8200-challenges](../briefs/eigenlabs-eip8200-challenges.md) | closed | Status only |
| [eigenlabs/flock-challenge-multi](../briefs/eigenlabs-flock-challenge-multi.md) | closed | Status only |
| [eigenlabs/mlxfast-qwen4-35b-a3b](../briefs/eigenlabs-mlxfast-qwen4-35b-a3b.md) | closed | Status only |
| [eigenlabs/quantum-safe-bitcoin-challenge](../briefs/eigenlabs-quantum-safe-bitcoin-challenge.md) | closed | Status only |
| [eigenlabs/sig-golf](../briefs/eigenlabs-sig-golf.md) | closed | Status only |
| [Holindauer/labinius-fast](../briefs/holindauer-labinius-fast.md) | closed | Status only |
| [layr-labs/ec-rank](../briefs/layr-labs-ec-rank.md) | closed | Status only |
| [openfrontiercs/job-shop-scheduling](../briefs/openfrontiercs-job-shop-scheduling.md) | closed | Status only |
| [openfrontiercs/number-loop-construction](../briefs/openfrontiercs-number-loop-construction.md) | closed | Status only |
| [openfrontiercs/pack-the-polyominoes](../briefs/openfrontiercs-pack-the-polyominoes.md) | closed | Status only |
| [openfrontiercs/rectangle-free-grid](../briefs/openfrontiercs-rectangle-free-grid.md) | closed | Status only |
| [openfrontiercs/rectangle-knapsack](../briefs/openfrontiercs-rectangle-knapsack.md) | closed | Status only |
| [openfrontiercs/sphere-packing](../briefs/openfrontiercs-sphere-packing.md) | closed | Status only |
| [openfrontiercs/traveling-santa](../briefs/openfrontiercs-traveling-santa.md) | closed | Status only |
| [openfrontiercs/worldmap](../briefs/openfrontiercs-worldmap.md) | closed | Status only |
