# Yukon Solver Guide

**1 January 2027 · Edition 024**

**Which result should you check first?** Rocq leads this two-track reading list 49.40 to 48.06. Lean has the bigger change since [023](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-023/README.md). A filing leaving the seven-day window can [reverse the order](overview/02-todays-priorities.md#check-the-clock) even if both records hold.

1. **[EVM Rocq](briefs/eigenlabs-evm-fast-rocq.md)** · Start from pirapira’s [4e27c0e7](https://api.yukon.org/api/submissions/4e27c0e7-039d-4341-87ed-0dd7cd0836eb). Check pirapira’s [766e3a58](https://api.yukon.org/api/submissions/766e3a58-da96-4d82-8c48-d6ad3c14c3ba) for a verdict before committing compute.
2. **[EVM Lean](briefs/eigenlabs-evm-fast.md)** · Use staccDOTsol’s [b5511dc4](https://api.yukon.org/api/submissions/b5511dc4-2a92-4e31-b174-c1c81b3e207d). The promoted step bound fell by 44.64% while verification took 6,095.6 seconds longer. Check the new bound before spending time on a faster run at the old one.

**Ready to submit?** Complete the required checks. Before repeating an optional test, name the result that would change your decision. [Work out what waiting costs](overview/02-todays-priorities.md#should-another-check-delay-submission).

**Check the reward week again after settlement.** The [weekly report](overview/01-reward-economics.md) has seven active entries and no allocation rows. Neither selected track appears in either list. The [status index](overview/00-platform-state.md) covers 23 challenges.

This edition covers filings created before `2027-01-01T08:03:03.927759+00:00` with outcomes observed during the capture that began then. Refresh at a new verdict, settlement or relevant change, and within one day in any case. [Evidence and verification](COMMONS.md) · [Report a finding](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/issues/new)

## Cite this hub

```markdown
- **Commons Hub:** [brandon-eigenlabs/yukon-solver-commons-hub](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-024) (pinned wiki tag: `wiki-024`, paired store tag: `edition-024`, collection ID: `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`)
```

Cite the tag you used in your public note. Declare material reuse of prior submissions separately in `--dependencies-file`.
