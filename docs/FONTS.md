# Fonts

The print font picker keeps four choices chosen for legibility at tiny print sizes (6 px on folded sheets), plus the stock Arial option for familiarity. All five use free, open-license typefaces. A short in-app guide ("Why these fonts?" under the Font setting) explains each one.

| Font | Why it is in the picker | Words per sheet vs Arial | License | Source |
| --- | --- | --- | --- | --- |
| Atkinson Hyperlegible Next (default) | Letters and digits are deliberately distinct (I, l, 1, O, 0), open shapes | about the same | SIL OFL 1.1 | resources/fonts/atkinson-hyperlegible-next |
| Atkinson Hyperlegible Next Medium | Same design, heavier strokes for weak or light printers | about 3% fewer | SIL OFL 1.1 | resources/fonts/atkinson-hyperlegible-next |
| DejaVu Sans | Tall lowercase, wide spacing, sturdy strokes | about 13% fewer | Bitstream Vera / DejaVu license | fonts-dejavu-core |
| Charis SIL | Sturdy book serif made for small print on ordinary printers | about 3% fewer | SIL OFL 1.1 | fonts-sil-charis |
| Arial | Familiar compact sans-serif; rendered with metrically compatible Arimo | baseline | Apache 2.0 (Arimo) | fonts-croscore |

Atkinson Hyperlegible Next is by the Braille Institute (https://github.com/googlefonts/atkinson-hyperlegible-next, files from https://github.com/google/fonts/tree/main/ofl/atkinsonhyperlegiblenext). The repository holds static instances at weight 400 and 500 with matching bold (700) and italics, made from the upstream variable fonts with fontTools, so they embed in PDFs as normal TrueType fonts. The OFL text is next to the files.

Not in the picker (still installed, and books that already use them keep working; the picker shows one only while it is selected): Times New Roman (Tinos), Atkinson Hyperlegible (original, superseded by Next), Source Sans 3 (tight spacing, and its CFF outlines embed as Type 3 fonts that print unevenly at low resolution), Linux Libertine (thin strokes at low resolution), Courier New and DejaVu Serif and Mono.

How they were chosen: the same text was printed at 6 px and checked at 150, 300 and 1200 dpi, then three outside reviews (Instinct 2, Gemini, ChatGPT) were compared. All agreed on Atkinson Hyperlegible Next as the default and Charis SIL as the serif.
