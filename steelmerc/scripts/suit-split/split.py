# Copyright 2026 nDessk
# SPDX-License-Identifier: Apache-2.0

"""Split a fused suit model into the game's moving parts (docs/art-direction.md › Delivering suit
models). Usage: python3 scripts/suit-split/split.py corsair|breakwater|kraken [--debug out.glb]
Needs: pip install numpy scipy trimesh fast_simplification

1. Square the model up (yaw, center) and label every triangle with a part, using a minimum cut
   that prefers the creases between armor plates.
2. Label paint tones the same way: a base tone per part, named patches, dark in recesses.
3. Close the cuts, add dark joint pieces inside, pose it (matching legs, arms forward).
4. Write public/suits/<id>.glb: meters, -z forward, spec node names, zones, markers, far version.
"""
import json
import struct
import sys
from pathlib import Path

import fast_simplification
import numpy as np
import trimesh
from scipy.optimize import least_squares
from scipy.sparse import coo_matrix, csr_matrix
from scipy.sparse.csgraph import breadth_first_order, connected_components, maximum_flow
from scipy.spatial import cKDTree

from suits import SUITS

HERE = Path(__file__).parent
ID = sys.argv[1]
CFG = SUITS[ID]
OUT = HERE.parent.parent / "packages/client/public/suits" / f"{ID}.glb"
A3 = lambda x: np.array(x, float)


# --- 1. load, square up, label parts ----------------------------------------------------------
raw = trimesh.load(HERE / "source" / f"{ID}.glb", force="mesh", process=False)
a = np.radians(CFG["yaw"])
TURN = np.array([[np.cos(a), 0, -np.sin(a)], [0, 1, 0], [np.sin(a), 0, np.cos(a)]])
SHIFT = A3([CFG["offset"], 0, 0])
cornerP = (raw.vertices @ TURN.T - SHIFT)[raw.faces]
cornerN = (raw.vertex_normals @ TURN.T)[raw.faces]
m = raw.copy()
m.merge_vertices(merge_norm=True, merge_tex=True)
m = trimesh.Trimesh(m.vertices @ TURN.T - SHIFT, m.faces, process=False)
comps = trimesh.graph.connected_components(m.face_adjacency, nodes=np.arange(len(m.faces)))
keep = np.sort(np.concatenate([c for c in comps if len(c) > 150]))  # drop stray specks
cornerP, cornerN = cornerP[keep], cornerN[keep]
m = trimesh.Trimesh(m.vertices, m.faces[keep], process=False)
V, F = m.vertices, m.faces
nF = len(F)
C, FN, AREA = V[F].mean(1), m.face_normals, m.area_faces
ADJ, EDGE = m.face_adjacency, m.face_adjacency_edges
LEN = np.linalg.norm(V[EDGE[:, 0]] - V[EDGE[:, 1]], axis=1)
ANG = m.face_adjacency_angles
# Cutting costs its length, and much less along a concave crease.
W = LEN * np.where(m.face_adjacency_convex, 0.7 + 0.3 * np.exp(-ANG), np.exp(-2.6 * ANG)) + 1e-5


def capsule(p, a, b, r):
    a, b = A3(a), A3(b)
    d = b - a
    t = np.clip(((p - a) @ d) / max(d @ d, 1e-12), 0, 1)[:, None]
    return np.linalg.norm(p - a - t * d, axis=1) - r


def min_cut_labels(U, wt, sweeps=4, K=1e6):
    """Alpha-expansion: a label per triangle minimizing U[label] + the weight of cut edges."""
    lab = U.argmin(1)
    idxF = np.arange(nF)
    energy = lambda q: U[idxF, q].sum() + wt[q[ADJ[:, 0]] != q[ADJ[:, 1]]].sum()
    best = energy(lab)
    for _ in range(sweeps):
        changed = False
        for al in range(U.shape[1]):
            act = np.where((lab != al) & (U[:, al] < 1e5))[0]
            if not len(act):
                continue
            idx = -np.ones(nF, int)
            idx[act] = np.arange(len(act))
            n = len(act)
            keepC, swC = U[act, lab[act]].copy(), U[act, al].copy()
            i, j, li, lj = idx[ADJ[:, 0]], idx[ADJ[:, 1]], lab[ADJ[:, 0]], lab[ADJ[:, 1]]
            R, Q, X = [], [], []
            both = (i >= 0) & (j >= 0)
            s = both & (li == lj)
            R += [i[s], j[s]]
            Q += [j[s], i[s]]
            X += [wt[s], wt[s]]
            d = both & (li != lj)
            np.add.at(keepC, j[d], wt[d])
            R.append(j[d])
            Q.append(i[d])
            X.append(wt[d])
            for x, y, lx, ly in ((i, j, li, lj), (j, i, lj, li)):
                o = (x >= 0) & (y < 0)  # the other side already has label al
                np.add.at(keepC, x[o], wt[o])
            ar = np.arange(n)
            R += [np.full(n, n), ar]
            Q += [ar, np.full(n, n + 1)]
            X += [keepC, swC]
            cap = np.round(np.concatenate(X) * K).clip(0, 2**29).astype(np.int32)
            G = coo_matrix((cap, (np.concatenate(R), np.concatenate(Q))), shape=(n + 2, n + 2)).tocsr()
            G.sum_duplicates()
            res = G - maximum_flow(G, n, n + 1).flow
            res.data = (res.data > 0).astype(np.int8)
            res.eliminate_zeros()
            reach = breadth_first_order(res, n, return_predecessors=False)
            new = lab.copy()
            new[act[reach[reach < n]]] = al
            e = energy(new)
            if e < best - 1e-6:
                best, lab, changed = e, new, True
        if not changed:
            break
    return lab


def pieces(lab):
    s = lab[ADJ[:, 0]] == lab[ADJ[:, 1]]
    g = csr_matrix((np.ones(s.sum()), (ADJ[s, 0], ADJ[s, 1])), shape=(nF, nF))
    return connected_components(g, False)


def absorb(lab, frac=0.0, area=0.0):
    """Give specks (small pieces of a label) to the label around them."""
    for _ in range(4):
        k, cl = pieces(lab)
        ar = np.bincount(cl, AREA, k)
        first = np.zeros(k, int)
        first[cl[::-1]] = np.arange(nF)[::-1]
        biggest = {l: ar[lab[first] == l].max() for l in np.unique(lab)}
        for q in np.where([ar[c] < max(area, frac * biggest[lab[first[c]]]) for c in range(k)])[0]:
            b = (cl[ADJ[:, 0]] == q) ^ (cl[ADJ[:, 1]] == q)
            o = np.where(cl[ADJ[b, 0]] == q, lab[ADJ[b, 1]], lab[ADJ[b, 0]])
            if len(o):
                lab[cl == q] = np.bincount(o, LEN[b]).argmax()
    return lab


PARTS = list(CFG["parts"])
D = np.stack([np.min([capsule(C, *c) for c in CFG["parts"][k]], 0) for k in PARTS], 1)
U = (np.maximum(D, -0.01) + 0.01) * AREA[:, None] * 900 + np.maximum(D - 0.05, 0) * AREA[:, None] * 9000
U[D > 0.16] = 1e6
part = absorb(min_cut_labels(U, W), frac=0.12)
of = lambda k: part == PARTS.index(k)
for k in PARTS:
    cl = pieces(part)[1]
    print(f"{k:12s} {of(k).sum():5d} tris, {len(np.unique(cl[of(k)]))} piece(s)", C[of(k)].min(0).round(2), C[of(k)].max(0).round(2))

# --- 2. paint tones ---------------------------------------------------------------------------
TONES = ["primary", "secondary", "accent", "dark", "metal", "glow", "tip"]
T = {t: i for i, t in enumerate(TONES)}
# How boxed-in each triangle is: fraction of outward directions blocked nearby (voxel test).
VOX = 0.008
pts, _ = trimesh.sample.sample_surface(m, 400_000, seed=3)
filled = np.unique(np.floor(np.r_[pts, V] / VOX).astype(np.int64) @ np.array([1 << 40, 1 << 20, 1]))
i = np.arange(48) + 0.5
y = 1 - i / 48
DIRS = np.c_[np.cos(i * 2.39996) * np.sqrt(1 - y * y), y, np.sin(i * 2.39996) * np.sqrt(1 - y * y)]
up = np.where(np.abs(FN[:, 1:2]) < 0.9, [[0, 1, 0]], [[1, 0, 0]])
tu = np.cross(up, FN)
tu /= np.linalg.norm(tu, axis=1, keepdims=True) + 1e-12
tv = np.cross(FN, tu)
occ = np.zeros(nF)
for d in DIRS:
    w = tu * d[0] + FN * d[1] + tv * d[2]
    hit = np.zeros(nF, bool)
    for r in (0.02, 0.042, 0.075):
        q = np.floor((C + FN * VOX * 1.3 + w * r) / VOX).astype(np.int64) @ np.array([1 << 40, 1 << 20, 1])
        hit |= np.isin(q, filled)
    occ += hit / len(DIRS)
for _ in range(3):  # smooth over neighbors
    s, c = occ * 2, np.full(nF, 2.0)
    for x, z in ((0, 1), (1, 0)):
        np.add.at(s, ADJ[:, x], occ[ADJ[:, z]])
        np.add.at(c, ADJ[:, x], 1)
    occ = s / c
# Baked shading per vertex: creases darker, plate edges a little worn and lighter.
_, vid = np.unique(np.round(V, 6), axis=0, return_inverse=True)
vid = vid.reshape(-1)
w3 = np.repeat(AREA, 3)
vocc = np.bincount(vid[F].ravel(), np.repeat(occ, 3) * w3) / np.maximum(np.bincount(vid[F].ravel(), w3), 1e-12)
bend = np.where(m.face_adjacency_convex, 1, -1) * np.minimum(ANG, 1.2) * LEN
vb = np.bincount(vid[EDGE].ravel(), np.repeat(bend, 2), len(vocc)) / np.maximum(np.bincount(vid[EDGE].ravel(), np.repeat(LEN, 2), len(vocc)), 1e-12)
vcol = np.clip(1.08 - 1.8 * np.clip(vocc - 0.22, 0, 1), 0.28, 1) * (1 + 0.55 * np.clip(vb - 0.12, 0, 0.6) + 0.9 * np.clip(vb + 0.05, -0.5, 0))
SHADE = np.clip(vcol, 0.2, 1.25)[vid[F]] / 1.25
UT = np.full((nF, len(TONES)), 1e6)
for k in PARTS:
    UT[of(k), T[CFG["tones"][k.split("_")[0]]]] = 0
UT[:, T["dark"]] = (0.55 - occ) * AREA * 60
low = UT[:, T["dark"]].clip(max=0)
UT[:, T["dark"]] -= low
for t in range(3):
    UT[UT[:, t] == 0, t] = -low[UT[:, t] == 0]
for k in ("kneecap_L", "kneecap_R"):  # only the plate itself is painted, not the brackets behind it
    d = np.min([capsule(C, *c) for c in CFG["parts"][k]], 0)
    s = of(k)
    UT[s, T["dark"]] = np.minimum(UT[s, T["dark"]], 8 * AREA[s])
    UT[s, T[CFG["tones"]["kneecap"]]] += np.maximum(d[s] - 0.012, 0) * AREA[s] * 2500
for tone, k, caps in CFG["patches"]:
    d = np.min([capsule(C, *c) for c in caps], 0)
    s = of(k) & (d < 0.03)
    UT[s, T[tone]] = np.maximum(d[s] * 900, 0) * AREA[s]
    UT[s & (d < 0)] += (np.arange(len(TONES)) != T[tone]) * (AREA[s & (d < 0)] * 12)[:, None]
wt = np.where(part[ADJ[:, 0]] == part[ADJ[:, 1]], W * 0.35, 0)
tone = min_cut_labels(UT, wt)
tone = absorb(tone, area=3e-5)
print("tones", {t: int((tone == i).sum()) for t, i in T.items()})

# --- 3. close cuts, joint pieces, pose --------------------------------------------------------
J = {k: A3(v) for k, v in CFG["joints"].items()}
B = CFG["ball"]


def rx(d):
    c, s = np.cos(np.radians(d)), np.sin(np.radians(d))
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])


def ry(d):
    c, s = np.cos(np.radians(d)), np.sin(np.radians(d))
    return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])


def ball(c, r):
    t = trimesh.creation.icosphere(subdivisions=2)
    v = t.vertices * np.broadcast_to(r, 3) + A3(c)
    n = t.vertices / np.broadcast_to(r, 3)
    return v[t.faces], (n / np.linalg.norm(n, axis=1, keepdims=True))[t.faces]


def rod(a, b, r):
    t = trimesh.creation.cylinder(radius=r, segment=[A3(a), A3(b)], sections=16)
    return t.triangles, np.repeat(t.face_normals[:, None], 3, 1)


def visor(k, x0, x1, y0, y1, z0=0.3, lift=0.003, nx=14, ny=3):
    """A glowing strip laid over the front of a part, following its surface."""
    h = trimesh.Trimesh(V, F[of(k)], process=False)
    gx, gy = np.meshgrid(np.linspace(x0, x1, nx + 1), np.linspace(y0, y1, ny + 1))
    o = np.c_[gx.ravel(), gy.ravel(), np.full(gx.size, z0)]
    loc, ray, _ = h.ray.intersects_location(o, np.tile([0, 0, -1.0], (len(o), 1)), multiple_hits=False)
    z = np.full(len(o), np.nan)
    z[ray] = loc[:, 2]
    z = z.reshape(gx.shape)
    z[:] = np.nanmax(z, 0)  # one depth per column: bridges the slit
    z = np.convolve(np.pad(z[0], 1, "edge"), [0.25, 0.5, 0.25], "valid")[None].repeat(ny + 1, 0) + lift
    p = np.stack([gx, gy, z], 2)
    q = []
    for j in range(ny):
        for i in range(nx):
            a, b, c, d = p[j, i], p[j, i + 1], p[j + 1, i + 1], p[j + 1, i]
            q += [[a, b, c], [a, c, d]]
    # Close it down to the head so it reads as a solid lens.
    back = p - [0, 0, 0.02]
    ring = [(0, i) for i in range(nx)] + [(j, nx) for j in range(ny)] + [(ny, i) for i in range(nx, 0, -1)] + [(j, 0) for j in range(ny, 0, -1)]
    for u, w in zip(ring, ring[1:] + ring[:1]):
        q += [[p[u], back[u], back[w]], [p[u], back[w], p[w]]]
    q = np.array(q)
    n = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
    return q, np.repeat(n[:, None], 3, 1)


e_x = A3([1, 0, 0])
INNER = {k: [] for k in PARTS}
INNER["torso"] += [ball(J["waist"], (0.048 * B, 0.06 * B, 0.055 * B)), ball(J["neck"], 0.04)]
INNER["pelvis"] += [rod(J["hip_L"], J["hip_R"], 0.034 * B), ball(J["hip_L"], 0.043 * B), ball(J["hip_R"], 0.043 * B)]
for s in "LR":
    k, h, an = J[f"knee_{s}"], J[f"hip_{s}"], J[f"ankle_{s}"]
    INNER[f"upperarm_{s}"] += [ball(J[f"shoulder_{s}"], 0.046 * B)]
    INNER[f"forearm_{s}"] += [ball(J[f"elbow_{s}"], 0.031 * B)]
    INNER[f"thigh_{s}"] += [ball(k + (h - k) * 0.06, 0.044 * B), ball(k + (h - k) * 0.28 + A3([0, 0, 0.018]), (0.040 * B, 0.042 * B, 0.048 * B)), rod(k - e_x * 0.04, k + e_x * 0.04, 0.036 * B)]
    INNER[f"foot_{s}"] += [ball(an + A3([0, 0.008, 0.012]), (0.038 * B, 0.034 * B, 0.05 * B))]
    INNER[f"shin_{s}"] += [ball(an + A3([0, 0.012, 0]), 0.034 * B)]

has = set()
for f in F:
    has.update(((f[0], f[1]), (f[1], f[2]), (f[2], f[0])))


def build_part(k):
    """Corner positions, normals and tones of a part with its cuts closed."""
    s = np.where(of(k))[0]
    P, N, Q, S = [cornerP[s]], [cornerN[s]], [tone[s]], [SHADE[s]]
    es = set()
    for f in F[s]:
        es.update(((f[0], f[1]), (f[1], f[2]), (f[2], f[0])))
    cut = [(x, z) for x, z in es if (z, x) not in es and (z, x) in has]
    near = {}
    for x, z in cut:
        near.setdefault(x, []).append(z)
        near.setdefault(z, []).append(x)
    seen = set()
    for x0 in near:
        if x0 in seen:
            continue
        loop, st = set(), [x0]
        while st:
            x = st.pop()
            if x not in loop:
                loop.add(x)
                st += near[x]
        seen |= loop
        mid = V[list(loop)].mean(0)
        t = np.array([[V[z], V[x], mid] for x, z in cut if x in loop])
        n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
        P.append(t)
        N.append(np.repeat(n[:, None], 3, 1))
        Q.append(np.full(len(t), T["dark"]))
    for p, n in INNER[k]:
        P.append(p)
        N.append(n)
        Q.append(np.full(len(p), T["dark"]))
    if k == "head":
        p, n = visor(k, *CFG["visor"])
        P.append(p)
        N.append(n)
        Q.append(np.full(len(p), T["glow"]))
    P, Q = np.concatenate(P), np.concatenate(Q)
    S = np.concatenate(S + [np.full((len(P) - len(s), 3), 0.8)])
    return P, np.concatenate(N), Q, S


# Pose: feet flat under the hips, arms raised so the barrel points forward. X[part] = (R, t).
DROP = A3([0, -CFG["stance"]["drop"], 0])
X = {k: (np.eye(3), DROP) for k in PARTS}
at = lambda x, p: x[0] @ p + x[1]
hinge = lambda x, R, p: (x[0] @ R, at(x, p) - x[0] @ R @ p)  # turn about joint p (rest frame)
PIV = {}
for s in "LR":
    h, k, an = (J[f"{n}_{s}"] for n in ("hip", "knee", "ankle"))

    def leg(q):
        x1 = hinge((np.eye(3), DROP), rx(q[0]), h)
        x2 = hinge(x1, rx(q[1]), k)
        return x1, x2, hinge(x2, rx(-q[0] - q[1]), an)

    err = lambda q: (at(leg(q)[1], an) - A3([0, an[1], CFG["stance"]["ankle_z"]]))[1:]
    r = least_squares(err, [-15, 30], bounds=([-80, -25], [60, 100]))
    x1, x2, x3 = leg(r.x)
    X[f"thigh_{s}"], X[f"shin_{s}"], X[f"foot_{s}"] = x1, x2, x3
    X[f"kneecap_{s}"] = hinge(x1, rx(r.x[1] / 2), k)
    PIV[f"hip_{s}"], PIV[f"knee_{s}"], PIV[f"ankle_{s}"] = at(x1, h), at(x1, k), at(x2, an)
    print(f"leg {s}: hip {r.x[0]:.0f} knee {r.x[1]:.0f} deg, miss {np.abs(r.fun).max():.4f}")
# Barrel axis: its side walls are perpendicular to it.
g = trimesh.Trimesh(V, F[of("forearm_R")], process=False)
gp, gi = trimesh.sample.sample_surface(g, 40000, seed=2)
gn, muz = g.face_normals[gi], J["muzzle_R"]
gd0 = muz - J["elbow_R"]
gd0 /= np.linalg.norm(gd0)
gd = gd0
for _ in range(30):
    t = (gp - muz) @ gd
    r = np.linalg.norm(gp - muz - t[:, None] * gd, axis=1)
    s = (t > -0.10) & (t < -0.012) & (r < 0.045) & (np.abs(gn @ gd) < 0.35)
    v = np.linalg.eigh(gn[s].T @ gn[s])[1][:, 0]
    gd = v * np.sign(v @ gd)
if gd @ gd0 < 0.93:
    print("barrel fit rejected", gd @ gd0)
    gd = gd0
AIM = {"R": (gd, A3([0, 0, 1])), "L": (None, None)}
d = J["hand_L"] - J["elbow_L"]
AIM["L"] = (d / np.linalg.norm(d), A3([0, -0.42, 0.91]))
for s in "LR":
    sh, el = J[f"shoulder_{s}"], J[f"elbow_{s}"]
    src, dst = AIM[s]

    def arm(q):
        x1 = hinge((np.eye(3), DROP), rx(q[0]) @ ry(q[1]), sh)
        return x1, hinge(x1, rx(q[2]) @ ry(q[3]), el)

    miss = lambda q: np.r_[(arm(q)[1][0] @ src - dst) * 4, (q[0] + (30 if s == "R" else 12)) * 0.004, q[1] * 0.006, q[3] * 0.006]
    r = least_squares(miss, [-20, 0, -40, 0])
    x1, x2 = arm(r.x)
    X[f"upperarm_{s}"], X[f"forearm_{s}"] = x1, x2
    X[f"pauldron_{s}"] = hinge((np.eye(3), DROP), rx(r.x[0] * 0.3), sh)
    PIV[f"arm_{s}"] = at(x1, sh)
    print(f"arm {s}: shoulder {r.x[0]:.0f}/{r.x[1]:.0f} elbow {r.x[2]:.0f}/{r.x[3]:.0f} deg, points", (x2[0] @ src).round(2))

# --- 4. write the game model ------------------------------------------------------------------
K = CFG["scale"]
FLIP = np.diag([-1.0, 1, -1])  # +z forward → −z forward
GEO = {}
for k in PARTS:
    P, N, Q, S = build_part(k)
    R, t = X[k]
    GEO[k] = [(P @ R.T + t) @ FLIP, N @ R.T @ FLIP, Q, S]
ground = min(GEO[f"foot_{s}"][0][..., 1].min() for s in "LR")
game = lambda p: (np.asarray(p) @ FLIP - A3([0, ground, 0])) * K
for k in PARTS:
    GEO[k][0] = (GEO[k][0] - A3([0, ground, 0])) * K
PIV = {k: game(p) for k, p in PIV.items()}

buf, views, accs, meshes = bytearray(), [], [], []
nodes = [{"name": "suit", "children": []}]
origin = {0: np.zeros(3)}
COLOR = {"primary": [.3, .34, .4], "secondary": [.7, .72, .74], "accent": [.85, .42, .12], "dark": [.028, .03, .034], "metal": [.17, .175, .185], "glow": [.23, .65, 1], "tip": [.8, .8, .8]}
materials = [
    {"name": t, "pbrMetallicRoughness": {"baseColorFactor": COLOR[t] + [1], "metallicFactor": {"metal": 0.7, "dark": 0.1}.get(t, 0.35), "roughnessFactor": {"dark": 0.85}.get(t, 0.55)}, **({"emissiveFactor": COLOR[t]} if t == "glow" else {})}
    for t in TONES
]


def accessor(arr, kind, comp, target=None, mm=False):
    while len(buf) % 4:
        buf.append(0)
    b = arr.tobytes()
    views.append({"buffer": 0, "byteOffset": len(buf), "byteLength": len(b), **({"target": target} if target else {})})
    buf.extend(b)
    accs.append({"bufferView": len(views) - 1, "componentType": comp, "count": len(arr), "type": kind, **({"min": arr.min(0).tolist(), "max": arr.max(0).tolist()} if mm else {})})
    return len(accs) - 1


def node(name, pos, parent, **kw):
    nodes.append({"name": name, "translation": [round(float(x), 5) for x in A3(pos) - origin[parent]], **kw})
    i = len(nodes) - 1
    origin[i] = A3(pos)
    nodes[parent].setdefault("children", []).append(i)
    return i


count = {"near": 0, "far": 0, "draws": 0}


def add_mesh(name, P, N, Q, parent, far=False, S=None):
    pos, nor = P.reshape(-1, 3) - origin[parent], N.reshape(-1, 3)
    nor = nor / (np.linalg.norm(nor, axis=1, keepdims=True) + 1e-12)
    _, first, inv = np.unique(np.round(np.c_[pos / K, nor * 0.5, (np.zeros(len(pos)) if S is None else S.reshape(-1))], 5), axis=0, return_index=True, return_inverse=True)
    attr = {"POSITION": accessor(pos[first].astype(np.float32), "VEC3", 5126, 34962, True), "NORMAL": accessor(nor[first].astype(np.float32), "VEC3", 5126, 34962)}
    if S is not None:
        c = (np.clip(S.reshape(-1)[first], 0, 1) * 255).round().astype(np.uint8)
        attr["COLOR_0"] = accessor(np.stack([c, c, c, np.full_like(c, 255)], 1), "VEC4", 5121, 34962)
        accs[-1]["normalized"] = True
    idx = inv.reshape(-1, 3)
    prims = []
    for t in np.unique(Q):
        i = idx[Q == t].reshape(-1)
        prims.append({"attributes": attr, "indices": accessor(i.astype(np.uint16 if len(first) < 65535 else np.uint32), "SCALAR", 5123 if len(first) < 65535 else 5125, 34963), "material": int(t)})
    meshes.append({"name": name, "primitives": prims})
    nodes.append({"name": name, "mesh": len(meshes) - 1})
    nodes[parent].setdefault("children", []).append(len(nodes) - 1)
    count["far" if far else "near"] += len(Q)
    if not far:
        count["draws"] += len(prims)


def piece(name, keys, parent, far=0.1):
    """One rigid mesh (plus its far version) from one or more parts, or prepared arrays."""
    P, N, Q, S = (np.concatenate(z) for z in zip(*[GEO[k] if isinstance(k, str) else k for k in keys]))
    add_mesh(name, P, N, Q, parent, S=S)
    # Far version: outer shell only, about a tenth of the triangles, one tone.
    shell = Q != T["dark"]
    if shell.sum() < 40:
        return
    w = trimesh.Trimesh(P[shell].reshape(-1, 3), np.arange(shell.sum() * 3).reshape(-1, 3), process=False)
    w.merge_vertices(merge_norm=True, merge_tex=True)
    v, f = fast_simplification.simplify(w.vertices.astype(np.float32), w.faces, target_reduction=1 - far, agg=5)
    if len(f):
        o = trimesh.Trimesh(v, f, process=False)
        base = np.bincount(Q[shell]).argmax()
        add_mesh(f"{name}_lod1", v[f], o.vertex_normals[f], np.full(len(f), base), parent, True)


legs, torso = node("legs", [0, 0, 0], 0), node("torso", [0, 0, 0], 0)
piece("center_torso_pelvis", ["pelvis"], legs)
for s, side in (("L", "left"), ("R", "right")):
    h = node(f"hip_{s}", PIV[f"hip_{s}"], legs)
    piece(f"{side}_leg_thigh", [f"thigh_{s}"], h)
    k = node(f"knee_{s}", PIV[f"knee_{s}"], h)
    c = node(f"kneecap_{s}", PIV[f"knee_{s}"], h)
    piece(f"{side}_leg_kneecap", [f"kneecap_{s}"], c)
    piece(f"{side}_leg_shin", [f"shin_{s}"], k)
    n = node(f"ankle_{s}", PIV[f"ankle_{s}"], k)
    piece(f"{side}_leg_foot", [f"foot_{s}"], n)
# Torso zones: center, and the sides beyond side_x (the launcher goes with the side it's on).
P, N, Q, S = GEO["torso"]
cx = P[..., 0].mean(1) / K
body = {"center_torso": [], "left_torso": [], "right_torso": []}
sx = CFG["side_x"]
for z, s in (("left_torso", cx < -sx), ("right_torso", cx > sx), ("center_torso", np.abs(cx) <= sx)):
    body[z].append((P[s], N[s], Q[s], S[s]))
if "launcher" in GEO:
    P, N, Q, S = GEO["launcher"]
    lx = P[..., 0].mean(1)
    for z, s in (("left_torso", lx < 0), ("right_torso", lx >= 0)):
        if s.sum() > 40:
            body[z].append((P[s], N[s], Q[s], S[s]))
for z, g in body.items():
    piece(f"{z}_body", g, torso)
piece("head_shell", ["head"], torso, 0.2)
arms = {}
for s, side in (("L", "left"), ("R", "right")):
    arms[s] = node(f"arm_{s}", PIV[f"arm_{s}"], torso)
    piece(f"{side}_arm_lower", [f"upperarm_{s}", f"forearm_{s}"], arms[s])
    p = node(f"pauldron_{s}", PIV[f"arm_{s}"], arms[s])
    piece(f"{side}_arm_pauldron", [f"pauldron_{s}"], p)

place = lambda k, p: game(at(X[k], A3(p)))
fmt = lambda v: "[" + ", ".join(f"{x:.2f}" for x in v) + "]"
info = {"eye": place("head", CFG["eye"]), "muzzles": []}
node("eye", info["eye"], torso)
for i, (w, p) in enumerate(CFG["muzzles"]):
    if w in "LR":
        q = place(f"forearm_{w}", J["muzzle_R"] if w == "R" else J["hand_L"] + AIM["L"][0] * 0.03)
    else:
        q = place(w, p)
    node(f"muzzle_{i}", q, arms.get(w, torso))
    info["muzzles"].append(q)
k, p, n = CFG["number"]
# The number sits on the plate: nearest surface point, facing out.
P, N, Q, _ = GEO[k]
tip = place(k, p)
nn = A3(n) @ FLIP
nn /= np.linalg.norm(nn)
mid = P.mean(1)
c = (mid - tip) @ nn
off = np.linalg.norm(mid - tip - c[:, None] * nn, axis=1)
s = off < 0.45
q = tip + nn * (c[s].max() + 0.02)
zx = np.cross([0, 1, 0], nn)
zx /= np.linalg.norm(zx)
M4 = np.eye(4)
M4[:3, :3] = np.stack([zx, np.cross(nn, zx), nn], 1)
w4 = trimesh.transformations.quaternion_from_matrix(M4)
par = next(i for i, x in enumerate(nodes) if x["name"] == k)
node("decal_number", q, par, rotation=[float(w4[1]), float(w4[2]), float(w4[3]), float(w4[0])])

while len(buf) % 4:
    buf.append(0)
gltf = {"asset": {"version": "2.0", "generator": "steelmerc scripts/suit-split"}, "scene": 0, "scenes": [{"nodes": [0]}], "nodes": nodes, "meshes": meshes, "materials": materials, "accessors": accs, "bufferViews": views, "buffers": [{"byteLength": len(buf)}]}
js = json.dumps(gltf, separators=(",", ":")).encode()
js += b" " * (-len(js) % 4)
OUT.write_bytes(struct.pack("<III", 0x46546C67, 2, 28 + len(js) + len(buf)) + struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(buf), 0x4E4942) + buf)
print("wrote", OUT.name, OUT.stat().st_size, "bytes", count)

# Numbers for shared/src/constants/mechs.ts, measured on the posed model.
print("eye", fmt(info["eye"]))
for i, q in enumerate(info["muzzles"]):
    print(f"muzzle_{i}", fmt(q))


def box(name, arrs, trim=2):
    p = np.concatenate([x.reshape(-1, 3) for x in arrs])
    lo, hi = np.percentile(p, trim, 0), np.percentile(p, 100 - trim, 0)
    print(f"box {name:13s} center {fmt((lo + hi) / 2)} half {fmt((hi - lo) / 2)}")


for s, side in (("L", "left"), ("R", "right")):
    box(f"{side}_leg", [GEO[f"{n}_{s}"][0] for n in ("thigh", "kneecap", "shin", "foot")], 0.5)
    box(f"{side}_arm", [GEO[f"{n}_{s}"][0] for n in ("pauldron", "upperarm", "forearm")], 1)
    box(f"{side}_torso", [x[0] for x in body[f"{side}_torso"]])
box("center_torso", [x[0] for x in body["center_torso"]])
box("head", [GEO["head"][0]])
allp = np.concatenate([g[0].reshape(-1, 3) for g in GEO.values()])
print("size", fmt(allp.min(0)), fmt(allp.max(0)))
if "--debug" in sys.argv:
    rng = np.random.default_rng(4).uniform(60, 255, (len(PARTS), 3)).astype(np.uint8)
    t = trimesh.Trimesh(V[F].reshape(-1, 3), np.arange(3 * nF).reshape(-1, 3), process=False)
    t.visual.vertex_colors = np.repeat(np.c_[rng[part], np.full(nF, 255)], 3, 0).astype(np.uint8)
    t.export(sys.argv[sys.argv.index("--debug") + 1])
