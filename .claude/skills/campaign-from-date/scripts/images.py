"""Design slicing and image export for campaign-from-date.

Usage:
  python images.py slice <design.png> <out_dir> [--height 900] [--overlap 120]
      Cuts a tall design into overlapping horizontal chunks (chunk_01.png, ...) small enough
      to read with full detail. Prints the chunk list with their y ranges.

  python images.py export <map.json> <out_dir> [--quality 90]
      map.json: [{"src": "C:/.../category01.png", "name": "ns20261217_Cat01", "kind": "photo"}, ...]
      kind "photo"  -> <name>.jpg + <name>.webp  (big photo without text, e.g. 610+ px wide)
      kind "detail" -> <name>.png + <name>.webp  (small image, text in the image, fine details)
      Prints one line per written file with its size.
"""
import argparse
import json
import shutil
import sys
from pathlib import Path

from PIL import Image


def slice_design(src, out_dir, height, overlap):
    img = Image.open(src)
    w, h = img.size
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    step = max(1, height - overlap)
    top, n = 0, 0
    while top < h:
        n += 1
        bottom = min(top + height, h)
        name = out / f"chunk_{n:02d}.png"
        img.crop((0, top, w, bottom)).save(name)
        print(f"{name}  y={top}-{bottom}  ({w}x{bottom - top})")
        if bottom == h:
            break
        top += step
    print(f"design {w}x{h}, {n} chunks")


def flatten(img):
    """JPG has no alpha: put transparent pixels on white."""
    if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
        rgba = img.convert("RGBA")
        bg = Image.new("RGB", rgba.size, (255, 255, 255))
        bg.paste(rgba, mask=rgba.split()[-1])
        return bg
    return img.convert("RGB")


def export(map_file, out_dir, quality):
    items = json.loads(Path(map_file).read_text(encoding="utf-8"))
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    names = [i["name"] for i in items]
    dupes = {n for n in names if names.count(n) > 1}
    if dupes:
        sys.exit(f"duplicate names: {sorted(dupes)}")
    for item in items:
        src, name, kind = Path(item["src"]), item["name"], item["kind"]
        img = Image.open(src)
        written = []
        if kind == "photo":
            jpg = out / f"{name}.jpg"
            flatten(img).save(jpg, "JPEG", quality=quality, optimize=True, progressive=True)
            written.append(jpg)
        elif kind == "detail":
            png = out / f"{name}.png"
            if src.suffix.lower() == ".png":
                shutil.copyfile(src, png)
            else:
                img.save(png, "PNG", optimize=True)
            written.append(png)
        else:
            sys.exit(f"{src}: kind must be 'photo' or 'detail', got {kind!r}")
        webp = out / f"{name}.webp"
        img.save(webp, "WEBP", quality=quality, method=6)
        written.append(webp)
        for f in written:
            print(f"{src.name} -> {f.name}  {img.size[0]}x{img.size[1]}  {f.stat().st_size // 1024} KB")


def main():
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("slice")
    s.add_argument("src")
    s.add_argument("out_dir")
    s.add_argument("--height", type=int, default=900)
    s.add_argument("--overlap", type=int, default=120)
    e = sub.add_parser("export")
    e.add_argument("map_file")
    e.add_argument("out_dir")
    e.add_argument("--quality", type=int, default=90)
    a = p.parse_args()
    if a.cmd == "slice":
        slice_design(a.src, a.out_dir, a.height, a.overlap)
    else:
        export(a.map_file, a.out_dir, a.quality)


if __name__ == "__main__":
    main()
