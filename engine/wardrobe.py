"""Make more characters from SB's own sheets: the same drawings with other clothes, hair, skin and ornaments.

    python3 -m engine.wardrobe                    everyone in video/src/Wardrobe.tsx
    python3 -m engine.wardrobe karna krishna      only these

Reads and writes data/cast/ (not in the repo). If SB sends a real sheet for someone made here, put its cut-outs in data/cast/ under the same name and leave that name out from then on.
"""
import json
import re
import shutil
import struct
import sys
import zlib

from .ingest import ROOT
from .render import CAST, VIDEO, add_cast, remotion

POSES = ("front", "turn", "side", "back", "face1", "face2", "face3", "face4")
SIZE = (720, 960)  # bigger than any picture


def looks():
    """name -> base sheet, read from the drawing code."""
    return dict(re.findall(r'^  (\w+): \{ base: "(\w+)"', (VIDEO / "src" / "Wardrobe.tsx").read_text(encoding="utf-8"), re.M))


def png_size(path):
    return struct.unpack(">II", path.read_bytes()[16:24])


def trim(src, dst, w, h):
    """Keep the top left w x h of an RGBA picture."""
    data, i, raw, (W, H) = src.read_bytes(), 8, b"", png_size(src)
    if data[24:26] != b"\x08\x06":
        raise SystemExit("%s has no transparency" % src.name)
    while i < len(data):
        n, kind = struct.unpack(">I4s", data[i:i + 8])
        raw += data[i + 8:i + 8 + n] if kind == b"IDAT" else b""
        i += 12 + n
    raw, step = zlib.decompress(raw), W * 4 + 1
    # Every filter only looks left and up, so the left part of each of the first h rows can be kept as it is.
    rows = b"".join(raw[y * step:y * step + 1 + w * 4] for y in range(h))
    chunk = lambda t, b: struct.pack(">I", len(b)) + t + b + struct.pack(">I", zlib.crc32(t + b))
    dst.write_bytes(data[:8] + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(rows, 6)) + chunk(b"IEND", b""))


def main():
    known = looks()
    names = sys.argv[1:] or list(known)
    knots = re.findall(r'^  (\w+): \{.*(?:cap: "knot"|Feather)', (VIDEO / "src" / "Wardrobe.tsx").read_text(encoding="utf-8"), re.M)
    veiled = re.findall(r'^  (\w+): \{.*cap: "veil"', (VIDEO / "src" / "Wardrobe.tsx").read_text(encoding="utf-8"), re.M)
    jobs = []
    for n in names:
        for p in POSES:
            w, h = png_size(CAST / ("%s-%s.png" % (known[n], p)))
            jobs.append({"name": n, "base": known[n], "pose": p, "w": w, "h": h, "top": 40 if p.startswith("face") and n in knots else 0,  # room for a topknot or a feather
                         "side": 130 if p.startswith("face") and n in veiled else 0})  # and for a veil over the shoulders
    work = ROOT / "data" / "render" / "wardrobe"
    shutil.rmtree(work, ignore_errors=True)
    work.mkdir(parents=True)
    add_cast(work)
    (work / "props.json").write_text(json.dumps({"jobs": jobs}))
    remotion("render", "src/index.ts", "Wardrobe", work / "out", "--sequence", "--image-format=png", "--props=%s" % (work / "props.json"), "--public-dir=%s" % work, "--gl=angle")
    made = sorted((work / "out").glob("*.png"), key=lambda f: int(re.findall(r"\d+", f.stem)[-1]))
    if len(made) != len(jobs):
        raise SystemExit("%d pictures came back, not %d" % (len(made), len(jobs)))
    for f, j in zip(made, jobs):
        trim(f, CAST / ("%s-%s.png" % (j["name"], j["pose"])), j["w"] + 2 * j["side"], j["h"] + j["top"])
    print("%d pictures of %s" % (len(jobs), ", ".join(names)))


if __name__ == "__main__":
    main()
