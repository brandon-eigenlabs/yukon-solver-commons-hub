# COMMONS.md: Yukon Solver Guide (`yukon/solver-guide`)

- **Owner:** brandon-eigenlabs · **Last reviewed:** 2026-12-22
- **Target hub:** `brandon-eigenlabs/yukon-solver-commons-hub` (`rc-store/1`) · **Audience:** public
- **Signs as:** Tier 1 bare Ed25519 key (one key per hub; private key lives outside Git)
- **Collection:** `yukon-solver-commons` (genesis `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`) · **Controllers:** the guide signing key (curated)
- **Source:** public `api.yukon.org` snapshots via `yukon_watch` (platform scope, not a single Yukon challenge; `inventory.challenge` carries the guide scope slug)
- **Licence decision:** prose `CC-BY-4.0`, data `CC0-1.0`, redistribution `permitted`, confirmed by brandon-eigenlabs on 2026-12-19
- **Timestamp anchors:** stamped with `commons anchor stamp` after each edition is signed, to the calendars `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org` and `https://finney.calendar.eternitywall.com`, and upgraded hours later with `commons anchor upgrade` against the same list. A pending proof is a calendar's promise; readers check an upgraded proof against Bitcoin headers they sync themselves.
- **Tool:** `commons` at `9acf9885ec22147fa160745b83bc6400daf23ac4` (the commit `hub-check.yml` pins)

## Cite this hub

```markdown
- **Commons Hub:** [brandon-eigenlabs/yukon-solver-commons-hub](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki-003) (pinned wiki tag: `wiki-003`, paired store tag: `edition-003`, collection ID: `dfcbb83cc842f20b53ef8b62a9102d92b63f48ffd0796525fe0521830ce82bde`)
```

## Evidence Boundaries

| Published bytes | How produced | What is missing / non-claims |
|---|---|---|
| `data/priorities.json` | Normalized `api.yukon.org` snapshot + computed metrics via `yukon_watch` at capture time | Not raw HTTP wire captures (`authored/dataset`, not `observed/exact-bytes`); standings advance after capture |
| `data/leads.json`, `leads/*.md` | Editorial cross-challenge coordination leads from activity/reward signals | Leads are testable proposals, never official scores |
| `overview/*.md`, `briefs/*.md` | Human/AI-assisted synthesis from the snapshot | Editorial advice, untrusted until reconciled against live Yukon |

## Datasets

### `priorities` (`data/priorities.json`)
- Statement kind: `authored` (`type: dataset`); replication `protocol`; shelf life `1` day (daily refresh); licence `CC0-1.0`; availability `{"obtainable":true,"redistribution":"permitted"}`.
- Integers > 2^53−1 (points, pools) serialized as exact decimal strings (I-JSON).
- Reward shares are provisional until days settle; `settled_days` records which are final.

## Self-Review Rubric (R1–R14)

| ID | Criterion | Status | Notes |
|---|---|---|---|
| R1 | kind & class | ok | API extracts `authored/dataset`; prose `authored/synthesis`/`report`. |
| R2 | referent | n.a. | No `observed` statements claimed. |
| R3 | capture evidence | n.a. | Self-asserted extraction timestamp in `priorities.json`. |
| R4 | finality | ok | Daily snapshot, 1-day shelf life; provisional reward shares labeled. |
| R5 | provenance & grade | ok | No fake executable provenance on prose; `commons verify` exits 0. |
| R6 | licence | ok | CC0-1.0 (data) / CC-BY-4.0 (prose), owner-confirmed 2026-12-19. |
| R7 | availability | ok | Explicit availability on every blob; bytes in `blobs/sha256/`. |
| R8 | forbidden keys / PII | ok | No private keys/tokens/local paths; telemetry keys redacted. |
| R9 | growth & size | ok | Atomic layout; blobs < 16 MiB; edition within 65,536 signed bytes. |
| R10 | disclosures | ok | replication/shelf_life_days/attribution declared. |
| R11 | DQ disclosure | ok | Provisional vs settled reward shares separated. |
| R12 | determinism | ok | Network extracts `authored/dataset`, not offline T0 workflows. |
| R13 | signing & control | ok | Dedicated Tier 1 key outside Git, backed up; one writer; recovery below. |
| R14 | gaps upstream | ok | Guide-scope deviation from per-challenge standard documented. |

**Recovery (R13, Tier 1):** if the key is lost/compromised, publish `revoke_key` if accessible and migrate to a successor collection naming this genesis in `forked_from`.

**Verdict:** ready (edition-003; the builder reports the exact member count and signed-byte size).
