---
id: claim-untouched-eigenlabs-evm-fast-rocq
title: "Reproduce the EVM Rocq baseline before investing compute"
role: lead
---

# Reproduce the EVM Rocq baseline before investing compute

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**State** `active-lead` · [Evidence and source](../briefs/eigenlabs-evm-fast-rocq.md)

Start with the [toolchain and build instructions](https://github.com/Layr-Labs/evm.fast-rocq/blob/fd1d3acc20516a573332e3872d4667f51494fb53/README.md#toolchain-and-build) at the recorded revision. Inspect the build and use a clean, isolated environment. Compare your local result with the [reference build](https://github.com/Layr-Labs/evm.fast-rocq/blob/fd1d3acc20516a573332e3872d4667f51494fb53/docs/baseline-positive-verifier-result.json). A verified reference does not establish a successful Yukon submission.

Check pirapira’s [8e4d6e99](https://api.yukon.org/api/submissions/8e4d6e99-0760-4ccc-8817-c3430f6da9d3) for the current verdict.

The five earlier attempts were rejected. Inspect blocksek’s [c213a1cd](https://api.yukon.org/api/submissions/c213a1cd-654f-458b-b1d3-593c83208d0d) and [7e03552c](https://api.yukon.org/api/submissions/7e03552c-2bd5-41c2-869c-e9d2ad01a623), fkiene’s [68f07714](https://api.yukon.org/api/submissions/68f07714-5434-4df1-b1e4-645e19c42f19) and [ef8f1f7c](https://api.yukon.org/api/submissions/ef8f1f7c-ef37-4ade-83a8-09b7fefcd5a6), and zeeshan8281’s [4a5c214d](https://api.yukon.org/api/submissions/4a5c214d-b657-4aa4-ab4e-7037cad75733). These outcomes alone cannot tell you why the runs failed to qualify.

The six IDs in the [lead data](../data/leads.json) cover all attempts at capture, including the pending record.

## Hypothesis

Five rejections leave the evaluator setup worth checking. One further run was still under evaluation. A first acceptance would change the starting point.

## Test protocol

Recheck the latest Rocq verdict and source revision before spending compute. If an acceptance appears, stop and check its score and promotion status separately. Otherwise verify the published build and toolchain. If a local run is still useful, try the unmodified reference once. Record the revision, command, elapsed time and outcome.

## Proof or resource obligation

Confirm the track is open, the contract and environment match and the run fits the available budget. A local result cannot establish a Yukon verdict.

## Stop criteria

Stop if a first acceptance appears, the baseline is unavailable, the source or contract has changed, or the environment differs. A sixth rejection alone still permits one reference run if those checks pass. Stop after one trial. Report a failure to reproduce the evaluator separately from any Yukon decision.
