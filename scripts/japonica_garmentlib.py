import numpy as np
from PIL import Image
from scipy import ndimage as ndi

def clean(a):
    """Keep the garment only: drop stray specks and fill pinholes in the alpha."""
    solid = a[..., 3] > 128
    lab, n = ndi.label(solid)
    sizes = ndi.sum(solid, lab, range(1, n + 1))
    keep = lab == (sizes.argmax() + 1)
    keep = ndi.binary_fill_holes(keep)
    near = ndi.binary_dilation(keep, iterations=3)
    alpha = np.where(near, a[..., 3], 0)
    alpha = np.where(keep, np.maximum(alpha, 255 * keep), alpha)
    return np.dstack([a[..., :3], alpha]).astype(np.uint8), keep


def normconv(rgb, ok, sigma):
    wgt = ndi.gaussian_filter(ok.astype(float), sigma)
    out = np.stack([ndi.gaussian_filter(rgb[..., c] * ok, sigma) for c in range(3)], -1)
    return out / np.maximum(wgt, 1e-4)[..., None]


def plain_back(rgb, keep, top_frac=0.15):
    """Remove the print: fill it with the surrounding fabric shading plus matching grain."""
    h, w = keep.shape
    rows = np.where(keep.any(1))[0]
    top, bot = rows[0], rows[-1]
    yy = np.arange(h)[:, None]
    xx = np.arange(w)[None, :]
    cols = np.where(keep.any(0))[0]
    core = ndi.binary_erosion(keep, iterations=40) & (xx > cols[0] + 0.2 * (cols[-1] - cols[0])) & (xx < cols[0] + 0.8 * (cols[-1] - cols[0])) & (yy > top + top_frac * (bot - top)) & (yy < top + 0.8 * (bot - top))
    px = rgb[ndi.binary_erosion(keep, iterations=20)]
    q = (px // 8).astype(int)
    vals, counts = np.unique(q, axis=0, return_counts=True)
    mode = (vals[counts.argmax()] * 8 + 4).astype(float)
    mask = core & (np.abs(rgb - mode).sum(-1) > 60)
    for _ in range(2):
        grown = ndi.binary_dilation(mask, iterations=8)
        low = normconv(rgb, keep & ~grown & (np.abs(rgb - mode).sum(-1) < 90), 22)
        mask = core & (np.abs(rgb - low).sum(-1) > 30)
        mask = ndi.binary_closing(mask, iterations=4)
        lab, n = ndi.label(mask)
        if n:
            sizes = ndi.sum(mask, lab, range(1, n + 1))
            mask = np.isin(lab, np.where(sizes > 200)[0] + 1)
    mask = ndi.binary_dilation(mask, iterations=6) & keep
    if not mask.any():
        return rgb, mask
    fabric = keep & ~mask & (np.abs(rgb - mode).sum(-1) < 90)
    low = normconv(rgb, fabric, 22)
    hf = rgb - np.stack([ndi.gaussian_filter(rgb[..., c], 2) for c in range(3)], -1)
    ref = keep & ~ndi.binary_dilation(mask, iterations=10) & core
    sd = hf[ref].std() if ref.any() else 2.0
    rng = np.random.default_rng(3)
    n = ndi.gaussian_filter(rng.normal(0, 1, (h, w)), 0.8)
    n = n / n.std() * sd
    fill = low + n[..., None]
    soft = ndi.gaussian_filter(mask.astype(float), 2.5)[..., None]
    out = rgb * (1 - soft) + fill * soft
    return np.clip(out, 0, 255), mask


def hoodie_plain(rgb, keep):
    """Hoodie back print (thin charcoal lines in a box below the hood): fill only the ink, keep the hood."""
    h, w = keep.shape
    lum = rgb.mean(-1)
    Y, X = np.mgrid[0:h, 0:w]
    zone = keep & (Y > 530) & (X > 290) & (X < 800)
    zone &= Y < 840
    med = np.median(lum[zone])
    okb = keep & (lum > med - 18)
    bg = ndi.gaussian_filter(lum * okb, 30) / np.maximum(ndi.gaussian_filter(okb.astype(float), 30), 1e-4)
    ink = zone & (lum < bg - 11)
    lab, n = ndi.label(ink); sz = ndi.sum(ink, lab, range(1, n + 1))
    ink = np.isin(lab, np.nonzero(sz > 15)[0] + 1)
    rows = np.nonzero(ink.sum(1) > 4)[0]
    ink = ndi.binary_dilation(ink, iterations=3) & zone
    ok = keep & ~ink
    out = rgb.copy(); filled = ink.copy()
    hf = rgb - np.stack([ndi.gaussian_filter(rgb[..., c], 2) for c in range(3)], -1)
    sd = hf[keep & ~ndi.binary_dilation(ink, iterations=6) & zone].std()
    for sig in (3, 6, 12, 24, 48, 96):
        wgt = ndi.gaussian_filter(ok.astype(float), sig)
        fill = np.stack([ndi.gaussian_filter(rgb[..., c] * ok, sig) for c in range(3)], -1) / np.maximum(wgt, 1e-4)[..., None]
        sel = ink & ((wgt > 0.25) | (sig == 96))
        out[sel] = fill[sel]
        ok = ok | sel; ink = ink & ~sel
        rgb = out
    n = ndi.gaussian_filter(np.random.default_rng(1).normal(0, 1, (h, w)), 0.8); n = n / n.std() * sd
    soft = ndi.gaussian_filter(filled.astype(float), 1.5)
    out = out + (n * soft)[..., None]
    return np.clip(out, 0, 255), rows
