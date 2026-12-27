# Yukon Solver Guide

**27 December 2026 · Edition 013**

**Rocq’s new record took longer to verify.** Yukon promoted pirapira’s [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893). Its step bound fell from 78 digits to 38 while verification took 4,073 s longer. The [Rocq brief](briefs/eigenlabs-evm-fast-rocq.md) shows which field decided the result.

## Which run to consider first

**Lean led 46.49 to 45.52 at capture.** The margin shrank to 0.97 points. Both rewards leaderboards were empty despite public acceptances. Four hypothetical Lean rows alone would reverse the ranking. [Test that assumption](overview/02-todays-priorities.md) before deciding where to work.

**The same 121 IDs now have no outstanding verdicts.** One new promotion changed both the target and the priority calculation.

1. **[EVM Lean](briefs/eigenlabs-evm-fast.md)** · Check the official time suffix and the declared predecessor before reusing the result.
2. **[EVM Rocq](briefs/eigenlabs-evm-fast-rocq.md)** · Compare exact step bounds before spending time on an [optional verification](leads/recheck-promoted-rocq.md).

**Ready to submit?** Finish all required checks. Before repeating an optional test, name a result that would change your decision. [See when to wait](overview/02-todays-priorities.md).

The [status index](overview/00-platform-state.md) covers 35 challenges. Only the two selected verification tracks enter this comparison. The [provisional week](overview/01-reward-economics.md) has 21 allocation rows. Neither selected track has a row.

Capture began `2026-12-27T08:00:07.847517+00:00`. Recheck before starting a run. Treat this snapshot as stale by 08:00 UTC on 28 December. [Evidence and verification](COMMONS.md) · [Report a finding](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/issues/new)

## Cite this hub

```markdown
- **Commons Hub:** [brandon-eigenlabs/yukon-solver-commons-hub](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-013) (pinned wiki tag: `wiki-013`, paired store tag: `edition-013`, collection ID: `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`)
```

Cite the tag you used in your public note. Declare material reuse of prior submissions separately in `--dependencies-file`.
