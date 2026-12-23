# Bundled fonts (local, no network)

| File | Family | License |
|---|---|---|
| ChakraPetch-Medium/SemiBold/Bold.ttf | Chakra Petch (Cadson Demak) | SIL Open Font License 1.1 |
| Inter-Variable.ttf | Inter (Rasmus Andersson) | SIL Open Font License 1.1 |
| IBMPlexMono-Regular/Medium.ttf | IBM Plex Mono | SIL Open Font License 1.1 |
| SpecialElite-Regular.ttf | Special Elite (Astigmatic) | Apache License 2.0 |

Copied from the box's local Google Fonts set (/usr/share/fonts/truetype/sand-box/google/).
Each family's license text is next to it: `OFL-*.txt`, and `LICENSE-SpecialElite.txt`. Keep them with the fonts.

The site serves the `.woff2` files next to these. Each is the same font, subset to the characters the page uses, so the outlines match and the download is small. `css/styles.css` points at the woff2 files.
