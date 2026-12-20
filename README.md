# Yukon Solver Guide · Research library

[Search the collection](https://brandon-eigenlabs.github.io/yukon-solver-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/next)

This standalone static library is the cross-challenge coordination index for
Yukon.org: a daily platform-wide prioritization of the open challenges, a brief
for each, the reward economics, open coordination leads, and the evidence
boundaries. It is a thin index above the per-challenge hubs — it says which
challenge to open, then links to that challenge's own hub for depth.

Every record and table embedded in the HTML is cryptographically tied offline to
the paired `edition-NNN` and `wiki-NNN` Git tags in this repository:
`src/build.py` re-hashes each file against both the reading tree and the store
blobs, and checks the member list against the signed approval statement named in
the tag. Each file (`editions/NNN/index.html` and root `index.html`) inlines its
verified JSON snapshot, CSS and JavaScript under a strict Content Security Policy
(`default-src 'none'; connect-src 'none'`), so it works 100% offline when saved
locally.

**Nothing here is signed content.** This site is a generated reading aid; the
signed edition in the store is the evidence. Rankings are provisional and change
daily — check [Yukon](https://yukon.org) for current results.

## What is inside

- **Today's priorities** — the ranked challenges with their opportunity,
  momentum, tractability, fit and urgency factors, activity metrics, reward
  economics (points proportional to E/D), capability fit and rationale.
- **Challenge briefs** — one coordination summary per challenge: status,
  activity, reward, capability and where to read the deep contract.
- **Open leads** — crowding and untouched-track signals rendered as pages (not
  raw JSON): hypothesis, test protocol, obligation and stop criteria.
- **Overview** — platform state, reward economics and the prioritization method.
- **Evidence boundaries** — `COMMONS.md`: what is signed, what is captured, and
  what is not claimed.

## Reproduce any edition offline

With Git and Python 3.9+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
HUB=. DEST=/tmp/solver-guide-library python3 src/build.py NNN
open /tmp/solver-guide-library/index.html
```

The build makes no network requests and refuses any byte that does not match the
signed inventory.

## Edition history

`editions/NNN/index.html` keeps recent snapshots; the root `index.html` is the
newest edition. Older snapshots remain reproducible from their paired tags even
when pruned from this branch. The signed store (`next`) and the byte-identical
reading mirror (`wiki`) carry the full history. Each gh-pages edition commit is
tagged `reader-NNN`.

## Licensing

Original prose and the library code: CC-BY-4.0. Structured data snapshots:
CC0-1.0. Cited papers, Yukon submissions and benchmark code remain under their
respective authors' terms. See `COMMONS.md` in the wiki for evidence boundaries.