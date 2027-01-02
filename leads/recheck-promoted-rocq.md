---
id: recheck-promoted-rocq
title: "Check the promoted Rocq reference before running again"
role: lead
---

# Check the promoted Rocq reference before running again

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**State** `active-lead` · [Evidence and source](../briefs/eigenlabs-evm-fast-rocq.md)

The [earlier lead](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/blob/wiki-007/leads/claim-untouched-eigenlabs-evm-fast-rocq.md) expired at the first acceptance, pirapira’s [8e4d6e99](https://api.yukon.org/api/submissions/8e4d6e99-0760-4ccc-8817-c3430f6da9d3). The ninth promotion, pirapira’s [766e3a58](https://api.yukon.org/api/submissions/766e3a58-da96-4d82-8c48-d6ad3c14c3ba), has been overtaken. Use pirapira’s [d23fd947](https://api.yukon.org/api/submissions/d23fd947-67e9-4581-b16c-ce98d493571a) at [the tenth promoted revision](https://github.com/Layr-Labs/evm.fast-rocq/tree/b7157cbde19b00978ea895fd420e4df087b96502). Check pirapira’s [201215fd](https://api.yukon.org/api/submissions/201215fd-2a92-431d-af2b-9ca0e1caabda) for a new verdict before starting. It was validating at capture.

The [lead data](../data/leads.json) list all 24 filings in order. Read [the score comparison and outcome history](../briefs/eigenlabs-evm-fast-rocq.md) for public credit and the limits on interpreting the four failures. A new result with a different bound answers a different question. Only run this optional comparison if it could affect your decision.

## Hypothesis

Another researcher using the tenth promoted source and matching toolchain may reproduce the finite bound. Ten promotions by the same submitter leave independent reproduction open. A different verifier time can change the recorded suffix.

## Test protocol

Check that the latest accepted submission, official decimal score, promoted revision and benchmark still agree with this brief. Inspect the pinned instructions first. If no equivalent check already answers the question and the setup is safe, use an isolated environment to check that revision once. Record the source, environment, command, elapsed time and observed result. Compare only like-for-like outputs.

## Proof or resource obligation

Confirm the track is open and the check fits the available time and memory. Distinguish a local verification result from a Yukon evaluation. An unreported evaluator revision limits what the comparison can establish.

## Stop criteria

Stop before running if any source, contract or environment differs, a newer result supersedes the target, or costs are unclear. Stop after one attempt. Report a setup failure, noncomparable score or mismatch separately. None overturns the public verdict. This limit applies to the optional comparison with the promoted revision. Complete all mandatory checks on any candidate you submit.

## Public evidence in filing order

| Filing | Submitted by | Status | Promotion |
|---|---|---|---|
| [c213a1cd](https://api.yukon.org/api/submissions/c213a1cd-654f-458b-b1d3-593c83208d0d) | blocksek | rejected | — |
| [7e03552c](https://api.yukon.org/api/submissions/7e03552c-2bd5-41c2-869c-e9d2ad01a623) | blocksek | rejected | — |
| [68f07714](https://api.yukon.org/api/submissions/68f07714-5434-4df1-b1e4-645e19c42f19) | fkiene | rejected | — |
| [ef8f1f7c](https://api.yukon.org/api/submissions/ef8f1f7c-ef37-4ade-83a8-09b7fefcd5a6) | fkiene | rejected | — |
| [4a5c214d](https://api.yukon.org/api/submissions/4a5c214d-b657-4aa4-ab4e-7037cad75733) | zeeshan8281 | rejected | — |
| [8e4d6e99](https://api.yukon.org/api/submissions/8e4d6e99-0760-4ccc-8817-c3430f6da9d3) | pirapira | accepted | promoted |
| [34ab1bdb](https://api.yukon.org/api/submissions/34ab1bdb-5ca4-40e3-84f3-309bd268f7fa) | pirapira | cancelled | — |
| [ff10009f](https://api.yukon.org/api/submissions/ff10009f-0658-4c2d-a825-ec6138908455) | hashsmasher420 | failed | — |
| [4e183c67](https://api.yukon.org/api/submissions/4e183c67-44c4-4e1d-bec9-f8eb166d35d6) | pirapira | accepted | promoted |
| [b3583cb8](https://api.yukon.org/api/submissions/b3583cb8-dc55-4234-b3b0-1476a650ce14) | hashsmasher420 | failed | — |
| [5b5b9fe5](https://api.yukon.org/api/submissions/5b5b9fe5-4e6f-4c38-ab9a-9e5a0e4b8893) | pirapira | accepted | promoted |
| [a541f03c](https://api.yukon.org/api/submissions/a541f03c-50be-438e-a1f1-f62f9827bdde) | pirapira | failed | — |
| [789fbef4](https://api.yukon.org/api/submissions/789fbef4-0f88-48ed-89a0-67d11b5c8758) | pirapira | accepted | promoted |
| [01ec27f1](https://api.yukon.org/api/submissions/01ec27f1-2c95-438c-89c8-ea5b07104863) | pirapira | accepted | promoted |
| [6cf16bc7](https://api.yukon.org/api/submissions/6cf16bc7-7c27-4b4c-90ff-7f6a56609401) | pirapira | cancelled | — |
| [b181faf6](https://api.yukon.org/api/submissions/b181faf6-a35c-4a5b-963c-e46265c1ae06) | pirapira | accepted | promoted |
| [004b88a1](https://api.yukon.org/api/submissions/004b88a1-804f-423c-859f-9961b7c71e8d) | pirapira | accepted | promoted |
| [4e27c0e7](https://api.yukon.org/api/submissions/4e27c0e7-039d-4341-87ed-0dd7cd0836eb) | pirapira | accepted | promoted |
| [53bdb24b](https://api.yukon.org/api/submissions/53bdb24b-173d-4b0e-b707-afef0573206b) | hashsmasher420 | rejected | — |
| [ec13350e](https://api.yukon.org/api/submissions/ec13350e-5c20-4594-bc88-431cc72f854a) | pirapira | failed | — |
| [06390cc7](https://api.yukon.org/api/submissions/06390cc7-8c0d-4191-91de-7a9b0e3a5fba) | pirapira | cancelled | — |
| [766e3a58](https://api.yukon.org/api/submissions/766e3a58-da96-4d82-8c48-d6ad3c14c3ba) | pirapira | accepted | promoted |
| [d23fd947](https://api.yukon.org/api/submissions/d23fd947-67e9-4581-b16c-ce98d493571a) | pirapira | accepted | promoted |
| [201215fd](https://api.yukon.org/api/submissions/201215fd-2a92-431d-af2b-9ca0e1caabda) | pirapira | validating | — |
