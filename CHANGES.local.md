# Local changes (branch instinct/fixes-2026-12)

Running list of changes on top of upstream 2.5.2, newest last.

1. `1292b5a` Draw detected scene breaks as a short centered light divider
   Why: rows of divider glyphs (stars, ornaments, dashes) and small ornament
   images a book reuses at break points printed as full-size paragraphs or big
   artwork; they now import as scene-break separators and print as a short,
   centered rule, distinct from the full-width chapter line.
2. `ef61880` Keep scene-break rules light gray at print
   Why: the print-ink layer forced every border to black with !important, so
   the scene-break divider printed thick and black; it is exempted and prints
   as a light gray hairline.
3. `b19cda1` Drop paragraph separators left dangling at a cell bottom
   Why: in continuous/markers paragraph styles, a separator whose paragraph
   moved entirely to the next cell stayed behind, spilled past the cell
   bottom, and failed layout verification (render errors on affected books).
4. `b85e1a9` Speed up sidebar rendering and document saves
   Why: the contents pane filtered the full block list once per section per
   render, and every metadata save round-tripped the whole multi-MB document;
   sidebar clicks and editing felt slow. Maps are built in one pass, metadata
   saves return 204 and merge locally, and saved JSON is compact.
