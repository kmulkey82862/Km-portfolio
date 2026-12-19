"""Hang each garment on a baked-in hanger.

Output: 800 x 1240 transparent webp per side (the rail's full 200 x 310 box at 4x, used with
hanger="none"). The hook's curl sits at the top of the canvas, on the rail.

Front of a tee: inner back of the neck -> hanger -> rest of the shirt, so the bar shows only
through the neck opening, in front of the tag, and its ends stay hidden inside the shoulders.
Back of a tee: hanger -> shirt, with the neck opening and front collar filled in as fabric so it
reads as the back. Hoodie: hanger behind the whole piece on both sides.
"""
import json, sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
from scipy.spatial import cKDTree

import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from japonica_garmentlib import clean, plain_back, normconv  # noqa: E402

# usage: python3 scripts/japonica-hangers.py <folder of source PNG cut-outs> public/media/japonica
# (needs numpy, scipy, pillow). Source files are named <id>-image.png as listed in ITEMS.
UP = sys.argv[1]
OUT = sys.argv[2]
# Neck opening per tee, in source-image pixels: xl/xr ends of the opening, ye its top, yc its lowest point.
NECK = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'japonica-necks.json')))
CW, CH = 800, 1240
GW = 700            # garment width on the canvas
BAR_Y = 150         # bar centre height on the canvas
HOOK_R = 17         # hook curl radius
HOOK_TOP = 3        # top of the curl
BAR_T = 30          # bar thickness

ITEMS = [
    ('6ed993ab', 'navy-tee'), ('5b13223d', 'olive-hoodie'), ('4c14d5b7', 'olive-tee'),
    ('14203269', 'black-box-tee'), ('46a698e0', 'midnight-box-tee'), ('7b0ea834', 'white-ringer'),
    ('33a82582', 'orchid-crop'), ('d313df37', 'gold-dog-park'), ('39b0d2ce', 'black-dog-park'),
]

yy, xx = np.mgrid[0:CH, 0:CW]
rng = np.random.default_rng(5)


def stroke_field(pts, half):
    """Distance from each canvas pixel to a polyline, and the signed offset across it (-1 top/left .. 1)."""
    tree = cKDTree(pts)
    box = (yy >= pts[:, 1].min() - half - 3) & (yy <= pts[:, 1].max() + half + 3) & (xx >= pts[:, 0].min() - half - 3) & (xx <= pts[:, 0].max() + half + 3)
    q = np.stack([xx[box], yy[box]], -1).astype(float)
    d, i = tree.query(q)
    tang = np.gradient(pts, axis=0)
    tang /= np.linalg.norm(tang, axis=1, keepdims=True) + 1e-9
    nrm = np.stack([-tang[:, 1], tang[:, 0]], -1)  # points "down/right"
    off = ((q - pts[i]) * nrm[i]).sum(-1)
    D = np.full((CH, CW), 1e9); O = np.zeros((CH, CW)); A = np.zeros((CH, CW))
    D[box] = d; O[box] = off / half
    A[box] = np.arange(len(pts))[i] / len(pts)
    return D, O, A


def mixc(c1, c2, t):
    return c1 + (c2 - c1) * t[..., None]


def hanger(cx, clip, collar=True):
    """RGBA wood bar + chrome hook. clip: where the bar may be drawn (inside the garment)."""
    rgba = np.zeros((CH, CW, 4))
    # wood bar: a gentle arch along the shoulders
    t = np.linspace(0, 1, 600)
    span = 0.39 * GW
    p0 = np.array([cx - span, BAR_Y + 62]); p1 = np.array([cx, BAR_Y - 30]); p2 = np.array([cx + span, BAR_Y + 62])
    bar = ((1 - t) ** 2)[:, None] * p0 + (2 * (1 - t) * t)[:, None] * p1 + (t ** 2)[:, None] * p2
    D, O, _ = stroke_field(bar, BAR_T / 2)
    a = np.clip(BAR_T / 2 + 0.7 - D, 0, 1)
    o = np.clip(O, -1, 1)
    light = np.array([196, 140, 92.]); mid = np.array([140, 82, 44.]); dark = np.array([84, 46, 22.])
    col = np.where((o < 0)[..., None], mixc(mid, light, np.clip(-o * 1.4, 0, 1) * (o > -0.85)), mixc(mid, dark, np.clip(o, 0, 1)))
    grain = ndi.gaussian_filter(rng.normal(0, 1, (CH, CW)), (0.6, 6)) * 10
    col = col + grain[..., None]
    rgba[..., :3] = col; rgba[..., 3] = a * clip
    # chrome hook: stem up from the bar, then a curl over the rail to the right
    stem = np.stack([np.full(200, cx), np.linspace(BAR_Y - 8, HOOK_TOP + HOOK_R, 200)], -1)
    ang = np.linspace(np.pi, np.pi * 2.15, 120)
    curl = np.stack([cx + HOOK_R + HOOK_R * np.cos(ang), HOOK_TOP + HOOK_R + HOOK_R * np.sin(ang)], -1)
    hook = np.concatenate([stem, curl])
    D, O, A = stroke_field(hook, 5.0)
    ha = np.clip(5.7 - D, 0, 1)
    o = np.clip(O, -1, 1)
    chrome = np.where((o < -0.2)[..., None], mixc(np.array([170, 172, 176.]), np.array([250, 250, 252.]), np.clip((o + 1) / 0.8, 0, 1)),
                      mixc(np.array([235, 236, 240.]), np.array([95, 98, 104.]), np.clip((o + 0.2) / 1.2, 0, 1)))
    # rounded tip at the end of the curl
    rgba[..., :3] = rgba[..., :3] * (1 - ha[..., None]) + chrome * ha[..., None]
    rgba[..., 3] = np.maximum(rgba[..., 3], ha)
    # chrome collar where the hook enters the bar
    cb = (np.abs(xx - cx) <= 15) & (yy >= BAR_Y - 30) & (yy <= BAR_Y - 2) & collar
    shade = np.clip((xx - (cx - 15)) / 30, 0, 1)
    ccol = mixc(np.array([245, 246, 248.]), np.array([110, 112, 118.]), shade)
    rgba[cb, :3] = ccol[cb]; rgba[cb, 3] = 1
    return rgba


def over(dst, src):
    a = src[..., 3:4]
    out = dst.copy()
    out[..., :3] = src[..., :3] * a + dst[..., :3] * dst[..., 3:4] * (1 - a)
    out[..., 3:4] = a + dst[..., 3:4] * (1 - a)
    out[..., :3] = np.where(out[..., 3:4] > 1e-6, out[..., :3] / np.maximum(out[..., 3:4], 1e-6), 0)
    return out


def to_canvas(img, keep, s, y0):
    """Scale an HxWxC float array cropped to the garment's bbox and place it on the canvas."""
    ys, xs = np.where(keep)
    crop = img[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    h = round(crop.shape[0] * s)
    chans = [np.asarray(Image.fromarray(crop[..., c].astype(np.float32), 'F').resize((GW, h), Image.LANCZOS)) for c in range(crop.shape[2])]
    out = np.zeros((CH, CW, crop.shape[2]))
    x0 = (CW - GW) // 2
    out[y0:y0 + h, x0:x0 + GW] = np.stack(chans, -1)[: CH - y0]
    return out


def neck_masks(keep, n):
    h, w = keep.shape
    Y, X = np.mgrid[0:h, 0:w]
    mx = (n['xl'] + n['xr']) / 2; hw = (n['xr'] - n['xl']) / 2
    u = np.clip(1 - ((X - mx) / hw) ** 2, 0, 1)
    arc = n['ye'] + (n['yc'] - n['ye']) * np.sqrt(u)
    inside = (X > n['xl']) & (X < n['xr'])
    interior = keep & inside & (Y < arc)
    rib = 1.0 * (n['yc'] - n['ye']) + 60
    outer_hw = hw + rib * 0.6
    u2 = np.clip(1 - ((X - mx) / outer_hw) ** 2, 0, 1)
    arc2 = n['ye'] + (n['yc'] - n['ye'] + rib) * np.sqrt(u2)
    front_rib = keep & (np.abs(X - mx) < outer_hw) & (Y >= arc) & (Y < arc2) & (Y > n['ye'] - 10)
    core_d = 0.45 * (n['yc'] - n['ye']) + 14
    rib_core = keep & inside & (Y >= arc + 4) & (Y < arc + core_d)
    zone = keep & (np.abs(X - mx) < outer_hw) & (Y < arc2)
    return interior, front_rib, rib_core, zone


def back_neck(rgb, keep, zone, rib_core, front_rgb, mx, span):
    """From behind: fabric from just below the neck moved up over it, then one collar band on top."""
    h, w = keep.shape
    Y, X = np.mgrid[0:h, 0:w]
    rows = np.where(zone.any(1))[0]
    shift = rows.max() - rows.min() + 24
    src = np.roll(rgb, -shift, axis=0)
    # match the patch's brightness to the shoulders beside the neck
    ring = keep & ndi.binary_dilation(zone, iterations=14) & ~ndi.binary_dilation(zone, iterations=4)
    srcring = np.roll(ring, shift, axis=0) & keep
    gain = rgb[ring].mean(0) / np.maximum(np.roll(rgb, -shift, axis=0)[ring].mean(0), 1)
    patch = src * gain
    soft = ndi.gaussian_filter(zone.astype(float), 5)[..., None]
    out = rgb * (1 - soft) + patch * soft
    noise = ndi.gaussian_filter(rng.normal(0, 1, keep.shape), 0.8) * 2.0
    ribc = np.median(front_rgb[rib_core], axis=0)
    edge = ndi.distance_transform_edt(keep)
    band = keep & (edge < 24) & (np.abs(X - mx) < span) & (Y < rows.max())
    fade = np.clip((span - np.abs(X - mx)) / 30, 0, 1)
    bt = np.clip(edge / 24, 0, 1)
    shade = 1 - 0.12 * bt
    ribs = 1 + 0.04 * np.sin(X / 2.2)
    bandcol = ribc * (shade * ribs)[..., None] + noise[..., None]
    ba = ndi.gaussian_filter(band.astype(float), 1.2) * fade
    out = out * (1 - ba[..., None]) + bandcol * ba[..., None]
    under = ndi.gaussian_filter(((edge >= 24) & (edge < 32) & (np.abs(X - mx) < span)).astype(float), 2.5) * fade
    out = out * (1 - 0.12 * under[..., None])
    return np.clip(out, 0, 255)


for uid, slug in ITEMS:
    a = np.asarray(Image.open(f'{UP}/{uid}-image.png').convert('RGBA'))
    a, keep = clean(a)
    rgb = a[..., :3].astype(float)
    alpha = a[..., 3:4].astype(float) / 255
    hoodie = slug == 'olive-hoodie'
    plain, _ = plain_back(rgb, keep, 0.25 if hoodie else 0.15)
    ys, xs = np.where(keep)
    s = GW / (xs.max() - xs.min() + 1)
    top = ys.min()
    if hoodie:
        y0 = BAR_Y - 40
        printed = np.concatenate([rgb, alpha], -1)
        blank = np.concatenate([plain, alpha], -1)
        hang = hanger(CW / 2, to_canvas(keep[..., None].astype(float), keep, s, y0)[..., 0] > 0.5)
        hang = hanger(CW / 2, np.zeros((CH, CW)), collar=False)
        sides = {'front': over(hang, to_canvas(printed, keep, s, y0)),
                 'back': over(hang, to_canvas(blank, keep, s, y0))}
    else:
        n = NECK[slug]
        interior, front_rib, rib_core, zone = neck_masks(keep, n)
        mx = (n['xl'] + n['xr']) / 2
        back = back_neck(plain, keep, zone, rib_core, rgb, mx, (n['xr'] - n['xl']) / 2 + 70)
        y0 = int(round(BAR_Y - s * 0.62 * (n['yc'] - top)))
        clip = ndi.binary_erosion(to_canvas(keep[..., None].astype(float), keep, s, y0)[..., 0] > 0.5, iterations=4)
        hang = hanger(CW / 2, clip)
        front = to_canvas(np.concatenate([rgb, alpha], -1), keep, s, y0)
        inner = to_canvas(ndi.gaussian_filter(interior.astype(float), 1.2)[..., None], keep, s, y0)[..., 0]
        inner_layer = front.copy(); inner_layer[..., 3] *= np.clip(inner, 0, 1)
        outer_layer = front.copy(); outer_layer[..., 3] *= np.clip(1 - inner, 0, 1)
        f = over(over(inner_layer, hang), outer_layer)
        b = over(hanger(CW / 2, clip, collar=False), to_canvas(np.concatenate([back, alpha], -1), keep, s, y0))
        sides = {'front': f, 'back': b}
    for side, img in sides.items():
        out = np.dstack([np.clip(img[..., :3], 0, 255), np.clip(img[..., 3] * 255, 0, 255)]).astype(np.uint8)
        Image.fromarray(out, 'RGBA').save(f'{OUT}/{slug}-{side}.webp', quality=90, method=6)
    print(slug, 'y0', y0, 'scale', round(s, 3))
