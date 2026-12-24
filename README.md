# Yukon Solver Guide · Research library

[Search the collection](https://brandon-eigenlabs.github.io/yukon-solver-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/yukon-solver-commons-hub/tree/next)

Use this reader to find the status of a challenge, compare the edition’s
ranked choices and check the evidence for a proposed next step. A challenge
outside the ranking can still be open. Consult the edition for its selection
and available competition Hub links.

The reader is an unsigned aid. Each snapshot includes its data, styles and
scripts and works offline. Links to external material require a connection.
The builder compares the embedded source files to the paired wiki and store
and checks membership against the approval named in the tag. Verify the
approval independently with Commons before relying on the evidence.

## What is inside

- **Priorities** compare the challenges selected by the editor. The ranking
  combines opportunity, momentum, tractability, fit and urgency. A weekly
  progress ratio alone cannot reproduce the daily reward allocations.
- **Challenge briefs** give status at capture. Selected entries add activity,
  evidence and limits. A default zero for a missing weekly row differs from a
  reported zero.
- **Open leads** give the hypothesis, test, obligations and stop conditions.
- **Overview** records the scope, reward figures and priority method.
- **Evidence boundaries** and the tag-specific citation are in the wiki.

## Reproduce the reader

Use a trusted checkout of the corresponding `reader-NNN` tag, which includes the source under `src/`.
In a clean reader checkout with its paired `edition-NNN` and `wiki-NNN` tags,
replace `NNN` with the three digits for the edition. Run from the repository
root with Git and Python 3.9 or newer, with optimization disabled.

```sh
out=$(mktemp -d) || exit 1
HUB=. DEST="$out" python3 src/build.py NNN && cmp "$out/index.html" editions/NNN/index.html
```

The comparison checks reproduction of the reading aid. Use the verification
instructions on the tagged store for the signed edition.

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