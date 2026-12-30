"""Step 6. Record an approved script with Sarvam, one clip per line so captions can be timed exactly.

    python3 -m engine.voice ekalavya-thumb --samples girish_en_documentary aditi_en_stories shubh_en_audiobook
    python3 -m engine.voice ekalavya-thumb --speaker aditi_en_stories

Samples go to audio/<id>/samples/. The full recording goes to audio/<id>/<speaker>/ with timings.json and narration.wav.
"""
import argparse
import io
import json
import subprocess
import tempfile
import wave
from pathlib import Path

from .check import HOOKS_FROM, lines_of
from .ingest import ROOT
from .sarvam import Run
from .search import load_topics

GAP = 0.35  # seconds of silence between lines
BEFORE_TEASER = 1.0  # the closing question gets a moment to land
TIGHT_GAP, TIGHT_BEFORE_TEASER = 0.2, 0.6  # the same from episode HOOKS_FROM on, which must stay under 60 seconds
FASTEST = 1.1  # a recording may be sped up by this much to fit; more would sound rushed
# How to spell a name for the voice only; captions keep the script's spelling. Chosen by ear by SB.
SAY = {"Yudhishthira": "Yudhishtira", "Vishvamitra": "Vishwamitra"}
SAMPLE_LINES = ("hook", "beat 2", "closing question")


def spoken(text):
    for name, sound in SAY.items():
        text = text.replace(name, sound)
    return text


def read(data):
    with wave.open(io.BytesIO(data)) as w:
        return w.getparams()[:3], w.readframes(w.getnframes())


def join(clips, gaps=None):
    """Join WAV clips with silence before each one after the first (GAP unless `gaps` says otherwise). Returns (wav bytes, [(start, end) in seconds])."""
    out, times, shape = b"", [], None
    for i, clip in enumerate(clips):
        gap = gaps[i] if gaps else GAP
        this, frames = read(clip)
        shape = shape or this
        if this != shape:
            raise ValueError("Clips have different audio formats")
        rate = shape[2] * shape[0] * shape[1]  # bytes per second
        if out:
            out += b"\0" * (int(gap * shape[2]) * shape[0] * shape[1])
        times.append((round(len(out) / rate, 3), round((len(out) + len(frames)) / rate, 3)))
        out += frames
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(shape[0])
        w.setsampwidth(shape[1])
        w.setframerate(shape[2])
        w.writeframes(out)
    return buf.getvalue(), times


def quicken(data, factor):
    """The same WAV clip, spoken `factor` times as fast, at the same pitch."""
    (channels, _, rate), _ = read(data)
    with tempfile.TemporaryDirectory() as d:
        a, b = Path(d) / "a.wav", Path(d) / "b.wav"
        a.write_bytes(data)
        subprocess.run(["npx", "remotion", "ffmpeg", "-y", "-loglevel", "error", "-i", str(a), "-af", "atempo=%.4f" % factor, "-ar", str(rate), "-ac", str(channels), "-c:a", "pcm_s16le", str(b)],
                       cwd=str(ROOT / "video"), check=True, stdin=subprocess.DEVNULL, capture_output=True)
        return b.read_bytes()


def fit(clips, labels, longest):
    """Bring a recording down to `longest` seconds: shorter pauses first, then slightly faster speech. Returns (clips, gaps)."""
    gaps = [0] + [TIGHT_BEFORE_TEASER if l == "teaser" else TIGHT_GAP for l in labels[1:]]
    speech = sum(b - a for a, b in join(clips)[1])
    factor = speech / (longest - sum(gaps))
    if factor > FASTEST:
        raise ValueError("The recording is too long to fit %.0f seconds. Shorten the script." % longest)
    return [quicken(c, factor) for c in clips] if factor > 1 else clips, gaps


def record(run, lines, speaker, pace, folder, language="en-IN", tight=False, longest=None):
    """Record each line, reusing a clip only if its text, voice and pace are unchanged.

    With `longest`, the clips as recorded are kept in recorded/, and the ones used are made from them to fit that many seconds.
    """
    source = folder / "recorded" if longest else folder
    source.mkdir(parents=True, exist_ok=True)
    done_file = folder / "clips.json"
    done = json.loads(done_file.read_text()) if done_file.exists() else {}
    clips = []
    for i, (label, text, _) in enumerate(lines):
        name, say = "%02d.wav" % i, spoken(text)
        key = [say, speaker, pace]
        if done.get(name) != key or not (source / name).exists():
            (source / name).write_bytes(run.speak(say, speaker, pace, language))
            done[name] = key
            done_file.write_text(json.dumps(done, indent=2))
        clips.append((source / name).read_bytes())
    gap, last = (TIGHT_GAP, TIGHT_BEFORE_TEASER) if tight else (GAP, BEFORE_TEASER)
    gaps = [last if l == "teaser" else gap for l, _, _ in lines]
    wav, times = join(clips, gaps)
    if longest:
        if times[-1][1] > longest:
            clips, gaps = fit(clips, [l for l, _, _ in lines], longest)
            wav, times = join(clips, gaps)
        for i, clip in enumerate(clips):
            (folder / ("%02d.wav" % i)).write_bytes(clip)
    (folder / "narration.wav").write_bytes(wav)
    (folder / "timings.json").write_text(json.dumps([{"line": l, "text": t, "start": a, "end": b} for (l, t, _), (a, b) in zip(lines, times)], indent=2) + "\n")
    return times[-1][1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("topic")
    ap.add_argument("--samples", nargs="+", metavar="SPEAKER")
    ap.add_argument("--speaker")
    ap.add_argument("--pace", type=float, default=1.0)
    ap.add_argument("--cap", type=float, default=2.5, help="most this run may spend, in rupees")
    a = ap.parse_args()
    topic = load_topics()[a.topic]
    if topic["status"] not in ("approved", "rendered"):
        raise SystemExit("%s is '%s'. Only approved scripts are recorded." % (topic["id"], topic["status"]))
    if bool(a.samples) == bool(a.speaker):
        raise SystemExit("Give either --samples or --speaker")
    lines = lines_of(json.loads((ROOT / "episodes" / topic["id"] / "script.json").read_text(encoding="utf-8")))
    folder = ROOT / "audio" / topic["id"]
    run = Run("voice", topic["id"] + (" samples" if a.samples else ""), a.cap)
    try:
        if a.samples:
            (folder / "samples").mkdir(parents=True, exist_ok=True)
            for speaker in a.samples:
                wav, times = join([run.speak(spoken(t), speaker, a.pace) for l, t, _ in lines if l in SAMPLE_LINES])
                (folder / "samples" / (speaker + ".wav")).write_bytes(wav)
                print("%s: %.1f s" % (speaker, times[-1][1]))
        else:
            print("%s: %.1f s" % (a.speaker, record(run, lines, a.speaker, a.pace, folder / a.speaker, tight=topic["series"]["number"] >= HOOKS_FROM)))
    finally:
        run.log()
        print("Rs %.2f" % run.spent)


if __name__ == "__main__":
    main()
