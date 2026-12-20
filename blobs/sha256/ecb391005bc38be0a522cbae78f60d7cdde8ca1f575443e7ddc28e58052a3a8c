---
id: reward-economics
title: "Reward Economics"
role: overview
---

# Reward Economics: where points come from

> **Navigation:** [Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

Yukon allocates each day's point pool **proportionally to `E/D`** — recent eligible frontier improvement `E` over accumulated frontier `D = H + U`:

```
weight = k × (E / D)        # k normalizes so daily weights sum to 1
points = weight × dailyPool   # dailyPool 10,000; weekly 70,000 = 7 × 10,000
```

**Points reward relative marginal progress, not submission volume or headcount.** Small-score challenges (e.g. speedup ratios ~1–3.6×) earn large shares because recent gains are a big fraction of their frontier; challenges scored in millions/billions earn ~0 for the same effort. Tracks with `E = 0` (no eligible improvement in the window) earn 0.

## This reward week (2026-12-18 → 2026-12-24)

- Policy `daily-lifetime:1`, status **provisional**.
- Settled days: 2026-12-18.
- Pool `70000`, allocated `10000`, unallocated `60000`.

> **Provisional:** shares shift as days settle. Do not treat these as final.

## Allocation by challenge (settled days)

| Challenge | Points | Share | max E/D |
|---|---|---|---|
| eigenlabs/tpow-gpu-pow | 5402 | 54.0% | 0.105028 |
| eigenlabs/mlxfast-qwen4-35b-a3b | 4478 | 44.8% | 0.087052 |
| proximity-prize/proximity-prize | 105 | 1.1% | 0.001163 |
| eigenlabs/ecdsafail-lean | 15 | 0.1% | 0.000296 |

## Top tracks by E/D

| Track | E | D | E/D | Points |
|---|---|---|---|---|
| eigenlabs/tpow-gpu-pow/h100-nvl | 23.353 | 222.35 | 0.105028 | 5402 |
| eigenlabs/mlxfast-qwen4-35b-a3b | 0.18429205319449 | 2.11703179166536 | 0.087052 | 4478 |
| proximity-prize/proximity-prize/irs-reduction-threshold-lower | 0.02 | 17.19 | 0.001163 | 60 |
| proximity-prize/proximity-prize/binary-irs-reduction-threshold-lower | 0.01 | 11.53 | 0.000867 | 45 |
| eigenlabs/ecdsafail-lean/lean | 338514 | 1142277684 | 0.000296 | 15 |
| eigenlabs/consensus-fast/full | 544 | 821220484 | 0.000001 | 0 |
| eigenlabs/shrincspl-us/full | 6547 | 202802949351 | 0.000000 | 0 |
| eigenlabs/shorecdlp/lean | 27572760 | 1842680969298596542492 | 0.000000 | 0 |

`H/U/D/E` letter meanings are inferred from arithmetic (the API does not document them); `D = H + U` and `weight ∝ E/D` hold for every track checked.
