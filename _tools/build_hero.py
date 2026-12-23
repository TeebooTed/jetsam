#!/usr/bin/env python3
# Copyright 2026 nDessk
# SPDX-License-Identifier: Apache-2.0
"""Generate the v2 hero spaceport SVG (assets/hero-spaceport.svg) and inline it into index.html
between <!--HERO-SVG--> markers. All art is original and procedurally placed with a fixed seed."""
import math, random, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
R = random.Random(27)
W, H = 1000, 780
AMB, PNK, CYN, BLU, RED = "#FFB347", "#FF5FA2", "#7DF9FF", "#3FA9FF", "#FF6B4A"

def bez(p0, p1, p2, p3, t):
    x = (1-t)**3*p0[0] + 3*(1-t)**2*t*p1[0] + 3*(1-t)*t*t*p2[0] + t**3*p3[0]
    y = (1-t)**3*p0[1] + 3*(1-t)**2*t*p1[1] + 3*(1-t)*t*t*p2[1] + t**3*p3[1]
    return x, y
def bez_d(p0, p1, p2, p3, t):
    dx = 3*(1-t)**2*(p1[0]-p0[0]) + 6*(1-t)*t*(p2[0]-p1[0]) + 3*t*t*(p3[0]-p2[0])
    dy = 3*(1-t)**2*(p1[1]-p0[1]) + 6*(1-t)*t*(p2[1]-p1[1]) + 3*t*t*(p3[1]-p2[1])
    return math.degrees(math.atan2(dy, dx))
P = lambda pts: " ".join(f"{x:.0f},{y:.0f}" for x, y in pts)

o = []
a = o.append
a(f'<svg class="sp" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-labelledby="sp-t sp-d">')
a('<title id="sp-t">The Jetsam port</title>')
a('<desc id="sp-d">An original illustration of a free-floating spaceport built from salvaged debris: hull plates, cargo containers, girders and old satellite dishes cabled together into an island adrift above a neon grid. Three lit landing pads, keyed amber, pink and cyan, receive light-trail ships. A fourth bay is dark and sealed. A beacon tower at the centre holds a keyhole gate with a glowing data pod.</desc>')
a('''<defs>
<style>
.sp text{font-family:"IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace;letter-spacing:.14em}
.sp .num{font-family:"Chakra Petch","IBM Plex Mono",monospace;font-weight:700;letter-spacing:.02em}
</style>
<linearGradient id="sp-deck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16213D"/><stop offset="1" stop-color="#0C1428"/></linearGradient>
<linearGradient id="sp-rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26355A"/><stop offset="1" stop-color="#121B33"/></linearGradient>
<linearGradient id="sp-under" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18223D"/><stop offset=".55" stop-color="#0B1122"/><stop offset="1" stop-color="#05070D"/></linearGradient>
<linearGradient id="sp-tower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0D1428"/><stop offset=".5" stop-color="#22305A"/><stop offset="1" stop-color="#0D1428"/></linearGradient>
<radialGradient id="sp-halo" cx="500" cy="360" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2B6BFF" stop-opacity=".28"/><stop offset=".6" stop-color="#2B6BFF" stop-opacity=".06"/><stop offset="1" stop-color="#2B6BFF" stop-opacity="0"/></radialGradient>
<radialGradient id="sp-under-glow" cx="510" cy="745" r="230" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7DF9FF" stop-opacity=".35"/><stop offset="1" stop-color="#7DF9FF" stop-opacity="0"/></radialGradient>
<radialGradient id="sp-beam" cx="0" cy="0" r="1"><stop offset="0" stop-color="#7DF9FF" stop-opacity=".55"/><stop offset="1" stop-color="#7DF9FF" stop-opacity="0"/></radialGradient>
<linearGradient id="sp-beamv" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7DF9FF" stop-opacity=".35"/><stop offset="1" stop-color="#7DF9FF" stop-opacity="0"/></linearGradient>
<filter id="sp-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="sp-glow2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="sp-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<pattern id="sp-deckgrid" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="matrix(1 0 -.9 .32 0 0)"><path d="M26 0H0V26" fill="none" stroke="#3FA9FF" stroke-width="1.6" stroke-opacity=".38"/></pattern>
</defs>''')

# --- stars
a('<g class="sp-stars">')
for i in range(170):
    x, y = R.uniform(0, W), R.uniform(0, H*0.95)
    r = R.choice([.6, .7, .8, .9, 1.1, 1.4]) ; op = R.uniform(.25, .9)
    a(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="#CFE6FF" opacity="{op:.2f}"/>')
for x, y in [(110, 90), (880, 140), (640, 60), (60, 470), (940, 520), (300, 40)]:
    a(f'<g opacity=".85" transform="translate({x} {y})"><path d="M-7 0H7M0 -7V7" stroke="#CFE6FF" stroke-width="1"/><circle r="1.6" fill="#fff"/></g>')
a('</g>')
a(f'<circle cx="500" cy="360" r="420" fill="url(#sp-halo)"/>')
a('<ellipse cx="510" cy="748" rx="250" ry="26" fill="url(#sp-under-glow)"/>')

# --- debris ring (split into back / front halves)
CX, CY, RX, RY, ROT = 505, 420, 470, 86, -7
def ring_pt(t):
    x, y = RX*math.cos(t), RY*math.sin(t); c, s = math.cos(math.radians(ROT)), math.sin(math.radians(ROT))
    return CX + x*c - y*s, CY + x*s + y*c
def ring_half(front):
    pts = [ring_pt(math.radians(d)) for d in (range(0, 181, 3) if front else range(180, 361, 3))]
    return "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts)
debris = []
for i in range(70):
    t = R.uniform(0, 2*math.pi); x, y = ring_pt(t); jx, jy = R.uniform(-14, 14), R.uniform(-8, 8)
    debris.append((math.sin(t) > 0, x+jx, y+jy, R.uniform(2, 6.5), R.uniform(0, 180), R.random()))
def draw_debris(front):
    a(f'<g class="sp-ring {"sp-ring--front" if front else "sp-ring--back"}">')
    a(f'<path d="{ring_half(front)}" fill="none" stroke="{BLU}" stroke-width="1" stroke-opacity="{.45 if front else .25}" stroke-dasharray="2 7"/>')
    for f, x, y, s, rot, k in debris:
        if f != front: continue
        fill = "#2A3A5E" if k < .7 else ("#3FA9FF" if k < .88 else AMB)
        op = .95 if front else .55
        if k < .45: shape = f'<rect x="{-s:.1f}" y="{-s*.6:.1f}" width="{2*s:.1f}" height="{1.2*s:.1f}"/>'
        else: shape = f'<path d="M{-s:.1f} {s*.6:.1f}L{s*.2:.1f} {-s:.1f}L{s:.1f} {s*.8:.1f}Z"/>'
        a(f'<g transform="translate({x:.1f} {y:.1f}) rotate({rot:.0f})" fill="{fill}" opacity="{op}">{shape}</g>')
    a('</g>')
draw_debris(False)

# --- trails (drawn before port where they pass behind, after where in front)
trails = {
 "01": dict(c=AMB, p=[(-30, 150), (150, 150), (260, 250), (318, 372)], front=False),
 "03": dict(c=CYN, p=[(1030, 205), (880, 200), (770, 270), (712, 366)], front=False),
 "02": dict(c=PNK, p=[(60, 790), (300, 760), (500, 600), (548, 412)], front=True),
}
def draw_trail(k, t):
    p0, p1, p2, p3 = t["p"]; c = t["c"]
    gid = f"sp-tr{k}"
    a(f'<linearGradient id="{gid}" gradientUnits="userSpaceOnUse" x1="{p0[0]}" y1="{p0[1]}" x2="{p3[0]}" y2="{p3[1]}"><stop offset="0" stop-color="{c}" stop-opacity="0"/><stop offset=".7" stop-color="{c}" stop-opacity=".7"/><stop offset="1" stop-color="{c}"/></linearGradient>')
    d = f"M{p0[0]} {p0[1]}C{p1[0]} {p1[1]} {p2[0]} {p2[1]} {p3[0]} {p3[1]}"
    a(f'<g class="sp-trail sp-trail--{k}">')
    a(f'<path d="{d}" fill="none" stroke="url(#{gid})" stroke-width="12" stroke-linecap="round" opacity=".35" filter="url(#sp-blur)"/>')
    a(f'<path d="{d}" fill="none" stroke="url(#{gid})" stroke-width="3.4" stroke-linecap="round" filter="url(#sp-glow)"/>')
    a(f'<path class="sp-flow" d="{d}" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="3 26" opacity=".55"/>')
    # ship: an original split-wing dart, sits ~88% along the path
    x, y = bez(p0, p1, p2, p3, .86); ang = bez_d(p0, p1, p2, p3, .86)
    a(f'<g transform="translate({x:.1f} {y:.1f}) rotate({ang:.1f}) scale(1.9)" filter="url(#sp-glow)">'
      f'<path d="M12 0L-8 -7L-4 0L-8 7Z" fill="#05070D" stroke="{c}" stroke-width="1.8" stroke-linejoin="round"/>'
      f'<path d="M-4 0H-14" stroke="{c}" stroke-width="2.2" stroke-linecap="round"/><circle cx="4" cy="0" r="1.8" fill="#fff"/></g>')
    a('</g>')
for k in ("01", "03"): draw_trail(k, trails[k])


# --- tethered islets (the drift field): small salvaged chunks cabled to the main port
def islet(cx, cy, s, extra):
    t = [(cx-40*s, cy), (cx-26*s, cy-12*s), (cx+4*s, cy-16*s), (cx+34*s, cy-8*s), (cx+42*s, cy+4*s), (cx+20*s, cy+12*s), (cx-22*s, cy+12*s)]
    u = [(cx-40*s, cy), (cx-22*s, cy+12*s), (cx+20*s, cy+12*s), (cx+42*s, cy+4*s), (cx+30*s, cy+30*s), (cx+10*s, cy+40*s), (cx-4*s, cy+62*s), (cx-18*s, cy+38*s), (cx-34*s, cy+22*s)]
    a(f'<g class="sp-islet">')
    a(f'<polygon points="{P(u)}" fill="url(#sp-under)" stroke="#2B4A7A" stroke-width="1.2" stroke-linejoin="round"/>')
    a(f'<polygon points="{P(t)}" fill="url(#sp-deck)" stroke="#3E5A8C" stroke-width="1.2" stroke-linejoin="round"/>')
    a(f'<polyline points="{P(t[4:]+t[:1])}" fill="none" stroke="{AMB}" stroke-width="1.4" opacity=".8"/>')
    a(extra)
    a(f'<circle cx="{cx-4*s:.0f}" cy="{cy+62*s:.0f}" r="2.2" fill="{CYN}" filter="url(#sp-glow)"/>')
    a('</g>')
a('<path d="M190 392C160 430 140 470 118 512" fill="none" stroke="#5874A8" stroke-width="1.3" stroke-dasharray="1 0"/>')
a('<path d="M206 404C180 450 150 490 128 520" fill="none" stroke="#5874A8" stroke-width="1" opacity=".6"/>')
islet(100, 520, 1.0, '<g transform="translate(92 512)"><rect x="-14" y="-12" width="30" height="12" fill="#2B3656" stroke="#41557F"/><rect x="12" y="-12" width="4" height="12" fill="#FF5FA2"/></g>')
a('<path d="M830 380C862 360 880 334 904 318" fill="none" stroke="#5874A8" stroke-width="1.3"/>')
islet(918, 318, .8, '<g transform="translate(920 306)"><path d="M0 0V-14" stroke="#5874A8" stroke-width="2"/><path d="M-14 -16A14 7 0 0 0 14 -16Z" fill="#22305A" stroke="#6A8AC4" stroke-width="1.2" transform="rotate(-20 0 -16)"/></g>')

# --- the port (bobs as a group)
a('<g class="sp-port">')
top = [(178,372),(205,344),(262,328),(292,306),(352,296),(404,280),(466,288),(520,272),(588,284),(640,298),(700,300),(758,322),(800,342),(832,370),(814,396),(772,412),(702,426),(640,438),(560,446),(482,442),(402,438),(330,428),(262,416),(214,400),(190,386)]
front_edge = [p for p in top if p[0] >= 0][13:] + [top[0]]  # from (814,396) round to (178,372)
rim = front_edge + [(x, y+22) for x, y in reversed(front_edge)]
under = [(x, y+22) for x, y in front_edge] + [(176,410),(196,446),(226,466),(244,500),(282,522),(300,556),(340,574),(362,604),(404,628),(436,664),(472,684),(498,722),(520,700),(548,712),(572,676),(612,662),(640,624),(684,606),(700,566),(742,546),(764,506),(800,484),(796,452),(824,420),(836,392)]
# underside silhouette
a(f'<polygon points="{P(under)}" fill="url(#sp-under)" stroke="#2B4A7A" stroke-width="1.5" stroke-linejoin="round"/>')
# hull-plate seams on the underside
a('<g fill="none" stroke="#26365C" stroke-width="1.3">')
for d in ["M230 440L300 470L360 452L430 488L520 470L600 492L690 470L760 480","M270 500L340 520L420 512L470 548L560 540L640 556L720 530",
          "M330 560L400 580L460 610L540 600L610 618L660 596","M410 620L470 650L520 660L590 640","M300 470L300 520M430 488L440 540M600 492L590 545M690 470L700 520M470 548L480 600M560 540L560 600"]:
    a(f'<path d="{d}"/>')
a('</g>')
# rivets / lit portholes
for x, y, c in [(262,474,AMB),(372,520,CYN),(512,505,AMB),(640,512,CYN),(722,496,AMB),(450,585,CYN),(585,575,AMB),(520,640,CYN),(330,500,BLU),(680,560,BLU)]:
    a(f'<circle cx="{x}" cy="{y}" r="2.6" fill="{c}" filter="url(#sp-glow)"/>')
# cargo containers jutting out
def container(x, y, w, h, rot, c="#2B3656", stripe=AMB):
    s = [f'<g transform="translate({x} {y}) rotate({rot})">', f'<rect x="0" y="0" width="{w}" height="{h}" fill="{c}" stroke="#41557F" stroke-width="1.2"/>']
    for i in range(1, int(w//8)): s.append(f'<path d="M{i*8} 2V{h-2}" stroke="#1A2440" stroke-width="2"/>')
    s.append(f'<rect x="{w-5}" y="0" width="5" height="{h}" fill="{stripe}" opacity=".85"/></g>')
    a("".join(s))
container(770, 468, 74, 26, 14)
container(150, 470, 68, 24, -20, stripe=CYN)
container(600, 620, 58, 22, 24, c="#3A2E3A", stripe=PNK)
container(330, 588, 52, 20, -30, c="#24304C", stripe=BLU)
# girder truss sticking out
def truss(x1, y1, x2, y2, wdt=10, n=7, col="#4A6390"):
    ang = math.atan2(y2-y1, x2-x1); nx, ny = -math.sin(ang)*wdt/2, math.cos(ang)*wdt/2
    A = [(x1+nx, y1+ny), (x2+nx, y2+ny)]; B = [(x1-nx, y1-ny), (x2-nx, y2-ny)]
    s = f'<g stroke="{col}" stroke-width="1.6" fill="none"><path d="M{A[0][0]:.1f} {A[0][1]:.1f}L{A[1][0]:.1f} {A[1][1]:.1f}M{B[0][0]:.1f} {B[0][1]:.1f}L{B[1][0]:.1f} {B[1][1]:.1f}'
    for i in range(n):
        t0, t1 = i/n, (i+1)/n
        p = (A[0][0]+(A[1][0]-A[0][0])*t0, A[0][1]+(A[1][1]-A[0][1])*t0); q = (B[0][0]+(B[1][0]-B[0][0])*t1, B[0][1]+(B[1][1]-B[0][1])*t1)
        s += f'M{p[0]:.1f} {p[1]:.1f}L{q[0]:.1f} {q[1]:.1f}'
    a(s + '"/></g>')
truss(300, 548, 200, 610, n=8)
truss(700, 566, 812, 616, n=8)
truss(560, 690, 600, 752, wdt=8, n=5)
# upside-down salvaged dish under the port
a('<g transform="translate(424 650) rotate(-18)"><path d="M-30 0A30 12 0 0 0 30 0Z" fill="#1B2744" stroke="#4A6390" stroke-width="1.4"/><path d="M0 4V22" stroke="#4A6390" stroke-width="1.6"/><circle cy="24" r="2.6" fill="#7DF9FF" filter="url(#sp-glow)"/></g>')
# dangling cables with end lamps
for d, c in [("M470 684C468 712 480 732 476 760", AMB), ("M612 662C626 690 618 716 630 742", CYN), ("M362 604C350 632 362 652 352 678", BLU), ("M742 546C760 572 752 600 766 622", AMB)]:
    a(f'<path d="{d}" fill="none" stroke="#33466E" stroke-width="1.4"/>')
    ex, ey = [float(v) for v in d.split()[-2:]]
    a(f'<circle cx="{ex}" cy="{ey}" r="2.4" fill="{c}" filter="url(#sp-glow)"/>')
# keel thruster glow
a('<g class="sp-thrust"><ellipse cx="505" cy="728" rx="16" ry="5" fill="#7DF9FF" filter="url(#sp-glow2)" opacity=".9"/><path d="M505 732V770" stroke="url(#sp-beamv)" stroke-width="10" transform="rotate(180 505 751)" opacity=".7"/></g>')
# rim (edge face) with amber horizon line
a(f'<polygon points="{P(rim)}" fill="url(#sp-rim)" stroke="#33466E" stroke-width="1"/>')
a(f'<polyline points="{P(front_edge)}" fill="none" stroke="{AMB}" stroke-width="2.2" filter="url(#sp-glow)" opacity=".95"/>')
for i in range(0, len(front_edge)-1):
    x, y = (front_edge[i][0]+front_edge[i+1][0])/2, (front_edge[i][1]+front_edge[i+1][1])/2 + 12
    a(f'<rect x="{x-5:.0f}" y="{y:.0f}" width="10" height="3" fill="{CYN}" opacity=".7"/>')
# deck surface + grid
a(f'<polygon points="{P(top)}" fill="url(#sp-deck)" stroke="#3E5A8C" stroke-width="1.6" stroke-linejoin="round"/>')
a(f'<clipPath id="sp-deckclip"><polygon points="{P(top)}"/></clipPath>')
a('<rect x="150" y="260" width="720" height="200" fill="url(#sp-deckgrid)" clip-path="url(#sp-deckclip)"/>')
# patched plates on deck
a('<g fill="#1B2747" stroke="#2C3F68" stroke-width="1" clip-path="url(#sp-deckclip)"><path d="M226 360L300 352L318 380L240 392Z"/><path d="M610 300L680 304L690 326L618 324Z"/><path d="M420 410L500 404L506 430L426 434Z" fill="#162240"/><path d="M752 348L800 356L792 380L744 372Z"/></g>')

a('<g fill="#1E2B4C" stroke="#4A6390" stroke-width="1.2" stroke-linejoin="round"><path d="M262 330L270 300L292 296L290 318Z"/><path d="M466 288L472 262L490 266L486 286Z"/><path d="M760 322L774 296L790 300L792 334Z"/></g>')
# sealed bay 04 (back left)
a('<g class="sp-sealed" transform="translate(372 306)">'
  f'<ellipse rx="44" ry="12" fill="#07090F" stroke="{RED}" stroke-width="1.6" stroke-dasharray="5 4"/>'
  f'<path d="M-24 -6L24 6M-24 6L24 -6" stroke="{RED}" stroke-width="1.4" opacity=".8"/>'
  f'<rect x="-10" y="-30" width="20" height="16" fill="#0D1428" stroke="#33466E"/><path d="M-6 -22H6" stroke="{RED}" stroke-width="2"/></g>')
# modules + cables (back row)
def module(x, y, w, h, c="#1D2A4A", light=CYN):
    a(f'<g transform="translate({x} {y})"><rect x="{-w/2}" y="{-h}" width="{w}" height="{h}" rx="{w/2 if w<30 else 6}" fill="{c}" stroke="#46629A" stroke-width="1.3"/>'
      f'<ellipse cx="0" cy="{-h}" rx="{w/2}" ry="{w/6:.1f}" fill="#2A3B63" stroke="#46629A" stroke-width="1.2"/>'
      f'<rect x="{-w/2+5}" y="{-h*0.55:.0f}" width="{w-10}" height="3" fill="{light}" opacity=".85"/></g>')
module(290, 330, 38, 46)
module(250, 352, 24, 30, light=AMB)
module(660, 312, 46, 40, light=AMB)
module(706, 328, 26, 54)
module(596, 300, 30, 26, light=PNK)
# cables between modules & tower (catenary-ish)
for d in ["M290 290Q360 320 470 236","M660 276Q600 300 530 230","M706 278Q760 290 790 262","M250 326Q270 340 290 314","M596 278Q560 268 530 250"]:
    a(f'<path d="{d}" fill="none" stroke="#5874A8" stroke-width="1.2" opacity=".8"/>')
# old satellite dishes
def dish(x, y, s, rot):
    a(f'<g transform="translate({x} {y}) scale({s}) rotate({rot})"><path d="M0 0V-26" stroke="#5874A8" stroke-width="3"/>'
      f'<path d="M-26 -30A26 13 0 0 0 26 -30Z" fill="#22305A" stroke="#6A8AC4" stroke-width="1.6" transform="rotate(-24 0 -30)"/>'
      f'<path d="M0 -30L14 -50" stroke="#6A8AC4" stroke-width="1.4" transform="rotate(-24 0 -30)"/><circle cx="14" cy="-50" r="2.4" fill="{AMB}" transform="rotate(-24 0 -30)"/></g>')
dish(214, 372, 1.0, -6)
dish(796, 352, 1.1, 18)
dish(560, 296, .7, -10)
# crane girder
truss(730, 300, 786, 226, wdt=9, n=6, col="#5874A8")
a('<path d="M786 226L842 238" stroke="#5874A8" stroke-width="2"/><path d="M836 238V262" stroke="#5874A8" stroke-width="1"/><rect x="828" y="262" width="16" height="10" fill="#2B3656" stroke="#5874A8"/>')
# antenna masts
for x, y, h in [(430, 290, 58), (622, 296, 44)]:
    a(f'<path d="M{x} {y}V{y-h}M{x-8} {y-h+14}H{x+8}M{x-5} {y-h+26}H{x+5}" stroke="#5874A8" stroke-width="1.6"/><circle cx="{x}" cy="{y-h}" r="2.6" fill="{RED}" class="sp-blink" filter="url(#sp-glow)"/>')

# central beacon tower with keyhole gate
a('<g class="sp-tower">')
a('<path d="M500 60V200" stroke="url(#sp-beamv)" stroke-width="40" opacity=".45" transform="rotate(180 500 130)"/>')
a('<polygon points="468,340 532,340 518,214 482,214" fill="url(#sp-tower)" stroke="#46629A" stroke-width="1.4"/>')
a('<path d="M484 300H516M486 270H514M488 244H512" stroke="#3FA9FF" stroke-width="1.4" opacity=".7"/>')
a('<path d="M476 214H524L516 200H484Z" fill="#22305A" stroke="#46629A"/>')
# keyhole gate
kh = "M500 108a30 30 0 0 1 16 55L526 200H474L484 163A30 30 0 0 1 500 108Z"
a(f'<path d="{kh}" fill="#06122A"/>')
a('<path d="M490 172L500 166L510 172V184L500 190L490 184Z" fill="#0A1A3A" stroke="#7DF9FF" stroke-width="1.6"/><circle cx="500" cy="178" r="2.4" fill="#FFB347"/>')
a(f'<path d="{kh}" fill="none" stroke="#7DF9FF" stroke-width="2.6" filter="url(#sp-glow2)"/>')
a('<path d="M500 140a6 6 0 1 1 0.1 0" fill="none" stroke="#FFB347" stroke-width="2" opacity=".0"/>')
a('</g>')

# landing pads (01 left, 03 right, 02 front)
def pad(k, x, y, rx, ry, c, label):
    a(f'<g class="sp-pad sp-pad--{k}" transform="translate({x} {y})">')
    a(f'<ellipse rx="{rx+14}" ry="{ry+5}" fill="{c}" opacity=".12" filter="url(#sp-blur)"/>')
    a(f'<ellipse rx="{rx}" ry="{ry}" fill="#08101F" stroke="{c}" stroke-width="2.4" filter="url(#sp-glow)"/>')
    a(f'<ellipse rx="{rx*.62:.1f}" ry="{ry*.62:.1f}" fill="none" stroke="{c}" stroke-width="1.2" stroke-dasharray="6 5" opacity=".9"/>')
    for s in (-1, 1):
        a(f'<path d="M{s*rx*.88:.1f} 0l{-s*8} -3v6Z" fill="{c}"/>')
    a(f'<path d="M0 {-ry*.3:.1f}V{-ry*1.0-70:.1f}" stroke="{c}" stroke-width="16" opacity=".10"/>')
    # number tag
    a(f'<g transform="translate({label[0]} {label[1]})"><path d="M0 0L{-label[0]*.55:.0f} {-label[1]*.55:.0f}" stroke="{c}" stroke-width="1" opacity=".7" transform="translate(0 0)"/>'
      f'<rect x="-22" y="-34" width="44" height="26" rx="2" fill="#05070D" stroke="{c}" stroke-width="1.4"/>'
      f'<text class="num" x="0" y="-15" text-anchor="middle" font-size="18" fill="{c}">{k}</text></g>')
    a('</g>')
pad("01", 318, 380, 58, 15, AMB, (-62, -10))
pad("03", 712, 376, 56, 15, CYN, (64, -12))
pad("02", 548, 414, 62, 16, PNK, (58, 30))
a('<g class="sp-sealed-tag" transform="translate(372 306)"><path d="M-30 -14L-62 -46" stroke="#FF6B4A" stroke-width="1" opacity=".7"/>'
  '<rect x="-106" y="-72" width="44" height="26" rx="2" fill="#05070D" stroke="#FF6B4A" stroke-width="1.4" stroke-dasharray="4 3"/>'
  '<text class="num" x="-84" y="-53" text-anchor="middle" font-size="18" fill="#FF6B4A">04</text></g>')
a('</g>')  # end port

draw_trail("02", trails["02"])
draw_debris(True)
# dossier corner ticks + coordinates
a('<g stroke="#7DF9FF" stroke-width="1.6" fill="none" opacity=".5"><path d="M24 50V24H50M976 50V24H950M24 730V756H50M976 730V756H950"/></g>')
a('<text class="sp-log" x="56" y="38" font-size="12" fill="#9FB0C8">DRIFT LOG // POSITION ████</text>')
a('</svg>')
svg = "\n".join(o)
(ROOT/"assets"/"hero-spaceport.svg").write_text(svg)
html = (ROOT/"index.html").read_text()
html = re.sub(r"<!--HERO-SVG-->.*?<!--/HERO-SVG-->", lambda m: "<!--HERO-SVG-->\n" + svg + "\n<!--/HERO-SVG-->", html, flags=re.S)
(ROOT/"index.html").write_text(html)
print("hero svg bytes", len(svg))
