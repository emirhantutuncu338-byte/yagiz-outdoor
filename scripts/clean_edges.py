import glob
import os
import sys

import numpy as np
from PIL import Image, ImageFilter

STAMP = ".assets-clean-v3"

if os.path.exists(STAMP):
    sys.exit(0)

for path in sorted(glob.glob("public/products/*.png")):
    im = Image.open(path).convert("RGBA")
    arr = np.asarray(im).astype(np.float32)
    rgb = arr[:, :, :3]
    alpha = arr[:, :, 3].astype(np.uint8).copy()

    # drop the faint resize ringing just outside the silhouette
    alpha[alpha < 14] = 0

    # shave the light rim light so no white fringe remains
    alpha = np.asarray(Image.fromarray(alpha).filter(ImageFilter.MinFilter(5)))

    a = alpha.astype(np.float32) / 255.0
    mask = (a > 0.02) & (a < 0.995)

    # undo the white background mixed into soft edge pixels
    cleaned = np.clip(
        (rgb - (1 - a)[..., None] * 255.0) / np.maximum(a, 1e-3)[..., None],
        0,
        255,
    )
    rgb2 = np.where(mask[..., None], cleaned, rgb).astype(np.uint8)

    Image.fromarray(np.dstack([rgb2, alpha]), "RGBA").save(path, optimize=True)

with open(STAMP, "w", encoding="utf-8") as stamp:
    stamp.write("cleaned\n")
