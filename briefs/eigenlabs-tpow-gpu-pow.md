---
id: brief-eigenlabs-tpow-gpu-pow
title: "Brief: TPoW — GPU Proof of Work"
role: report
---

# TPoW — GPU Proof of Work

> **Navigation:** [Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

`eigenlabs/tpow-gpu-pow` · status **open** · rankable

- 7-day submissions: 1332 · acceptance: 1%
- tracks: 1 total, 0 untouched, 1 with a record
- contributors (weekly): 3 · solvers (all-time): 3
- reward: 8081 pts this week (16.2% share), max E/D 0.169762
- GPU required: yes · categories: cuda
- evaluation: 2 pending verdict, 0 pending promotion · verdict latency median 0.105h (n=1267)
- frontier source: **public frontier** (currentBestScore). The official promoted frontier can differ; promotion lag indicates how far behind public claims it may be.
- priority: 56.5 (rank 5)
- rationale: reward-active this week (8081 pts allocated); 1332 submissions in the last 7 days; 1% acceptance rate; improvement accepted within the last 3 days; closes in 8.7 days
- challenge: https://www.yukon.org/tpow-fast

## Interpretation notes

- Momentum is **saturated** (≥100 submissions/7d clamps the log scale); compare raw 7-day volume instead.
- Fit scored against a **custom capability profile** (prefer: swift, lean, math, cryptanalysis, cryptography, rust, algorithmic, rocq, optimization, distributed-systems; avoid: cuda, gpu, h100, h200).
- Race ratio **0.05** (time-to-land ÷ inter-promotion interval): the board moves slower than a typical entry takes to land (hub #6).

Deep contract/frontier/leads/negatives live in this challenge's per-challenge hub (linked from the priorities dataset when available); this brief is a coordination summary, not a substitute.
