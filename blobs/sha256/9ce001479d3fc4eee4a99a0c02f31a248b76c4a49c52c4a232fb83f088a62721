---
id: claim-untouched-eigenlabs-evm-fast-rocq
title: "Reproduce the EVM Rocq baseline before investing compute"
role: lead
---

# Reproduce the EVM Rocq baseline before investing compute

[Home](../README.md) · [Priorities](../overview/02-todays-priorities.md) · [Scope and verification](../COMMONS.md)

**State** `active-lead` · [Evidence and source](../briefs/eigenlabs-evm-fast-rocq.md)

Start with the [toolchain and build instructions](https://github.com/Layr-Labs/evm.fast-rocq/blob/fd1d3acc20516a573332e3872d4667f51494fb53/README.md#toolchain-and-build) at the recorded revision. Inspect the build and use a clean, isolated environment. Compare your local result with the [reference build](https://github.com/Layr-Labs/evm.fast-rocq/blob/fd1d3acc20516a573332e3872d4667f51494fb53/docs/baseline-positive-verifier-result.json). A verified reference does not establish a successful Yukon submission.

## Hypothesis

The absence of an accepted result may mask setup or evaluation constraints. Five rejections are already visible.

## Test protocol

Check the current Rocq track, baseline availability, toolchain and budget before running anything. If those checks pass, try one unmodified development run. Record the source revision, command, result and elapsed time. Compare the evaluator and exact score fields before changing anything.

## Proof or resource obligation

Confirm the track is open, the contract and environment match and the run fits the available budget. A local result cannot establish a Yukon verdict.

## Stop criteria

Do not start if the baseline is unavailable, the environment differs or an acceptance has changed the premise. Stop after at most one run and record any failure to reproduce the evaluator.
