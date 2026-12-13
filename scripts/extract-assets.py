#!/usr/bin/env python3
"""
Re-create the PDF-derived artwork in public/assets from the invitation PDF.

Requires: poppler-utils (pdfimages) and Pillow.
Usage:    python3 scripts/extract-assets.py "path/to/Wedding_Invite_Final.pdf"

Image order in Wedding_Invite_Final.pdf (`pdfimages -list`):
  2/3  monogram + wreath (RGB + soft mask)      -> logo.webp
  4/5  Sangeet illustration (RGB + soft mask)   -> scene-sangeet.webp
  10   Reception illustration (no mask)         -> scene-reception.webp (edges feathered)
Re-check the indices if the PDF is re-exported.

The hanging vine (vine.webp) and falling petals (petal1-3.webp, flower.webp) come from the
separately supplied artwork, not the PDF; see public/assets/README.md.
"""
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

if len(sys.argv) != 2:
    sys.exit(__doc__)

pdf = Path(sys.argv[1])
out = Path(__file__).resolve().parent.parent / "public" / "assets"
out.mkdir(parents=True, exist_ok=True)

with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(["pdfimages", "-png", str(pdf), f"{tmp}/im"], check=True)

    def rgba(rgb_idx: int, mask_idx: int) -> Image.Image:
        im = Image.open(f"{tmp}/im-{rgb_idx:03d}.png").convert("RGB")
        im.putalpha(Image.open(f"{tmp}/im-{mask_idx:03d}.png").convert("L"))
        return im

    rgba(2, 3).save(out / "logo.webp", quality=92, method=6)

    sangeet = rgba(4, 5)
    sangeet.thumbnail((1100, 1100))
    sangeet.save(out / "scene-sangeet.webp", quality=88, method=6)

    rec = Image.open(f"{tmp}/im-010.png").convert("RGB")
    w, h = rec.size
    pad = int(min(w, h) * 0.06)
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rectangle([pad, pad, w - pad, h - pad], fill=255)
    rec.putalpha(mask.filter(ImageFilter.GaussianBlur(pad * 0.8)))
    rec.thumbnail((900, 900))
    rec.save(out / "scene-reception.webp", quality=86, method=6)

print("Wrote artwork to", out)
