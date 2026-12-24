---
id: brief-eigenlabs-consensus-fast
title: "Brief for ConsensusFast"
role: report
---

# Brief for ConsensusFast

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**Open at capture · selection rank 1 of 3 · priority 54.94**

First within this three-track selection. The promoted result improved by 64 ns on December 23. A tie on December 24 was rejected. At capture the track was scheduled to close December 25 at 01:00 UTC. Check the remaining time before a new run. Zero allocated points at capture.

The [Lean statement at the captured revision](https://github.com/Layr-Labs/consensus-fast-public/blob/4324f3d69b5fc155594e0782e3b9340a6e58491a/Consensus/Statements.lean) requires a refinement witness and proofs of agreement, validity and termination. A faster local run alone cannot establish those properties.

### Check the size of the change

The previous accepted best was `b3645ab2-93c8-4f0e-9e91-974f31e7207a` at 121,614,416 ns. Yukon rejected the December 23 result `f30463b5-36cd-4b92-836a-dbf7cc745391` at 121,615,536 ns. That run took 1,120 ns longer. Yukon then accepted and promoted `c000ed94-edb1-4f41-95cc-04b72e09efe7` at 121,614,352 ns. That is 64 ns faster than the previous best. Lower is better. On December 24 Yukon rejected [a separate submission](https://yukon.org/submissions/0f39129d-3014-4b36-90e2-9f2c308f7333) that also took 121,614,352 ns. A tie leaves the promoted reference unchanged.

A rejected result tells us how the whole submission scored. It does not identify which component caused the loss. Before comparing another run, [check the reference result](../leads/compare-consensus-fast.md) and write down the revision and the evaluation conditions. Allow time for validation before the closing time.

### Evidence and limits

- [Benchmark list](https://api.yukon.org/api/benchmarks) · `eigenlabs/consensus-fast/full` · `406d22e1-3fcb-4fdf-bb30-eb1df902a546`
- [Source at capture](https://github.com/Layr-Labs/consensus-fast-public/tree/4324f3d69b5fc155594e0782e3b9340a6e58491a) · [Live submissions](https://api.yukon.org/api/benchmarks/406d22e1-3fcb-4fdf-bb30-eb1df902a546/submissions)
- 382 captured rows. 101 accepted, 236 rejected, 42 failed, 3 cancelled and 0 validating.
- 20 submissions in the seven days up to capture. Acceptance is 101/379 (26.6%) over the full judged history.
- Median time from creation to published score was 0.125 hours across 337 usable pairs. Published scores and promotions are separate events.
- The [weekly report](../overview/01-reward-economics.md) explicitly recorded zero points, E = 608 and D = 821,220,548. Two contributors were listed.
- Captured `2026-12-24T16:01:47.135683+00:00`. Check the [current Yukon listing](https://www.yukon.org/consensus-fast) and the benchmark rules before using compute.
