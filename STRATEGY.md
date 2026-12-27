# Strategy — One-Line Recipe for the Perfect Grilled Cheese Sandwich

Competition: `u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b`

## Gate

- `main.ts` deterministically writes `/output/entry.txt` (or
  `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set).
- The entry is exactly one sentence, at most 200 characters, with no title,
  no list, and no internal newline.
- Before writing, `main.ts` validates the length, the absence of newlines,
  and that there is exactly one sentence-ending period.

## Criteria covered

- **Bread:** two sourdough slices.
- **Cheese/blend:** grated Gruyere and sharp cheddar — nutty melt plus bite;
  grating helps it melt evenly in the short cook.
- **Fat on the crust:** mayonnaise spread on the outside, which browns
  evenly and crisps without needing softened butter.
- **Low-and-slow heat + timing:** cook on low, three minutes a side, under
  a lid so the centre melts before the crust over-browns.
- **One memorable trick:** let the escaping cheese crisp into a lacy skirt
  around the sandwich.
- **Cookable as written:** every step is an action a cook can follow in
  order, with no missing pan, heat, or timing instruction.

## Final line (194 characters)

> Spread mayonnaise on the outside of two sourdough slices, pile in grated Gruyere and sharp cheddar, cook on low three minutes a side under a lid, and let escaping cheese crisp into a lacy skirt.

## Why this line

It reads as a real recipe, not a slogan: fat placement, bread, a two-cheese
blend, heat, timing, and the lid are all specified, and the lacy cheese
skirt gives judges one vivid, repeatable detail to remember. The candidate
line was verified at 199 characters and tightened to 194 ("cook on low"
instead of "cook low", redundant words dropped) so the heat instruction is
unambiguous while staying safely under the 200-character gate.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

With no `MAKEFUN_OUTPUT_DIR` set, the program writes to `/output/entry.txt`,
as the grader expects. Output is deterministic: the same line on every run.

Validated locally before submission.
