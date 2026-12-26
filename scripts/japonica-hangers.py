"""Japonica rail images: front, side and back of each piece on one 800 x 1240 canvas.

usage: python3 scripts/japonica-cutouts.py <upload folder> <work folder>
       python3 scripts/japonica-hangers.py <upload folder> <work folder> public/media/japonica
(numpy, scipy, pillow). The canvas is the rail's full 200 x 310 box at 4x, used with hanger="none".
Fronts are the supplied photos with every hook swapped for the same one (from the navy tee).
Sides come from the full rail photo. Backs are the fronts with the print, front collar and tag
replaced by plain fabric and a back collar band, with the hanger drawn behind the shirt.
"""
import json, sys, os, numpy as np
from PIL import Image
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from japonica_garmentlib import plain_back, hoodie_plain  # noqa: E402

U = sys.argv[1]; WORK = sys.argv[2]; OUT = sys.argv[3]; RING = os.path.join(WORK, 'ringer_cut.png')
CW, CH = 800, 1240
S = 0.78               # source px -> canvas px for the 1086 x 1448 fronts
RAIL_Y = 88            # rail centre on the canvas (HOOK_TOP 22 of 310)
HOOK_Y = 66            # top of every hook curl
FRONTS = {'orchid-crop': 'ac68e48a', 'navy-tee': '0504b112', 'olive-tee': 'ea9cfee4', 'black-box-tee': '8a72462d',
          'black-dog-park': '765dfa1d', 'olive-hoodie': '6eaed992', 'midnight-box-tee': '966fbb6c', 'gold-dog-park': '100b6447'}
SIDE_ORDER = ['navy-tee', 'black-box-tee', 'orchid-crop', 'olive-tee', 'white-ringer', 'midnight-box-tee', 'olive-hoodie', 'black-dog-park', 'gold-dog-park']
NECK = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'japonica-necks.json')))
rng = np.random.default_rng(7)


def load(path):
    """Largest opaque piece only. Holes stay holes (the gap inside the hanger's V is see-through)."""
    a = np.asarray(Image.open(path).convert('RGBA')).astype(float)
    solid = a[..., 3] > 128
    lab, n = ndi.label(solid)
    big = lab == (ndi.sum(solid, lab, range(1, n + 1)).argmax() + 1)
    a[..., 3] *= ndi.binary_dilation(big, iterations=2)
    return a, a[..., 3] > 128


def wood_top(keep, top):
    w = keep.sum(1)
    r = top + 40
    while w[r] < 80: r += 1
    return r


def stem_x(keep, wt):
    ys, xs = np.nonzero(keep[wt - 30:wt - 6])
    return xs.mean()


def place(rgba, k, ax, ay, cx, cy):
    """Scale rgba by k and put source point (ax, ay) at canvas (cx, cy). Premultiplied resampling."""
    h, w = rgba.shape[:2]
    nw, nh = round(w * k), round(h * k)
    pm = rgba.copy(); pm[..., :3] *= pm[..., 3:4] / 255
    ch = [np.asarray(Image.fromarray(pm[..., c].astype(np.float32), 'F').resize((nw, nh), Image.LANCZOS)) for c in range(4)]
    s = np.stack(ch, -1)
    out = np.zeros((CH, CW, 4))
    ox, oy = round(cx - ax * k), round(cy - ay * k)
    x0, y0 = max(0, ox), max(0, oy)
    x1, y1 = min(CW, ox + nw), min(CH, oy + nh)
    out[y0:y1, x0:x1] = s[y0 - oy:y1 - oy, x0 - ox:x1 - ox]
    a = np.clip(out[..., 3:4], 0, 255)
    out[..., :3] = np.where(a > 0.5, out[..., :3] * 255 / np.maximum(a, 1e-3), 0)
    out[..., 3:4] = a
    return np.clip(out, 0, 255)


def over(dst, src):
    a = src[..., 3:4] / 255; b = dst[..., 3:4] / 255
    oa = a + b * (1 - a)
    rgb = (src[..., :3] * a + dst[..., :3] * b * (1 - a)) / np.maximum(oa, 1e-6)
    return np.concatenate([rgb, oa * 255], -1)


def save(img, name):
    Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), 'RGBA').save(f'{OUT}/{name}.webp', quality=90, method=6)


def chrome_stem(x, y_top, y_bot, r=4.2):
    """A straight chrome rod seen edge-on, with a rounded top: the hook from the side."""
    yy, xx = np.mgrid[0:CH, 0:CW]
    d = np.where(yy < y_top + r, np.hypot(xx - x, yy - (y_top + r)), np.abs(xx - x))
    a = np.clip(r + 0.6 - d, 0, 1) * (yy <= y_bot)
    t = np.clip((xx - x) / r, -1, 1)
    col = np.where((t < -0.25)[..., None], np.array([150, 152, 158.]) + (np.array([245, 246, 248.]) - [150, 152, 158.]) * np.clip((t + 1) / 0.75, 0, 1)[..., None],
                   np.array([245, 246, 248.]) + (np.array([88, 90, 96.]) - [245, 246, 248.]) * np.clip((t + 0.25) / 1.25, 0, 1)[..., None])
    return np.concatenate([col, a[..., None] * 255], -1)


def back_view(rgb, keep, n, front):
    """Print removed, neck opening and front collar replaced by plain back fabric with one collar band.
    Above the back collar only the hanger (wood arch and hook) is left."""
    h, w = keep.shape
    Y, X = np.mgrid[0:h, 0:w]
    plain, _ = plain_back(rgb, keep, n.get('top_frac', 0.15))
    xl, xr, ye, yb = n['xl'], n['xr'], n['ye'], n['yb']
    mx, hw = (xl + xr) / 2, (xr - xl) / 2
    u = np.clip(1 - ((X - mx) / hw) ** 2, 0, 1)
    backline = ye + n.get('dip', 6) * u
    depth = yb + 14 - ye
    ell = ((X - mx) / (hw + 12)) ** 2 + ((Y - ye) / depth) ** 2 <= 1
    keepf = ndi.binary_fill_holes(keep)
    zone = keepf & ell & (Y >= backline - 1)
    # fabric from below the collar moved up over the zone, brightness matched to the shoulders beside it
    shift = int(depth + 30)
    src = np.roll(plain, -shift, axis=0)
    ring = keep & ndi.binary_dilation(zone, iterations=16) & ~ndi.binary_dilation(zone, iterations=5) & (Y > ye)
    gain = plain[ring].mean(0) / np.maximum(src[ring].mean(0), 1)
    soft = ndi.gaussian_filter(zone.astype(float), 4)[..., None]
    out = plain * (1 - soft) + src * gain * soft
    # collar band along the back neckline
    side = ((np.abs(X - xl - 14) < 8) | (np.abs(X - xr + 14) < 8)) & (Y > ye + 6) & (Y < ye + 30) & keep
    ribc = np.median(front[side][:, :3], axis=0)
    t = n.get('band', 0.075 * (xr - xl))
    off = Y - backline
    fade = np.clip((hw + 8 - np.abs(X - mx)) / 18, 0, 1)
    band = (off >= 0) & (off < t) & keepf
    ba = ndi.gaussian_filter(band.astype(float), 1.0) * fade
    bt = np.clip(off / t, 0, 1)
    ribs = 1 + 0.035 * np.sin(X / 2.0)
    noise = ndi.gaussian_filter(rng.normal(0, 1, (h, w)), 0.8) * 2.5
    bandcol = ribc * ((1.04 - 0.12 * bt) * ribs)[..., None] + noise[..., None]
    out = out * (1 - ba[..., None]) + bandcol * ba[..., None]
    under = ndi.gaussian_filter(((off >= t) & (off < t + 9)).astype(float), 2.5) * fade
    out = out * (1 - 0.14 * under[..., None])
    alpha = front[..., 3].copy()
    # above the back collar, between the collar corners, nothing of this photo stays: the standard
    # hanger is drawn behind the shirt instead
    above = (Y < backline + 1) & (np.abs(X - mx) < hw + 16)
    alpha = np.where(above, 0, alpha)
    alpha = np.where(zone | band, np.maximum(alpha, 255 * keepf), alpha)
    return np.concatenate([np.clip(out, 0, 255), alpha[..., None]], -1)


# ---- standard hook, taken from the navy tee so every piece hangs from the same one
navy, nk = load(f"{U}/{FRONTS['navy-tee']}-image.png")
ys, xs = np.nonzero(nk); htop = ys.min(); nwt = wood_top(nk, htop); nsx = stem_x(nk, nwt)
hook = navy.copy(); hook[nwt + 2:, :, 3] = 0
hook[:, :int(nsx - 60), 3] = 0; hook[:, int(nsx + 60):, 3] = 0
Yn = np.arange(navy.shape[0])[:, None]
woodlike = (navy[..., 0] > 110) & (navy[..., 0] > navy[..., 2] + 25)
hanger_std = navy.copy()
hm = ((Yn < nwt + 2) | woodlike) & (Yn < nwt + 260) & nk
hm = ndi.binary_opening(hm, iterations=1) | ((Yn < nwt + 2) & nk)
l3, n3 = ndi.label(hm); hm = l3 == (ndi.sum(hm, l3, range(1, n3 + 1)).argmax() + 1)
hanger_std[..., 3] *= ndi.binary_dilation(hm, iterations=1)
W0 = HOOK_Y + (nwt - htop) * S       # canvas y of every wood top

fronts = {}
info = {}
for slug, uid in list(FRONTS.items()) + [('white-ringer', None)]:
    if uid:
        a, keep = load(f'{U}/{uid}-image.png'); k = S
    else:
        a, keep = load(RING)
        a[..., 3] = ndi.grey_erosion(a[..., 3], size=(2, 2)); keep = a[..., 3] > 128
    ys, xs = np.nonzero(keep); top = ys.min(); hem = ys.max()
    if uid:
        wt = wood_top(keep, top)
    else:
        w = keep.sum(1); wt = top  # hook was cut off above the wood
        while w[wt] < 40: wt += 1
    sx = stem_x(keep, wt) if uid else None
    if not uid:
        r = np.nonzero(keep[wt:wt + 6].any(0))[0]; sx = (r.min() + r.max()) / 2
        # match the navy tee's body width at 70% of the way from wood to hem
        def bodyw(kp, t, b):
            row = kp[int(t + 0.7 * (b - t))]; c = np.nonzero(row)[0]; return c.max() - c.min()
        k = S * bodyw(nk, nwt, np.nonzero(nk)[0].max()) / bodyw(keep, wt, hem)
    # strip the source's own hook, keep everything from the wood down
    body = a.copy(); body[:wt, :, 3] = 0
    f = place(body, k, sx, wt, CW / 2, W0)
    hk = place(hook, S, nsx, nwt, CW / 2, W0 + 1)
    f = over(hk, f)
    fronts[slug] = f
    info[slug] = dict(k=k, sx=sx, wt=wt, hem=hem, a=a, keep=keep)
    if not os.environ.get('SIDES_ONLY'): save(f, f'{slug}-front')
    print(slug, 'k', round(k, 3), 'wood->hem canvas', round((hem - wt) * k))

# ---- backs
for slug, d in ({} if os.environ.get('SIDES_ONLY') else info).items():
    a, keep = d['a'], d['keep']
    if slug == 'olive-hoodie':
        plain, _ = hoodie_plain(a[..., :3], keep)
        b = np.concatenate([plain, a[..., 3:4]], -1)
    else:
        b = back_view(a[..., :3], keep, NECK[slug], a)
    b[:d['wt'], :, 3] = 0
    bb = place(b, d['k'], d['sx'], d['wt'], CW / 2, W0)
    if slug == 'olive-hoodie':
        hk = place(hook, S, nsx, nwt, CW / 2, W0 + 1)
        save(over(hk, bb), f'{slug}-back')
    else:
        if slug == 'white-ringer':
            own = a.copy(); Ya = np.arange(a.shape[0])[:, None]
            om = (a[..., 0] > 110) & (a[..., 0] > a[..., 2] + 25) & (Ya < NECK[slug]['yb']) & keep
            l4, n4 = ndi.label(om); om = l4 == (ndi.sum(om, l4, range(1, n4 + 1)).argmax() + 1)
            own[..., 3] *= om
            hs = over(place(hook, S, nsx, nwt, CW / 2, W0 + 1), place(own, d['k'], d['sx'], d['wt'], CW / 2, W0))
        else:
            hs = place(hanger_std, S, nsx, nwt, CW / 2, W0)
        save(over(hs, bb), f'{slug}-back')

# ---- side views, cut from the full rail photo
lab = np.load(os.path.join(WORK, 'lab.npy'))
rail = np.asarray(Image.open(f'{U}/c5ae4962-image.png').convert('RGBA')).astype(float)
Yr = np.arange(rail.shape[0])[:, None] + np.zeros(rail.shape[1])
for i, slug in enumerate(SIDE_ORDER):
    m = ndi.binary_closing(lab == i + 1, iterations=2) & (rail[..., 3] > 100)
    m[:76] = False
    # thin slivers of the neighbouring shirts along the edges: drop edge pixels that match a neighbour's colour
    chroma = rail[..., :3] / (rail[..., :3].sum(-1, keepdims=True) + 30)
    own = np.median(chroma[ndi.binary_erosion(lab == i + 1, iterations=6)], axis=0)
    di = np.abs(chroma - own).sum(-1)
    edge = m & ~ndi.binary_erosion(m, iterations=9)
    for j in (i, i + 2):
        if 1 <= j <= 9:
            nb = np.median(chroma[ndi.binary_erosion(lab == j, iterations=6)], axis=0)
            if np.abs(nb - own).sum() < 0.06: continue  # same colour family: chroma can't tell them apart
            dj = np.abs(chroma - nb).sum(-1)
            m &= ~(edge & (dj < di - 0.03) & (Yr > 215))
    body = ndi.binary_opening(m, structure=np.ones((11, 11))) | (m & (Yr < 215))
    lb, nb_ = ndi.label(body); body = lb == (ndi.sum(body, lb, range(1, nb_ + 1)).argmax() + 1)
    m = ndi.binary_fill_holes(m & ndi.binary_dilation(body, iterations=2))
    l2, n = ndi.label(m); sz = ndi.sum(m, l2, range(1, n + 1)); m = l2 == (sz.argmax() + 1)
    ys, xs = np.nonzero(m); hem = ys.max()
    w = m.sum(1); wt = 80
    while w[wt] < 16: wt += 1
    r = np.nonzero(m[wt:wt + 4].any(0))[0]; sx = (r.min() + r.max()) / 2
    sd = rail.copy(); sd[..., 3] = np.where(m, rail[..., 3], 0); sd[:wt, :, 3] = 0
    fi = info[slug]
    k = fi['k'] * (fi['hem'] - fi['wt']) / (hem - wt)
    side = place(sd, k, sx, wt, CW / 2, W0)
    side = over(chrome_stem(CW / 2, HOOK_Y, W0 + 4), side)
    save(side, f'{slug}-side')
    print(slug, 'side k', round(k, 3), 'width', round((xs.max() - xs.min()) * k), 'frac', round((xs.max() - xs.min()) * k / CW, 3))
