"""16:10 black-matte covers from real project images (contain, no crop, no names)."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUB = ROOT / "public" / "portfolio"

OUT_NAIVE = PUB / "naive-application" / "cover.png"
SRC_NAIVE = PUB / "naive-application" / "app.png"

OUT_ISP = PUB / "isp" / "cover.png"
SRC_ARCH = PUB / "isp" / "modeling" / "architecture-design.png"
SRC_ER = PUB / "isp" / "modeling" / "er-diagram.png"

W, H = 1600, 1000

MATTE = (7, 7, 13)  # #07070d, matches --bg-0
PAPER = (18, 18, 26)
MUTED = (168, 164, 158)
HAIR = (52, 52, 62)
SOFT = (22, 22, 30)

REGULAR = [
    r"C:\Windows\Fonts\segoeui.ttf",
    r"C:\Windows\Fonts\arial.ttf",
    r"C:\Windows\Fonts\calibri.ttf",
]


def load_font(candidates, size):
    for path in candidates:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def text_size(draw, text, font):
    b = draw.textbbox((0, 0), text, font=font)
    return b[2] - b[0], b[3] - b[1]


def center_text(draw, xy, text, font, fill):
    tw, th = text_size(draw, text, font)
    draw.text((xy[0] - tw / 2, xy[1] - th / 2), text, font=font, fill=fill)


def contain_size(src_size, box_size):
    sw, sh = src_size
    bw, bh = box_size
    scale = min(bw / sw, bh / sh)
    return int(round(sw * scale)), int(round(sh * scale))


def rounded(im, radius):
    im = im.convert("RGBA")
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *im.size), radius=radius, fill=255)
    im.putalpha(mask)
    return im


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
    return canvas, (px, py, px + nw, py + nh)


def save(img, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    out = img.convert("RGB")
    out.save(path, "PNG", optimize=True)
    print(f"wrote {path} {out.size}")


def draw_naive():
    """Full app screenshot, letterboxed on black. Nothing cropped."""
    canvas = Image.new("RGB", (W, H), MATTE)
    src = Image.open(SRC_NAIVE).convert("RGB")
    canvas, _ = paste_contain(canvas, src, (0, 0, W, H))
    save(canvas, OUT_NAIVE)


def panel(draw, box, radius=28, fill=PAPER, outline=HAIR, width=2):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def draw_isp():
    """Architecture + ER, side by side. Skip gantt/team-division (names)."""
    canvas = Image.new("RGB", (W, H), MATTE)
    d = ImageDraw.Draw(canvas)
    f_cap = load_font(REGULAR, 22)

    panel(d, (48, 48, W - 48, H - 48), radius=48, fill=PAPER, outline=None, width=0)

    arch = Image.open(SRC_ARCH).convert("RGB")
    er = Image.open(SRC_ER).convert("RGB")

    pad_x = 88
    gap = 36
    label_h = 36
    inner_w = W - pad_x * 2
    # Leave room inside the paper panel for labels without crowding edges.
    max_h = H - 48 * 2 - 56 - label_h

    aw, ah = arch.size
    ew, eh = er.size
    # Same slot height; widths follow native aspect so nothing is cropped.
    height_for_width = max_h
    arch_w_at_h = height_for_width * (aw / ah)
    er_w_at_h = height_for_width * (ew / eh)
    total_w = arch_w_at_h + er_w_at_h + gap
    if total_w > inner_w:
        scale = inner_w / total_w
        height_for_width *= scale
        arch_w_at_h *= scale
        er_w_at_h *= scale
        total_w = arch_w_at_h + er_w_at_h + gap

    start_x = (W - total_w) / 2
    block_h = height_for_width + label_h
    slot_y0 = (H - block_h) / 2
    slot_y1 = slot_y0 + height_for_width

    arch_box = (start_x, slot_y0, start_x + arch_w_at_h, slot_y1)
    er_box = (start_x + arch_w_at_h + gap, slot_y0, start_x + total_w, slot_y1)

    inset = 14
    panel(d, arch_box, radius=22, fill=SOFT, outline=HAIR, width=2)
    panel(d, er_box, radius=22, fill=SOFT, outline=HAIR, width=2)

    canvas, _ = paste_contain(
        canvas,
        arch,
        (arch_box[0] + inset, arch_box[1] + inset, arch_box[2] - inset, arch_box[3] - inset),
        radius=12,
    )
    canvas, _ = paste_contain(
        canvas,
        er,
        (er_box[0] + inset, er_box[1] + inset, er_box[2] - inset, er_box[3] - inset),
        radius=12,
    )

    d = ImageDraw.Draw(canvas)
    ly = slot_y1 + 8 + label_h / 2
    center_text(d, ((arch_box[0] + arch_box[2]) / 2, ly), "architecture", f_cap, MUTED)
    center_text(d, ((er_box[0] + er_box[2]) / 2, ly), "entities", f_cap, MUTED)

    save(canvas, OUT_ISP)


if __name__ == "__main__":
    draw_naive()
    draw_isp()
