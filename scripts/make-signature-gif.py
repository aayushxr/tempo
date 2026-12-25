"""Builds public/signature/natour-watch-1.gif, the moving picture in the team's email signatures.

The sensor turns once, then rests with its light blinking. The first frame is the finished picture, because
Outlook on Windows shows only that one. Mail apps keep pictures for long: after a change, raise the number in the
file name here and in src/lib/signature.ts.  Run: python3 scripts/make-signature-gif.py
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SIZE, SENSOR, FRAMES = 248, 176, 90
body = Image.open(ROOT / "public/photos/sensor-plain.webp").convert("RGBA")
light = Image.open(ROOT / "public/photos/sensor-plain-led.webp").convert("RGBA")
CELL = body.height


def frame(i: int, lit: bool) -> Image.Image:
    box = (i * CELL, 0, (i + 1) * CELL, CELL)
    out = Image.new("RGBA", (SIZE, SIZE), "#22104f")
    at = ((SIZE - SENSOR) // 2,) * 2
    for strip in (body, light) if lit else (body,):
        cell = strip.crop(box).resize((SENSOR, SENSOR), Image.LANCZOS)
        out.alpha_composite(cell, at)
    return out.convert("RGB")


shots = [(0, True, 1400), (0, False, 500), (0, True, 1400), (0, False, 500), (0, True, 900)]
shots += [(i, True, 60) for i in range(2, FRAMES, 2)]
images = [frame(i, lit) for i, lit, _ in shots]
# One palette for every frame, so colours don't flicker.
sheet = Image.new("RGB", (SIZE * 4, SIZE))
for n, i in enumerate((0, 15, 45, 75)):
    sheet.paste(frame(i, True), (n * SIZE, 0))
palette = sheet.quantize(96)
images = [im.quantize(palette=palette, dither=Image.Dither.NONE) for im in images]
out = ROOT / "public/signature/natour-watch-1.gif"
out.parent.mkdir(exist_ok=True)
images[0].save(out, save_all=True, append_images=images[1:], duration=[ms for *_, ms in shots], loop=0, optimize=True)
print(out, out.stat().st_size // 1024, "KB")
