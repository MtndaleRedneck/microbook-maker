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
   the print dialog, and Page margins made the user's book grow a side. Border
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

## 2026-12-07 Uniform cell bottoms on a baseline grid + adjustable cell gap (611f756)

- All vertical block spacing (paragraph margins, heading line-heights/margins, heading rules, scene breaks, special passages) snaps to whole line slots, and each cell's usable height shrinks to an exact line multiple. Result: every cell in a row ends on the same line, so the red breaks and the gaps between stacked cells are uniform across the page. Leftover space moves to the non-fold side so the blue fold gap stays exact.
- New setting `cellGapMm` (min 1, max 6, default 1.06mm): drives the small red cell gaps in both directions; UI control "Cell gap size" added in Layout after "Fold gap size".
- Measured with the user's exact settings on their epub: before, 43/44 rows had ragged cell bottoms (spread up to 3.4mm on body rows); after, all 39 body rows are within 0.5mm. Exceptions: 3 rows where an unbreakable block (chapter heading or paragraph start) moves to the next column, leaving one cell short by 1.7-7.1mm. Page count unchanged: 12 pages = 6 sheets.
- Verified in all three reading orders: Quadrants 12 pages/189 cells; Across rows 13 pages/196 cells (rows mode carves the full fold gap at every row boundary, upstream behavior, so it costs one extra side at these settings); 2-column 13 pages/25 cells, column bottoms uniform within 0.6mm except chapter ends.

## 2026-12-07b Scene-break depth fix confirmed + cell gap default matches current look (default 1.59mm)

- The user's diagnosis confirmed by measurement on their prod render: in 17 of 34 mixed rows, a cell containing a scene break (stars converted to divider lines) ended deepest in its row, by 0.5-1mm, because the divider's fractional height shifted that cell's baseline grid. The baseline-grid fix (611f756) snaps the divider to exactly one line slot; after the fix only 2 of 35 mixed rows have a divider cell deepest, by 0.5mm (the rounding floor).
- Guarantee: no cell ever ends deeper than its line-slot capacity; the existing overflow re-fit pass moves content on instead. Measured minimum text-to-cell-edge clearance: 1.12mm. Short cells (chapter ends, held-back blocks) stay short by design - 6 of 44 rows have one cell ending 1.7-8.2mm early for that reason.
- cellGapMm default changed 1.06 -> 1.59mm so the red gaps match the current look: column breaks exactly as today (1.58mm), stacked-cell breaks slightly more generous than today (2.3mm text-to-text vs 1.78mm, same 6px box gap as columns). Both directions driven by the one setting. Pagination unchanged at the user's settings: 12 pages = 6 sheets, 190 cells, same as the current live render.

## 2026-12-07c Cell gap size: hard limit, total-gap semantics, 0.1mm steps

- The setting means the TOTAL visible gap across a red break, split evenly between the two cells; each cell keeps at least half the setting from the shared edge. The fitter never places content past the inset, so the limit holds for text, headings, dividers and images; anything that would land closer shifts to the next column.
- Default 1.59mm reproduces the current live spacing (column breaks unchanged at 1.58mm); steps are 0.1mm and any value 0.5-6 can be typed. At the default the user's book stays at 12 pages = 6 sheets, 190 cells.

## 2026-12-07d Cell gap split into horizontal and vertical settings + verified at the new defaults

- Two settings replace the single one: `cellGapHorizontalMm` (side-by-side cell breaks, default 1.75mm) and `cellGapVerticalMm` (stacked cell breaks, default 1.15mm). Same total-visible-gap semantics and hard-limit enforcement; 0.1mm steps, any value 0.5-6 can be typed.
- Measured on the user's epub with their exact settings at the new defaults: 12 pages = 6 sheets, 190 cells, same pagination as the live render and as the previous look (1.59/1.06). No content shifts; only the red gaps themselves change size.
- Hard limit verified by ink scan at four settings (today 1.59/1.06, default 1.75/1.15, both 0.5, both 3): zero content closer than half the setting to any cell edge in every variant; the 3mm variant grows the book to 13 pages as expected, all others stay at 12.

## 2026-12-07e Site theme selector: Instinct 1, Instinct 2, Tab

- Theme selector in the top bar switches the whole site between three looks; the choice is remembered per device and applied before first paint. Instinct 1 is the default.
- Instinct 1: dark gray with a sage accent, ombre on the primary button only. Instinct 2: Paper Teal, a light theme. Tab: darker graphite with sage, tighter radii and smaller controls (38px buttons on desktop, 44px on phones), thin rim light on cards.
- The full palette across all stylesheets (including the folding simulator) is remapped to semantic variables, so every panel, dialog and menu follows the active look. The paper preview stays white.

## 2026-12-08 Video feedback fixes

- Zoom buttons step between whole multiples of 25% (fit-to-width is rarely round, e.g. 149%, which made steps 124/149/174).
- Basic/Rich switch hidden (Rich only); a book already stuck in Basic still shows a Switch to Rich button.
- Number fields: native spinner column removed so the number and its unit read as one field.
- Click anywhere in a section on the preview: Contents opens at that section, scrolled into view and highlighted, so it can be unticked (hover shows which section).

## 2026-12-08b Chapter headings back to upstream spacing

- The baseline-grid change (611f756) also snapped chapter/part heading line heights, margins, the rule padding and the number label to whole body lines. At 6.5 px text that made every heading line box one or two full body lines tall, so the chapter number floated high and the rule sat low. Heading CSS is back to upstream (line-height 1.05, margin .15em, rule padding .12em, label line-height 1.25).
- Section click regions: one per run of a section in each cell, so a section that continues into other columns/pages is clickable in all of them.

## 2026-12-08 (after 1 PM video)
- Size boxes: number, up/down arrows and unit now sit in one bordered box (style.css).
- Primary buttons (Apply, Print) back to Dovi height; the taller ones added extra space under the sidebar (style.css).
- Zoom 125/150/175: no bottom scrollbar when the page is under 40px wider than the window (Preview.tsx).
- Clicking a selected section again deselects it. Press/release detection replaces click because pdf.js made every second click vanish (Preview.tsx, useWorkspace.ts).
- Rollback: tag/image pre-uifix2-20261208.

## 2026-12-08 evening
- Dark only: removed the light theme and the theme switcher, forced color-scheme dark (App.tsx, style.css, index.html). Spinner arrows muted. Rollback: tag/image pre-darkonly-20261208.
