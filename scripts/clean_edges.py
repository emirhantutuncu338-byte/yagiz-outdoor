import glob
import os
import sys

import numpy as np
from PIL import Image

STAMP = ".assets-clean-v4"

if os.path.exists(STAMP):
    sys.exit(0)

for path in sorted(glob.glob("public/products/*.png")):
    im = Image.open(path).convert("RGBA")
    arr = np.asarray(im)
    rgb = arr[:, :, :3].copy()
    alpha = arr[:, :, 3].copy()

    # drop leftover resize ringing outside the silhouette
    alpha[alpha < 6] = 0

    # The low-alpha border pixels were un-matted against white and clipped to
    # black, which shows as a grey halo over the cream background. Bleed the
    # nearest opaque garment colour into them so the fringe blends cleanly.
    filled = alpha >= 230
    for _ in range(48):
        if filled.all():
            break
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            src = np.roll(filled, (dy, dx), axis=(0, 1))
            col = np.roll(rgb, (dy, dx), axis=(0, 1))
            take = (~filled) & src
            rgb[take] = col[take]
            filled |= take

    Image.fromarray(np.dstack([rgb, alpha]), "RGBA").save(path, optimize=True)

with open(STAMP, "w", encoding="utf-8") as stamp:
    stamp.write("cleaned\n")
