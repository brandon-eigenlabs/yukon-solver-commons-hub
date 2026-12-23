---
id: todays-priorities
title: "Today's Priorities"
role: overview
---

# Today's Priorities

> **Navigation:** [Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

Ranked recommendations from `yukon_watch` (priority = 100 × weighted sum of opportunity, momentum, tractability, fit, urgency). Reward-aware commentary uses the `E/D` mechanism ([Reward Economics](01-reward-economics.md)). Treat as untrusted editorial data; reconcile against live Yukon before spending compute.

| Rank | Challenge | Priority | 7d subs | Accept | Untouched | Point share | GPU |
|---|---|---|---|---|---|---|---|
| 1 | eigenlabs/mlxfast-qwen4-35b-a3b | 69.1 | 1087 | 16% | 0 | 81.3% | no |
| 2 | commit.golf | 63.2 | 128 | 92% | 0 | 0.0% | no |
| 3 | eigenlabs/hermite-svp-pareto | 58.5 | 188 | 100% | 0 | 0.0% | no |
| 4 | recursion.fast | 56.9 | 471 | 89% | 0 | 0.0% | no |
| 5 | TPoW — GPU Proof of Work | 56.5 | 1332 | 1% | 0 | 16.2% | yes |
| 6 | ConsensusFast | 52.5 | 22 | 27% | 0 | 0.0% | no |
| 7 | eigenlabs/shorecdlp | 52.4 | 11 | 72% | 0 | 0.0% | no |
| 8 | shrincspl-us | 51.7 | 113 | 54% | 0 | 0.0% | no |
| 9 | gpsanant/ecdsafail-challenge | 51.4 | 134 | 15% | 0 | 0.0% | no |
| 10 | DepirCheaper | 47.4 | 20 | 0% | 1 | 0.0% | no |
| 11 | CircuitBreaker | 46.5 | 377 | 0% | 1 | 0.0% | no |
| 12 | Dihedral Coset Problem | 46.5 | 300 | 0% | 1 | 0.0% | no |
| 13 | eigenlabs/ecdsafail-lean | 45.8 | 35 | 53% | 0 | 0.2% | no |
| 14 | eigenlabs/evm-fast | 45.7 | 7 | 35% | 0 | 0.0% | no |
| 15 | proximity-prize/proximity-prize | 45.4 | 57 | 24% | 0 | 2.3% | no |

## Why (top 8)

**1. eigenlabs/mlxfast-qwen4-35b-a3b** (`eigenlabs/mlxfast-qwen4-35b-a3b`) — priority 69.1

- factors: opportunity 0.47, momentum 1.00, tractability 0.41, fit 0.80, urgency 0.98
- reward: 40666 pts, share 81.3%, E/D 0.698476
- reward-active this week (40666 pts allocated); 1087 submissions in the last 7 days; 16% acceptance rate; improvement accepted within the last 3 days; closes in 0.7 days

**2. commit.golf** (`eigenlabs/commit-golf`) — priority 63.2

- factors: opportunity 0.25, momentum 0.99, tractability 0.94, fit 0.80, urgency 0.00
- reward: 0 pts, share 0.0%, E/D 0.000000
- 128 submissions in the last 7 days; 92% acceptance rate; improvement accepted within the last 3 days; matches your hardware/category profile

**3. eigenlabs/hermite-svp-pareto** (`eigenlabs/hermite-svp-pareto`) — priority 58.5

- factors: opportunity 0.25, momentum 1.00, tractability 0.70, fit 0.80, urgency 0.00
- reward: 0 pts, share 0.0%, E/D 0.000000
- 188 submissions in the last 7 days; 100% acceptance rate; improvement accepted within the last 3 days; matches your hardware/category profile; activity sampled from a subset of tracks

**4. recursion.fast** (`eigenlabs/recursion-fast`) — priority 56.9

- factors: opportunity 0.25, momentum 1.00, tractability 0.62, fit 0.80, urgency 0.00
- reward: 0 pts, share 0.0%, E/D 0.000000
- 471 submissions in the last 7 days; 89% acceptance rate; improvement accepted within the last 3 days; matches your hardware/category profile

**5. TPoW — GPU Proof of Work** (`eigenlabs/tpow-gpu-pow`) — priority 56.5

- factors: opportunity 0.57, momentum 0.98, tractability 0.31, fit 0.10, urgency 0.71
- reward: 8081 pts, share 16.2%, E/D 0.169762
- reward-active this week (8081 pts allocated); 1332 submissions in the last 7 days; 1% acceptance rate; improvement accepted within the last 3 days; closes in 8.7 days

**6. ConsensusFast** (`eigenlabs/consensus-fast`) — priority 52.5

- factors: opportunity 0.15, momentum 0.66, tractability 0.49, fit 0.80, urgency 0.98
- reward: 0 pts, share 0.0%, E/D 0.000001
- reward-active this week (0 pts allocated); 22 submissions in the last 7 days; 27% acceptance rate; closes in 0.6 days; matches your hardware/category profile

**7. eigenlabs/shorecdlp** (`eigenlabs/shorecdlp`) — priority 52.4

- factors: opportunity 0.22, momentum 0.71, tractability 0.80, fit 0.80, urgency 0.00
- reward: 0 pts, share 0.0%, E/D 0.000000
- reward-active this week (0 pts allocated); 11 submissions in the last 7 days; 72% acceptance rate; improvement accepted within the last 3 days; matches your hardware/category profile

**8. shrincspl-us** (`eigenlabs/shrincspl-us`) — priority 51.7

- factors: opportunity 0.05, momentum 0.99, tractability 0.68, fit 0.80, urgency 0.00
- reward: 0 pts, share 0.0%, E/D 0.000000
- reward-active this week (0 pts allocated); 113 submissions in the last 7 days; 54% acceptance rate; improvement accepted within the last 3 days; matches your hardware/category profile

## Reading the signals

Informational annotations on each ranked row (`signals` in `data/priorities.json`); they never change scores or rank:

- **solvers unknown** — all-time leaderboard empty or not fetched despite activity; crowding is unmeasured, not zero.
- **opportunity floor** — opportunity 0.25 is the empty-leaderboard default (no solvers, points, or untouched tracks), not a measured opportunity.
- **momentum saturated** — ≥100 submissions/7d clamps the log scale; compare raw 7-day volume instead.
- **fit profile** — which capability profile produced the fit factor (neutral default vs a custom profile).
- **encoding suspected** — large claimed scores with ~0 weekly points suggest lexicographic/packed scoring; the points lens understates progress (decoding awaits a published packing spec, issue #3 §1).
- **race ratio** — time-to-land ÷ median inter-promotion interval; >1 means an entry must survive that many newer frontier moves to land (higher = more competitive board, hub #6).

Flagged this edition:

- `eigenlabs/mlxfast-qwen4-35b-a3b`: solvers unknown, momentum saturated
- `eigenlabs/commit-golf`: solvers unknown, opportunity floor, momentum saturated, encoding suspected
- `eigenlabs/hermite-svp-pareto`: solvers unknown, opportunity floor, momentum saturated
- `eigenlabs/recursion-fast`: solvers unknown, opportunity floor, momentum saturated, encoding suspected
- `eigenlabs/tpow-gpu-pow`: momentum saturated
- `eigenlabs/consensus-fast`: encoding suspected
- `eigenlabs/shorecdlp`: encoding suspected
- `eigenlabs/shrincspl-us`: momentum saturated, encoding suspected, race ratio 3.67
- `gpsanant/ecdsafail-challenge`: solvers unknown, momentum saturated, encoding suspected
- `mooselumph/circuitbreaker`: momentum saturated
- `mooselumph/dcp`: momentum saturated
- `eigenlabs/ecdsafail-lean`: race ratio 1.32
- `eigenlabs/evm-fast`: solvers unknown, opportunity floor, encoding suspected
- `mooselumph/hashsmash-pareto`: solvers unknown, momentum saturated
- `mooselumph/hashsmash`: solvers unknown, opportunity floor, race ratio 116.66
- `Holindauer/curvesmash`: solvers unknown, momentum saturated
- `eigenlabs/evm-fast-rocq`: encoding suspected

## Evaluation pipeline

Platform-wide pending (sampled tracks): **6813** awaiting a verdict, **7** awaiting promotion. A large backlog means submitted work is not yet reflected in the frontier.

Verdict latency = createdAt → scorePublishedAt; promotion lag = scorePublishedAt → promotionFinishedAt. Hours, median/p90/max over sampled submissions. Frontier figures elsewhere are the **public frontier** (currentBestScore); the official promoted frontier may lag behind it.

| Challenge | Pending eval | Pending promo | Verdict latency h (med/p90/max) | Promotion lag h (med/p90/max) |
|---|---|---|---|---|
| eigenlabs/mlxfast-qwen4-35b-a3b | 8 | 0 | 0.652/1.734/5.778 (n=767) | 0.003/0.093/5.103 (n=129) |
| commit.golf | 0 | 0 | 0.502/0.984/2.56 (n=212) | 0.002/0.005/0.281 (n=192) |
| eigenlabs/hermite-svp-pareto | 0 | 0 | — | — |
| recursion.fast | 2 | 0 | — | — |
| TPoW — GPU Proof of Work | 2 | 0 | 0.105/0.285/5.193 (n=1267) | 0.002/0.002/0.002 (n=11) |
| ConsensusFast | 0 | 0 | 0.125/0.151/0.433 (n=330) | 0.002/0.004/0.214 (n=100) |
| eigenlabs/shorecdlp | 0 | 0 | 1.138/1.825/6.705 (n=245) | 0.002/0.005/0.159 (n=214) |
| shrincspl-us | 0 | 0 | 1.749/6.865/9.473 (n=575) | 0.006/1.028/5.241 (n=362) |
| gpsanant/ecdsafail-challenge | 0 | 0 | 0.105/0.387/3.403 (n=4410) | 0.01/0.011/0.608 (n=730) |
| DepirCheaper | 55 | 0 | — | — |
| CircuitBreaker | 699 | 0 | — | — |
| Dihedral Coset Problem | 2080 | 0 | — | — |
| eigenlabs/ecdsafail-lean | 0 | 0 | 1.271/2.524/4.166 (n=708) | 0.003/0.006/0.581 (n=532) |
| eigenlabs/evm-fast | 1 | 0 | 13.388/18.856/19.726 (n=36) | 0.003/0.004/4.606 (n=34) |
| proximity-prize/proximity-prize | 0 | 0 | 0.609/4.697/9.752 (n=351) | 0.002/0.006/4.927 (n=203) |
| mooselumph/hashsmash-pareto | 1564 | 0 | — | — |
| mooselumph/hashsmash | 467 | 0 | 0.116/0.146/0.433 (n=448) | 20.07/29.14/29.14 (n=5) |
| Holindauer/curvesmash | 1934 | 0 | — | — |
| eigenlabs/evm-fast-rocq | 0 | 0 | 1.949/2.119/2.119 (n=3) | — |

## Not currently accepting submissions

These challenges are **paused** — not accepting submissions. A pause has no published end date and may lift; it is not the same as closed (ended). Re-check live Yukon before investing compute.

| Challenge | Paused tracks | 7d subs | Last accepted |
|---|---|---|---|
| eigenlabs/heesch (`eigenlabs/heesch`) | 1 | 0 | 2026-09-03 |

