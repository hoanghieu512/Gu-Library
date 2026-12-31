#!/usr/bin/env python3
import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

SCALE = 3
SHADOW = (60, 35, 10)
SHELF_PIECE_MAX_H = 158
SHADOW_PAD = 5 * SCALE


def resize(im, width):
    if width >= im.width:
        return im
    height = round(im.height * width / im.width)
    px = np.asarray(im).astype(np.float32)
    px[..., :3] *= px[..., 3:] / 255
    bands = [Image.fromarray(px[..., i]).resize((width, height), Image.LANCZOS) for i in range(4)]
    out = np.dstack([np.asarray(b) for b in bands])
    out[..., :3] /= np.clip(out[..., 3:], 1e-3, 255) / 255
    return Image.fromarray(np.clip(out, 0, 255).round().astype(np.uint8), "RGBA")


def ground(canvas, center_x, floor, width, opacity=0.4):
    layer = Image.new("RGBA", canvas.size, SHADOW + (0,))
    half_h = min(9, max(6, width // 26))
    box = (center_x - width // 2, floor - 2 * half_h, center_x + width // 2, floor)
    ImageDraw.Draw(layer).ellipse(box, fill=SHADOW + (round(255 * opacity),))
    canvas.alpha_composite(layer.filter(ImageFilter.GaussianBlur(half_h * 0.45)))


def standing(im, width, shadow=0.9):
    piece = resize(im, width)
    canvas = Image.new("RGBA", (piece.width, piece.height + SHADOW_PAD))
    ground(canvas, piece.width // 2, piece.height + 3, round(piece.width * shadow))
    canvas.alpha_composite(piece)
    return canvas


def scene(vase, melon):
    width = 158 * SCALE
    branch = resize(vase, width)
    fruit = resize(melon, 64 * SCALE)
    canvas = Image.new("RGBA", (width, branch.height + SHADOW_PAD))
    floor = branch.height + 3
    ground(canvas, round(width * 0.78), floor, 32 * SCALE)
    ground(canvas, fruit.width * 55 // 100, floor, 54 * SCALE)
    canvas.alpha_composite(branch)
    canvas.alpha_composite(fruit, (0, branch.height - fruit.height))
    return canvas


def goat_under_crackers(goat, crackers):
    animal = resize(goat, 37 * SCALE)
    string = resize(crackers, 20 * SCALE)
    floor = SHELF_PIECE_MAX_H * SCALE
    canvas = Image.new("RGBA", (animal.width, floor + SHADOW_PAD))
    canvas.alpha_composite(string, ((canvas.width - string.width) // 2, 0))
    ground(canvas, canvas.width // 2, floor + 3, round(animal.width * 0.95))
    canvas.alpha_composite(animal, (0, floor - animal.height))
    return canvas


PETAL_SPOTS = [
    ("p1", 4, 30, 20), ("p5", 34, 12, 17), ("flower", 58, 16, 30), ("p3", 40, 48, 15), ("p2", 98, 50, 22),
    ("p11", 150, 30, 18), ("p6", 176, 54, 18), ("p4", 206, 28, 15), ("flower", 226, 20, 27), ("p7", 262, 46, 20),
    ("p5", 272, 8, 17), ("p1", 298, 32, 20),
]


def petals(pieces):
    canvas = Image.new("RGBA", (320 * SCALE, 78 * SCALE))
    for name, x, y, width in PETAL_SPOTS:
        canvas.alpha_composite(resize(pieces[name], width * SCALE), (x * SCALE, y * SCALE))
    return canvas


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--src", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    src = {f.stem: Image.open(f).convert("RGBA") for f in args.src.glob("*.png")}
    art = {
        "branch": resize(ImageOps.mirror(src["branch"]), 150 * SCALE),
        "tag": resize(src["tet"], 26 * SCALE),
        "scene": scene(src["vase"], src["dua"]),
        "melon": standing(src["dua"], 64 * SCALE),
        "goat": goat_under_crackers(src["goat"], src["crackers"]),
        "lantern-small": resize(src["lantern2"], 37 * SCALE),
        "lantern-large": resize(src["lantern"], 62 * SCALE),
        "books": standing(src["books"], 135 * SCALE),
        "tea": standing(src["tea"], 165 * SCALE),
        "panda": standing(src["panda"], 192 * SCALE, shadow=0.7),
        "scroll-left": resize(src["scroll1"], 69 * SCALE),
        "scroll-right": resize(src["scroll2"], 64 * SCALE),
        "petals": petals(src),
        "envelopes": resize(src["lixi"], 43 * SCALE),
    }
    args.out.mkdir(parents=True, exist_ok=True)
    for name, im in art.items():
        path = args.out / f"{name}.webp"
        im.save(path, quality=88, alpha_quality=95, method=6)
        print(f"{name:14} {im.width:4} x {im.height:4} {path.stat().st_size:7}")


if __name__ == "__main__":
    main()
