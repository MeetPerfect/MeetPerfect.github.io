"""Compress the site's raster assets to sensible display sizes.

Usage: python3 tools/optimize-images.py
Requires: Pillow (python3 -m pip install pillow)
"""

from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent


def size_kb(path):
    return path.stat().st_size / 1024


def report(path, before):
    print(f"{path.relative_to(ROOT)}: {before:.0f} KB -> {size_kb(path):.0f} KB")


def save_png(image, path, **options):
    before = size_kb(path)
    image.save(path, "PNG", optimize=True, **options)
    report(path, before)


def main():
    avatar = ROOT / "source" / "avatar" / "avatar.png"
    image = Image.open(avatar).convert("RGB")
    image = image.resize((400, 400), Image.LANCZOS)
    save_png(image, avatar, compress_level=9)

    cover = ROOT / "source" / "images" / "og-cover.png"
    image = Image.open(cover)
    if image.mode == "RGBA":
        image = image.convert("RGB")
    image = image.quantize(colors=256, method=Image.MEDIANCUT, dither=Image.NONE)
    save_png(image, cover, compress_level=9)

    for name, edge in (("favicon-32x32.png", 32), ("favicon-16x16.png", 16)):
        path = ROOT / "source" / name
        image = Image.open(path).convert("RGB").resize((edge, edge), Image.LANCZOS)
        save_png(image, path, compress_level=9)

    ico = ROOT / "source" / "favicon.ico"
    before = size_kb(ico)
    image = Image.open(ROOT / "source" / "favicon-32x32.png").convert("RGB")
    image.save(ico, sizes=[(16, 16), (32, 32), (48, 48)])
    report(ico, before)


if __name__ == "__main__":
    main()
