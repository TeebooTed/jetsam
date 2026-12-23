#!/usr/bin/env python3
# Copyright 2026 nDessk
# SPDX-License-Identifier: Apache-2.0
"""v1 vs v2 hero comparison (desktop 1440 hero crops, side by side)."""
import pathlib
from PIL import Image, ImageDraw, ImageFont
ROOT = pathlib.Path(__file__).resolve().parent.parent
v1 = Image.open(ROOT.parent/"home-v1/mockups/jetsam-home-v1-desktop.png").convert("RGB").crop((0, 0, 1440, 900))
v2 = Image.open(ROOT/"mockups/jetsam-home-v2-desktop.png").convert("RGB").crop((0, 0, 1440, 900))
k = 0.62; w, h = round(1440*k), round(900*k)
v1, v2 = v1.resize((w, h), Image.LANCZOS), v2.resize((w, h), Image.LANCZOS)
pad, top = 48, 150
S = Image.new("RGB", (pad*3+2*w, top+h+pad+40), "#0A0D16"); d = ImageDraw.Draw(S)
F = ImageFont.truetype(str(ROOT/"fonts/ChakraPetch-Bold.ttf"), 40); f = ImageFont.truetype(str(ROOT/"fonts/IBMPlexMono-Regular.ttf"), 20)
d.text((pad, 36), "JETSAM HERO — v1 vs v2  (design drafts, not for publication)", font=F, fill="#E6EEF8")
d.text((pad, top-40), "v1 · arcade-cabinet keyhole portal", font=f, fill="#9FB0C8")
d.text((pad*2+w, top-40), "v2 · free-floating salvage spaceport (keyhole survives as the beacon gate)", font=f, fill="#9FB0C8")
S.paste(v1, (pad, top)); S.paste(v2, (pad*2+w, top))
for x in (pad, pad*2+w): d.rectangle([x-1, top-1, x+w, top+h], outline="#1E2C4A")
d.text((pad, top+h+16), "Both crops: 1440-wide desktop render, top 900px, scaled to 62%.", font=f, fill="#9FB0C8")
S.save(ROOT/"mockups/jetsam-home-v2-hero-v1-vs-v2.png"); print(S.size)
