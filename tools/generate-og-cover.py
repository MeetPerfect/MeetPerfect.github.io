"""Generate the 1200x630 Open Graph cover image for the blog.

Usage: python3 tools/generate-og-cover.py
Requires: Pillow (python3 -m pip install pillow)
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "source" / "images" / "og-cover.png"

WIDTH, HEIGHT = 1200, 630
TOP = (38, 57, 74)      # #26394a
BOTTOM = (53, 111, 108)  # #356f6c
ACCENT = (145, 201, 193)  # #91c9c1

FONT_REGULAR = r"C:\Windows\Fonts\msyh.ttc"
FONT_BOLD = r"C:\Windows\Fonts\msyhbd.ttc"


def font(path, size):
    return ImageFont.truetype(path, size, index=0)


def main():
    image = Image.new("RGB", (WIDTH, HEIGHT), TOP)
    draw = ImageDraw.Draw(image)

    for y in range(HEIGHT):
        ratio = y / (HEIGHT - 1)
        color = tuple(int(TOP[i] + (BOTTOM[i] - TOP[i]) * ratio) for i in range(3))
        draw.line([(0, y), (WIDTH, y)], fill=color)

    overlay = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    shapes = ImageDraw.Draw(overlay)
    for radius, alpha in ((250, 26), (185, 34), (120, 42)):
        shapes.ellipse(
            (930 - radius, 315 - radius, 930 + radius, 315 + radius),
            outline=(255, 255, 255, alpha),
            width=2,
        )
    shapes.ellipse((916, 301, 944, 329), fill=(*ACCENT, 70))
    image = Image.alpha_composite(image.convert("RGBA"), overlay).convert("RGB")
    draw = ImageDraw.Draw(image)

    draw.text((80, 96), "MEETPERFECT  /  BLOG", font=font(FONT_REGULAR, 24), fill=(*ACCENT,))
    draw.text((76, 178), "记录学习与思考", font=font(FONT_BOLD, 82), fill=(255, 255, 255))
    draw.rectangle([(82, 302), (172, 308)], fill=ACCENT)
    draw.text(
        (80, 348),
        "Java · Spring · 后端开发笔记",
        font=font(FONT_REGULAR, 34),
        fill=(235, 245, 245),
    )
    draw.text(
        (80, 534),
        "meetperfect.github.io",
        font=font(FONT_REGULAR, 22),
        fill=(206, 224, 222),
    )

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    image.save(OUTPUT, "PNG", optimize=True)
    print(f"Wrote {OUTPUT.relative_to(ROOT)} ({image.size[0]}x{image.size[1]})")


if __name__ == "__main__":
    main()
