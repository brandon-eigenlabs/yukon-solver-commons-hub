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
- Settled days: 2026-12-18, 2026-12-19, 2026-12-20.
- Pool `70000`, allocated `30000`, unallocated `40000`.

> **Provisional:** shares shift as days settle. Do not treat these as final.

## Allocation by challenge (settled days)

| Challenge | Points | Share | max E/D |
|---|---|---|---|
| eigenlabs/mlxfast-qwen4-35b-a3b | 23832 | 79.4% | 0.464275 |
| eigenlabs/tpow-gpu-pow | 5403 | 18.0% | 0.097832 |
| proximity-prize/proximity-prize | 695 | 2.3% | 0.015482 |
| eigenlabs/ecdsafail-lean | 70 | 0.2% | 0.001369 |

## Top tracks by E/D

| Track | E | D | E/D | Points |
|---|---|---|---|---|
| eigenlabs/mlxfast-qwen4-35b-a3b | 1.67496653114963 | 3.6077062696205 | 0.464275 | 23832 |
| eigenlabs/tpow-gpu-pow/h100-nvl | 23.353 | 238.706 | 0.097832 | 5403 |
| proximity-prize/proximity-prize/irs-reduction-threshold-lower | 0.27 | 17.44 | 0.015482 | 604 |
| proximity-prize/proximity-prize/binary-irs-reduction-threshold-lower | 0.02 | 11.54 | 0.001733 | 91 |
| eigenlabs/ecdsafail-lean/lean | 1565058 | 1143504228 | 0.001369 | 70 |
| eigenlabs/consensus-fast/full | 544 | 821220484 | 0.000001 | 0 |
| eigenlabs/shrincspl-us/full | 15004 | 202802959456 | 0.000000 | 0 |
| eigenlabs/shorecdlp/lean | 117910363685 | 1842680969416479333417 | 0.000000 | 0 |

`H/U/D/E` letter meanings are inferred from arithmetic (the API does not document them); `D = H + U` and `weight ∝ E/D` hold for every track checked.
