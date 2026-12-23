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
- Settled days: 2026-12-18, 2026-12-19, 2026-12-20, 2026-12-21, 2026-12-22.
- Pool `70000`, allocated `50000`, unallocated `20000`.

> **Provisional:** shares shift as days settle. Do not treat these as final.

## Allocation by challenge (settled days)

| Challenge | Points | Share | max E/D |
|---|---|---|---|
| eigenlabs/mlxfast-qwen4-35b-a3b | 40666 | 81.3% | 0.698476 |
| eigenlabs/tpow-gpu-pow | 8081 | 16.2% | 0.169762 |
| proximity-prize/proximity-prize | 1171 | 2.3% | 0.024432 |
| eigenlabs/ecdsafail-lean | 82 | 0.2% | 0.001760 |

## Top tracks by E/D

| Track | E | D | E/D | Points |
|---|---|---|---|---|
| eigenlabs/mlxfast-qwen4-35b-a3b | 4.47715760478644 | 6.40989734325731 | 0.698476 | 40666 |
| eigenlabs/tpow-gpu-pow/h100-nvl | 44.034 | 259.387 | 0.169762 | 8081 |
| proximity-prize/proximity-prize/irs-reduction-threshold-lower | 0.43 | 17.6 | 0.024432 | 894 |
| proximity-prize/proximity-prize/binary-irs-reduction-threshold-lower | 0.08 | 11.6 | 0.006897 | 277 |
| eigenlabs/ecdsafail-lean/lean | 2012868 | 1143952038 | 0.001760 | 82 |
| eigenlabs/consensus-fast/full | 544 | 821220484 | 0.000001 | 0 |
| eigenlabs/shrincspl-us/full | 18255 | 202802963299 | 0.000000 | 0 |
| eigenlabs/shorecdlp/lean | 147348207598 | 1842680969445917177330 | 0.000000 | 0 |

`H/U/D/E` letter meanings are inferred from arithmetic (the API does not document them); `D = H + U` and `weight ∝ E/D` hold for every track checked.
