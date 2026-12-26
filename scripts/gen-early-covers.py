"""16:10 black-matte covers for Early work cards.

Eat-What: split the cropped 4:3 two-panel, close the gap, fill height.
Currency / OS: letterbox the real screenshot (no extra chrome crop).
Matte matches the dark portfolio page (--bg-0) so letterboxing is not cream.
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
PUB = ROOT / "public" / "portfolio"

W, H = 1600, 1000
MATTE = (7, 7, 13)  # #07070d


def rounded(im, radius):
    im = im.convert("RGBA")
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *im.size), radius=radius, fill=255)
    im.putalpha(mask)
    return im


def contain_size(src_size, box_size):
    sw, sh = src_size
    bw, bh = box_size
    scale = min(bw / sw, bh / sh)
    return int(round(sw * scale)), int(round(sh * scale))


def paste_contain(canvas, src, box, radius=0):
    x0, y0, x1, y1 = [int(v) for v in box]
    bw, bh = x1 - x0, y1 - y0
    nw, nh = contain_size(src.size, (bw, bh))
    resized = src.resize((nw, nh), Image.Resampling.LANCZOS)
    if radius:
        resized = rounded(resized, radius)
        if canvas.mode != "RGBA":
            canvas = canvas.convert("RGBA")
    px = x0 + (bw - nw) // 2
    py = y0 + (bh - nh) // 2
    if resized.mode == "RGBA":
        canvas.paste(resized, (px, py), resized)
    else:
        canvas.paste(resized, (px, py))
    return canvas


def save(img, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    out = img.convert("RGB")
    out.save(path, "PNG", optimize=True)
    print(f"wrote {path} {out.size}")


def paste_panel(canvas, src, xy, radius=20, shadow=True):
    x, y = xy
    panel = src.convert("RGBA")
    if radius:
        panel = rounded(panel, radius)
    if shadow:
        shadow_im = Image.new("RGBA", (panel.width + 24, panel.height + 24), (0, 0, 0, 0))
        blob = Image.new("L", (panel.width, panel.height), 0)
        ImageDraw.Draw(blob).rounded_rectangle(
            (0, 0, panel.width - 1, panel.height - 1), radius=radius, fill=70
        )
        blob = blob.filter(ImageFilter.GaussianBlur(7))
        shadow_im.paste(blob, (10, 12))
        canvas.paste(shadow_im, (x - 8, y - 6), shadow_im)
    canvas.paste(panel, (x, y), panel)
    return canvas


def draw_eat_what():
    src = Image.open(PUB / "eat-what" / "app-screens.png").convert("RGB")
    # Source is already a cropped 4:3 two-panel. Split on the light gutter
    # (cols ~452-515) and drop the 7px black strip on the left.
    left = src.crop((7, 0, 450, src.height))
    right = src.crop((516, 0, src.width, src.height))

    margin_y = 20
    gap = 24
    max_h = H - margin_y * 2
    scale = max_h / src.height
    lw = int(round(left.width * scale))
    rw = int(round(right.width * scale))
    ph = int(round(src.height * scale))
    left_r = left.resize((lw, ph), Image.Resampling.LANCZOS)
    right_r = right.resize((rw, ph), Image.Resampling.LANCZOS)

    total_w = lw + gap + rw
    x0 = (W - total_w) // 2
    y0 = (H - ph) // 2

    canvas = Image.new("RGBA", (W, H), MATTE + (255,))
    canvas = paste_panel(canvas, left_r, (x0, y0), radius=22)
    canvas = paste_panel(canvas, right_r, (x0 + lw + gap, y0), radius=22)
    save(canvas, PUB / "eat-what" / "cover.png")


def draw_currency():
    src = Image.open(PUB / "currency" / "Currency1.png").convert("RGB")
    # Drop the dark left capture strip so letterboxing stays even.
    src = src.crop((10, 0, src.width, src.height))
    canvas = Image.new("RGB", (W, H), MATTE)
    canvas = paste_contain(canvas, src, (36, 28, W - 36, H - 28), radius=18)
    save(canvas, PUB / "currency" / "cover.png")


def draw_os():
    src = Image.open(PUB / "os" / "OS_1.png").convert("RGB")
    canvas = Image.new("RGB", (W, H), MATTE)
    canvas = paste_contain(canvas, src, (36, 28, W - 36, H - 28), radius=16)
    save(canvas, PUB / "os" / "cover.png")


if __name__ == "__main__":
    draw_eat_what()
    draw_currency()
    draw_os()
