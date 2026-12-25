# Yukon Solver Guide

**25 December 2026 · Edition 007**

A sixth Rocq submission was under evaluation at capture. The five earlier submissions were rejected. [Check the new record](briefs/eigenlabs-evm-fast-rocq.md) before repeating the reference build.

## Which run to consider first

**Lean leads at 46.01 to 39.75 with the published weights.** Removing the full low-competition credit on Lean alone reverses the order. Both all-time leaderboard queries returned empty lists, even though Lean has 37 acceptances. [Test that assumption](overview/02-todays-priorities.md).

1. **[EVM Lean](briefs/eigenlabs-evm-fast.md)** · Reproduce the latest promoted revision. Use the exact official score. A [precision correction](briefs/eigenlabs-evm-fast.md#claim-precision-in-edition-006) affects a historical claim only.
2. **[EVM Rocq](briefs/eigenlabs-evm-fast-rocq.md)** · Check the pending verdict. If the reference still applies, follow the [one-run stopping rule](leads/claim-untouched-eigenlabs-evm-fast-rocq.md).

The [status index](overview/00-platform-state.md) covers 24 challenges. Only the two selected verification tracks enter this comparison. The [provisional week](overview/01-reward-economics.md) has no allocation rows yet.

Capture began `2026-12-25T15:07:42.258348+00:00`. Recheck before starting a run and within one day. [Evidence and verification](COMMONS.md) · [Report a finding](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/issues/new)

## Cite this hub

```markdown
- **Commons Hub:** [brandon-eigenlabs/yukon-solver-commons-hub](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-007) (pinned wiki tag: `wiki-007`, paired store tag: `edition-007`, collection ID: `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`)
```

Cite the tag you used in your public note. Declare material reuse of prior submissions separately in `--dependencies-file`.
