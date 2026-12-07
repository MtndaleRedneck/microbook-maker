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
5. `f2bb04f` Never print past a column's hard bottom cutoff
   Why: on the server's font metrics a column's last line could land in the
   fold-gap band below the column (seen with scene-break dividers in the
   column). Overflowing cells are repaginated one line shorter until
   everything fits, and the text flow now clips at the content bottom as a
   backstop: cut short, never over, per the user's call.
6. Border setting (borderMm) baked into the PDF
   Why: he wants a ~3 mm white border on every sheet edge without touching
   the print dialog, and Page margins made his book grow a side. Border
   scales the finished page into the paper instead of shrinking cells, so
   the sheet count never changes and the file prints at 100% as-is.
9. (this commit) Add a "2 columns" Reading order for folded-sheet Rich mode
   Why: quadrants/rows split each side into a 4x4 grid with a horizontal fold
   break mid-sheet; the 2-column option gives each side two full-height
   columns (one vertical fold, no mid-sheet break) so the story flows
   straight down the left column and into the right one.
10. (this commit) Keep the normal arrow pointer over the print preview
   Why: the pdf.js text layer switches the mouse to a thin I-beam across the
   whole page, which is hard to see; the preview now keeps the default arrow.
