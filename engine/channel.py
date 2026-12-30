"""Make each language's channel kit from channel/kit.json: profile pictures, banner, watermark and a page of words to paste.

    python3 -m engine.channel            all languages
    python3 -m engine.channel te kn      only these

Needs the cut-out characters in data/cast/ and SB's logo in data/brand/logo.jpeg (neither is in the repo). Writes out/channel-kit/<Language>/.
Sizes from YouTube Help, read 2026-12-30: https://support.google.com/youtube/answer/10456525
"""
import json
import shutil
import subprocess
import sys

from .ingest import ROOT
from .render import add_cast, remotion

KIT, WORK, OUT = ROOT / "channel" / "kit.json", ROOT / "data" / "render" / "channel", ROOT / "out" / "channel-kit"
LIMITS = {"profile": 15e6, "profile in its own script": 15e6, "banner": 6e6, "watermark": 1e6}  # bytes


def bios(k):
    """Short bios. Instagram allows 150 characters and TikTok 80, as far as we know."""
    return {"instagram": "\n".join((k["tagline"], k["sub"], k["daily"])), "tiktok": "%s %s" % (k["tagline"], k["daily"])}


def page(k):
    b = bios(k)
    return "\n\n".join(["# %s channel" % k["language"],
                        "## Channel name\n%s" % k["channel_name"],
                        "## Handle (check that it is free)\n@%s" % k["handle"],
                        "## Tagline\n%s" % k["tagline"],
                        "## YouTube description\n%s" % "\n\n".join(k["description"]),
                        "## Instagram bio\n%s" % b["instagram"],
                        "## TikTok bio\n%s" % b["tiktok"],
                        "## Pinned comment for every video\n%s" % k["pinned_comment"],
                        "## Playlists\n%s" % "\n".join(k["playlists"]),
                        "## Hashtags\n%s" % k["hashtags"]]) + "\n"


def make(lang, k):
    out, props = OUT / k["language"], WORK / (lang + ".json")
    out.mkdir(parents=True, exist_ok=True)
    add_cast(WORK)
    shutil.copy(ROOT / "data" / "brand" / "logo.jpeg", WORK)
    props.write_text(json.dumps({"lang": lang, **{x: k[x] for x in ("word", "caps", "series", "tagline", "sub")}}), encoding="utf-8")
    common = ["--props=%s" % props, "--public-dir=%s" % WORK, "--gl=angle"]
    files = {"profile": out / "profile-picture.png", "banner": out / "youtube-banner.jpg", "watermark": out / "video-watermark.png"}
    remotion("still", "src/index.ts", "Profile", files["profile"], *common)
    if lang != "en":  # a second logo, with the language's name in its own script
        native = WORK / (lang + "-own-script.json")
        native.write_text(json.dumps({**json.loads(props.read_text(encoding="utf-8")), "caps": None}), encoding="utf-8")
        files["profile in its own script"] = out / "profile-picture-own-script.png"
        remotion("still", "src/index.ts", "Profile", files["profile in its own script"], "--props=%s" % native, *common[1:])
    remotion("still", "src/index.ts", "Banner", files["banner"], "--image-format=jpeg", "--jpeg-quality=92", *common)
    subprocess.run(["sips", "-z", "300", "300", str(files["profile"]), "--out", str(files["watermark"])], check=True, stdout=subprocess.DEVNULL)
    (out / "words-to-paste.md").write_text(page(k), encoding="utf-8")
    for name, f in files.items():
        if f.stat().st_size > LIMITS[name]:
            raise SystemExit("%s is too big for YouTube: %d bytes" % (f.name, f.stat().st_size))
    print("%s: %s" % (k["language"], ", ".join("%s %d KB" % (f.name, f.stat().st_size // 1000) for f in files.values())))


def main():
    kit = json.loads(KIT.read_text(encoding="utf-8"))
    for lang in sys.argv[1:] or kit:
        make(lang, kit[lang])


if __name__ == "__main__":
    main()
