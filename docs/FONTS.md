# Fonts

All fonts are free and open-license, installed from Debian packages in the Docker image (see Dockerfile). Arial (rendered with Arimo) stays the default.

Measured on one 160,000-character book at 6 px, Rich mode, 16 cells per sheet. Fewer cells means more words per sheet.

| Font | Cells | Words per sheet vs Arial | License | Package |
| --- | --- | --- | --- | --- |
| Arial (Arimo) | 60 | baseline | Apache 2.0 | fonts-croscore |
| Atkinson Hyperlegible | 60 | same | SIL OFL 1.1 | fonts-atkinson-hyperlegible |
| Source Sans 3 | 58 | about 3% more | SIL OFL 1.1 | fonts-adobe-sourcesans3 |
| Charis SIL | 62 | about 3% fewer | SIL OFL 1.1 | fonts-sil-charis |
| Linux Libertine O | 56 | about 7% more | SIL OFL 1.1 or GPL 2 with font exception | fonts-linuxlibertine |
| Times New Roman (Tinos) | 56 | about 7% more | Apache 2.0 | fonts-croscore |

Retired from the picker (still installed, and books that already use them keep working; the picker shows one only while it is selected): Courier New (Cousine, about 33% fewer words per sheet), DejaVu Sans (13% fewer), DejaVu Serif (14% fewer), DejaVu Sans Mono (35% fewer). License: Bitstream Vera / DejaVu license, Apache 2.0 for Cousine.

Low resolution check: at 150 dpi Charis SIL holds up best among the serifs. Linux Libertine and Times New Roman get thin. Atkinson Hyperlegible has the clearest letter shapes among the sans fonts.
