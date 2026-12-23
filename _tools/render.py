#!/usr/bin/env python3
# Copyright 2026 nDessk
# SPDX-License-Identifier: Apache-2.0
"""Render Jetsam home v2 mockups + QA. Usage: python3 _tools/render.py"""
import json, pathlib, re, sys
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "mockups"; OUT.mkdir(exist_ok=True)
URL = (ROOT / "index.html").as_uri()
QA_JS = r"""() => {
  const vw = document.documentElement.clientWidth, bad = [];
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el); if (cs.display==='none'||cs.visibility==='hidden') continue;
    if (el.closest('.hero__grid,.hero__glow,.skip,.sr')) continue;
    if (vw < 900 && el.closest('.hero__port')) continue; // intentional crop: clipped by .hero__art overflow:hidden (checked below)
    if (el.closest('svg') && el.tagName.toLowerCase()!=='svg') continue; // inner svg shapes; the svg box itself is checked
    const r = el.getBoundingClientRect(); if (!r.width && !r.height) continue;
    if (r.right > vw + 0.5 || r.left < -0.5) bad.push({tag: el.tagName, cls: el.className && el.className.baseVal===undefined ? el.className : '', left: Math.round(r.left), right: Math.round(r.right)});
    // text clipped inside its own box
    if (el.children.length===0 && el.textContent.trim() && el.scrollWidth > el.clientWidth + 1 && cs.overflow!=='visible' && !el.classList.contains('sr')) bad.push({tag: el.tagName, cls: el.className, clip: true});
  }
  const art=document.querySelector('.hero__art').getBoundingClientRect();
  if (art.left < -0.5 || art.right > vw+0.5) bad.push({tag:'hero__art', left:art.left, right:art.right});
  return {vw, scrollW: document.documentElement.scrollWidth, bodyScrollW: document.body.scrollWidth, h: document.documentElement.scrollHeight, bad: bad.slice(0,40), fonts: [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight)};
}"""
def lum(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.03928 else ((x+0.055)/1.055)**2.4 for x in c]; return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
def cr(a,b):
    A,B=sorted([lum(a),lum(b)],reverse=True); return (A+.05)/(B+.05)
pairs={"text on void":("#E6EEF8","#05070D"),"muted on void":("#9FB0C8","#05070D"),"muted on panel":("#9FB0C8","#0D152B"),
 "muted on midnight":("#9FB0C8","#0A1022"),"cyan on panel":("#7DF9FF","#0D152B"),"amber on void":("#FFB347","#05070D"),
 "btn text on amber":("#140A00","#FFB347"),"cyan on void":("#7DF9FF","#05070D"),"muted on slot":("#9FB0C8","#0B1020"),"stamp on slot":("#FF6B4A","#0B1020"),"pink key on panel":("#FF5FA2","#0D152B"),"pink key on void":("#FF5FA2","#05070D"),"red label on slot":("#FF6B4A","#080C18"),"muted on hero":("#9FB0C8","#050A18")}
report={"contrast":{k:round(cr(*v),2) for k,v in pairs.items()}}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
    for name, w, dpr in (("desktop",1440,1),("mobile",390,1)):
        ctx = b.new_context(viewport={"width":w,"height":900}, device_scale_factor=dpr, reduced_motion="reduce")
        pg = ctx.new_page(); pg.goto(URL); pg.wait_for_load_state("networkidle"); pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(400)
        report[name] = pg.evaluate(QA_JS)
        pg.screenshot(path=str(OUT/f"jetsam-home-v2-{name}.png"), full_page=True)
        ctx.close()
    b.close()
# contact sheet: desktop scaled to 1200 wide; mobile at the same scale, split into two columns
d = Image.open(OUT/"jetsam-home-v2-desktop.png").convert("RGB"); m = Image.open(OUT/"jetsam-home-v2-mobile.png").convert("RGB")
k = 1200/d.width; dW, dh = 1200, round(d.height*k)
d2 = d.resize((dW, dh), Image.LANCZOS)
mW = round(m.width*k); mH = round(m.height*k); m2 = m.resize((mW, mH), Image.LANCZOS)
half = (mH+1)//2
# split at a quiet row near the middle (least detail) so no element is cut mid-glyph
import statistics
g = m2.convert("L"); best, cut = None, half
for y in range(half-120, half+120):
    row = [g.getpixel((x, y)) for x in range(0, mW, 3)]; v = statistics.pvariance(row)
    if best is None or v < best: best, cut = v, y
colA = m2.crop((0, 0, mW, cut)); colB = m2.crop((0, cut, mW, mH))
pad, top, gap = 60, 150, 24
W = pad + dW + pad + mW + gap + mW + pad; H = top + max(dh, colA.height, colB.height) + pad
sheet = Image.new("RGB", (W, H), "#0A0D16"); dr = ImageDraw.Draw(sheet)
fdir = ROOT/"fonts"; F = ImageFont.truetype(str(fdir/"ChakraPetch-Bold.ttf"), 44); f2 = ImageFont.truetype(str(fdir/"IBMPlexMono-Regular.ttf"), 20)
dr.text((pad, 40), "JETSAM — HOME v2  (design draft, not for publication)", font=F, fill="#E6EEF8")
dr.text((pad, top-36), f"Desktop · 1440 wide, full page ({d.height}px), shown at {k:.0%}", font=f2, fill="#9FB0C8")
mx = pad*2 + dW
dr.text((mx, top-36), f"Mobile · 390 wide ({m.height}px), same scale, in 2 columns", font=f2, fill="#9FB0C8")
sheet.paste(d2, (pad, top)); sheet.paste(colA, (mx, top)); sheet.paste(colB, (mx+mW+gap, top))
for x, w, h in ((pad, dW, dh), (mx, mW, colA.height), (mx+mW+gap, mW, colB.height)):
    dr.rectangle([x-1, top-1, x+w, top+h], outline="#1E2C4A")
sheet.save(OUT/"jetsam-home-v2-contact-sheet.png")
# banned-term grep in shipped UI files
banned = re.compile(r"\b(tron|oasis|ready player|marvel|cloak|dagger|disney|spielberg)\b", re.I)
hits = []
for f in [ROOT/"index.html", ROOT/"css/styles.css", *sorted((ROOT/"assets").glob("*.svg"))]:
    for i, line in enumerate(f.read_text().splitlines(), 1):
        if banned.search(line): hits.append(f"{f.name}:{i}")
report["banned_hits"] = hits
ext = re.findall(r'(?:src|href)="(https?:)?//', (ROOT/"index.html").read_text()) + re.findall(r'url\((https?:)?//', (ROOT/"css/styles.css").read_text())
report["external_refs"] = len(ext)
(OUT/"qa-report.json").write_text(json.dumps(report, indent=2))
print(json.dumps(report, indent=1))
