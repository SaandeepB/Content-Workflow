"""Step 7. Render an approved, recorded episode to a 1080x1920 MP4.

    python3 -m engine.render ekalavya-thumb --speaker girish_en_documentary            full video
    python3 -m engine.render ekalavya-thumb --speaker girish_en_documentary --stills   one picture per scene
    python3 -m engine.render kumbhakarna-fights --speaker girish_en_documentary --opening   the first 3 seconds, for approval
    python3 -m engine.render ekalavya-thumb --speaker girish_en_documentary --lang hi --voice anand_hi_documentary   another language, art re-timed from the English

Images: put 0-hook.jpg, 1-beat.jpg ... 8-question.jpg (or .png, .webp) in episodes/<id>/images/.
A scene without an image uses the placeholder art. The final audio is set to -14 LUFS.
Characters: a topic with "art" uses SB's own cut-out pictures, kept in data/cast/ and not in the repo.
"""
import argparse
import array
import json
import math
import random
import re
import shutil
import subprocess
import wave
from itertools import combinations

from .ingest import ROOT
from .search import load_topics
from .translate import LANGUAGES

VIDEO = ROOT / "video"
CAST = ROOT / "data" / "cast"
TAIL = 2.0  # seconds the last line stays up after the voice ends
TAIL_TEASER = 1.5  # the same, when the last line is a teaser
MAX_SECONDS = 74.8  # a long voice gets a shorter ending, so the finished file stays under 75 seconds
MAX_CAPTION = 34  # characters
SENTENCE = r"[^.?!\u0964]+[.?!\u0964]+"  # the last mark is the Hindi full stop


def pauses(path):
    """Silences inside a clip as (length, start, end) in seconds."""
    with wave.open(str(path)) as w:
        rate, data = w.getframerate(), array.array("h", w.readframes(w.getnframes()))
    step = rate // 100
    quiet = [max(map(abs, data[i:i + step])) < 500 for i in range(0, len(data) - step, step)]
    out, start = [], None
    for i, q in enumerate(quiet + [False]):
        if q and start is None:
            start = i
        elif not q and start is not None:
            if start > 0 and i < len(quiet) and i - start >= 12:
                out.append(((i - start) / 100, start / 100, i / 100))
            start = None
    return out


def split_evenly(words, n, limit):
    """The most even way to cut words into n captions; one more caption if that is still too long."""
    ways = [[" ".join(words[a:b]) for a, b in zip((0,) + cut, cut + (len(words),))] for cut in combinations(range(1, len(words)), n - 1)]
    best = min(ways, key=lambda w: sum(len(x) ** 2 for x in w))
    return best if max(map(len, best)) <= limit + 4 or n >= len(words) else split_evenly(words, n + 1, limit)


def phrases(sentence, limit=MAX_CAPTION):
    """Cut a sentence into short captions, at commas and colons first, then evenly between words."""
    out = []
    for part in re.findall(r"[^,:;]+[,:;]?", sentence):
        part = part.strip()
        if out and len(out[-1]) + 1 + len(part) <= limit:
            out[-1] += " " + part
            continue
        out += split_evenly(part.split(), -(-len(part) // limit), limit)
    return out


def breaks(text):
    """Places a speaker may pause: (where the next word starts, 1 for a sentence end or 0.5 for a comma)."""
    return [(m.end() + 1, 1.0 if m.group()[0] in ".?!\u0964" else 0.5) for m in re.finditer(r"[.?!,:;\u0964]+(?=\s)", text)]


def anchor(text, length, gaps):
    """Match pauses to punctuation, in order. Returns [(characters, seconds)] fixed points for the caption clock.

    Dynamic programming: a match earns the pause's length, and every stretch of speech between two matches loses for
    being faster or slower than the clip's average pace.
    """
    marks, pace = breaks(text), (length - sum(g[0] for g in gaps)) / len(text)  # seconds per character

    def stretch(c0, t0, g0, c1, t1, g1):
        """How far the speech between two fixed points is from the average pace, not counting pauses inside it."""
        return abs(t1 - t0 - sum(g[0] for g in gaps[g0 + 1:g1]) - (c1 - c0) * pace)

    best = {(-1, -1): (0, 0, 0.0, [])}  # (mark, gap) -> score, characters, seconds, path
    for m, (chars, weight) in enumerate(marks):
        for g, (size, quiet, resume) in enumerate(gaps):
            ways = [(score + weight * (1.2 + min(size, 0.8)) - stretch(c, t, g0, chars, quiet, g), chars, resume, path + [(chars, resume)])
                    for (m0, g0), (score, c, t, path) in best.items() if m0 < m and g0 < g]
            best[m, g] = max(ways, key=lambda w: w[0])
    return max(best.items(), key=lambda b: b[1][0] - stretch(b[1][1], b[1][2], b[0][1], len(text), length, len(gaps)))[1][3]


def captions(text, start, end, gaps):
    """Time captions against the real pauses; between two pauses, words are spread by length."""
    points = [(0, 0.0)] + anchor(text, end - start, gaps) + [(len(text), end - start)]

    def clock(chars):
        for (c0, t0), (c1, t1) in zip(points, points[1:]):
            if chars <= c1:
                return start + t0 + (t1 - t0) * (chars - c0) / (c1 - c0)

    out, pos = [], 0
    for sentence in re.findall(SENTENCE, text):
        for p in phrases(sentence.strip()):
            pos = text.index(p, pos)
            out.append({"text": p, "start": round(clock(pos), 3)})
            pos += len(p)
    for c, following in zip(out, out[1:] + [{"start": round(end, 3)}]):
        c["end"] = following["start"]
    return out


def sentence_starts(text, length, gaps):
    """Seconds into the clip at which each sentence begins, then where the clip ends."""
    points, out, pos = [(0, 0.0)] + anchor(text, length, gaps) + [(len(text), length)], [], 0
    for s in re.findall(SENTENCE, text):
        pos = text.index(s.strip(), pos)
        out.append(next(t0 + (t1 - t0) * (pos - c0) / (c1 - c0) for (c0, t0), (c1, t1) in zip(points, points[1:]) if pos <= c1))
        pos += len(s.strip())
    return out + [length]


def retime(props, voice, english):
    """Give every scene a clock from the translation's seconds to the English seconds its art was drawn for."""
    starts = lambda folder: [sentence_starts(l["text"], l["end"] - l["start"], pauses(folder / ("%02d.wav" % i))) for i, l in enumerate(json.loads((folder / "timings.json").read_text()))]
    for scene, here, there in zip(props["scenes"], starts(voice), starts(english)):
        if len(here) != len(there):
            raise ValueError("%s does not have the same number of sentences in both languages" % scene["line"])
        scene["clock"] = [[round(a, 3), round(b, 3)] for a, b in zip(here, there)]


def drum(path, beats=((0, 0.6), (20 / 30, 0.34), (40 / 30, 0.34)), rate=44100):
    """Our own drum: a low skin that drops in pitch, and the tap of the stick. `beats` is (second, loudness)."""
    out, noise = [0.0] * int(rate * (beats[-1][0] + 0.7)), random.Random(1)
    for at, loud in beats:
        phase = 0.0
        for i in range(int(rate * 0.7)):
            t = i / rate
            phase += 2 * math.pi * (68 + 90 * math.exp(-26 * t)) / rate
            out[int(at * rate) + i - (1 if at else 0)] += loud * (math.sin(phase) * math.exp(-7 * t) + 0.35 * noise.uniform(-1, 1) * math.exp(-85 * t))
    save(path, out, rate)


def bell(path, at=0.0, loud=0.3, rate=44100):
    """Our own temple bell: one strike, whose high notes die away first."""
    notes = ((0.5, 0.5, 1.1), (1, 1, 1.5), (1.19, 0.5, 2.0), (1.5, 0.35, 2.6), (2, 0.6, 2.8), (2.74, 0.3, 4.0), (3.76, 0.2, 6.0), (5.2, 0.12, 9.0))  # pitch, loudness, how fast it fades
    out, total = [0.0] * int(rate * (at + 3.0)), sum(n[1] for n in notes)
    for i in range(int(rate * 3.0)):
        t = i / rate
        out[int(at * rate) + i] = loud * min(1, t / 0.002) * min(1, (3.0 - t) / 0.3) * sum(l * math.sin(2 * math.pi * 523 * k * t) * math.exp(-d * t) for k, l, d in notes) / total * 2
    save(path, out, rate)


def save(path, samples, rate):
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(array.array("h", (int(32000 * max(-1, min(1, x))) for x in samples)).tobytes())


SOUNDS = {"drum": drum, "bell": bell}  # first_sound in topics.json


def image_name(i, line):
    return "%d-%s" % (i, {"hook": "hook", "closing question": "question", "teaser": "teaser"}.get(line, "beat"))


def add_cast(folder):
    """SB's character pictures, for the art that uses them."""
    if not any(CAST.glob("*.png")):
        raise SystemExit("The character pictures are missing from %s" % CAST.relative_to(ROOT))
    shutil.copytree(CAST, folder / "cast", dirs_exist_ok=True)


def prepare(topic, script, voice, folder):
    """Collect everything one render needs in `folder`."""
    if folder.exists():
        shutil.rmtree(folder)
    folder.mkdir(parents=True)
    shutil.copy(voice / "narration.wav", folder)
    if topic.get("art"):
        add_cast(folder)
    lines, scenes = json.loads((voice / "timings.json").read_text()), []
    for i, l in enumerate(lines):
        stem = image_name(i, l["line"])
        found = [p for ext in ("jpg", "jpeg", "png", "webp") for p in [ROOT / "episodes" / topic["id"] / "images" / (stem + "." + ext)] if p.exists()]
        if found:
            shutil.copy(found[0], folder)
        scenes.append({"line": l["line"], "start": l["start"], "end": l["end"], "image": found[0].name if found else None,
                       "captions": captions(l["text"], l["start"], l["end"], pauses(voice / ("%02d.wav" % i)))})
        if l["line"] in ("closing question", "teaser"):  # these stay whole, until the next line begins
            until = lines[i + 1]["start"] if i + 1 < len(lines) else l["end"]
            scenes[-1]["captions"] = [{"text": l["text"], "start": round(l["start"], 3), "end": round(until, 3)}]
    if topic.get("hook_type"):  # the whole hook is on screen from the first frame
        h = lines[0]
        scenes[0]["captions"] = [{"text": h["text"], "start": 0, "end": round(lines[1]["start"], 3), "hook": [round(h["start"] + t, 3) for t in sentence_starts(h["text"], h["end"] - h["start"], pauses(voice / "00.wav"))[:-1]]}]
    sound = topic.get("first_sound")
    if sound in SOUNDS:  # "silence" is the third choice: only the voice
        SOUNDS[sound](folder / (sound + ".wav"))
    series = topic.get("series")
    props = {"id": topic["id"], "telling": script["telling"], "series": "%s \u00b7 %s" % (series["name"], series.get("label") or series["number"]) if series else None,
             "tail": TAIL_TEASER if lines[-1]["line"] == "teaser" else round(max(TAIL_TEASER, min(TAIL, MAX_SECONDS - lines[-1]["end"])), 3), "audio": "narration.wav", "look": topic.get("look"), "art": topic.get("art"), "sounds": [sound + ".wav"] if sound in SOUNDS else [], "scenes": scenes}
    (folder / "props.json").write_text(json.dumps(props, indent=2))
    return props


def remotion(*args):
    r = subprocess.run(["npx", "remotion", *map(str, args)], cwd=VIDEO, capture_output=True, text=True)
    if r.returncode:
        raise SystemExit("remotion %s failed:\n%s" % (args[0], (r.stdout + r.stderr)[-3000:]))
    return r.stdout + r.stderr


def loudness(path, target=-14):
    out = remotion("ffmpeg", "-hide_banner", "-i", path, "-vn", "-af", "loudnorm=I=%s:TP=-1.5:LRA=11:print_format=json" % target, "-f", "null", "-")
    return json.loads(out[out.rindex("{"):out.rindex("}") + 1])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("topic")
    ap.add_argument("--speaker", required=True)
    ap.add_argument("--stills", action="store_true")
    ap.add_argument("--opening", action="store_true", help="only the first 3 seconds, or less if the scene changes sooner")
    ap.add_argument("--lang", choices=LANGUAGES, help="a translated version; needs --voice")
    ap.add_argument("--voice", metavar="SPEAKER")
    a = ap.parse_args()
    if bool(a.lang) != bool(a.voice):
        raise SystemExit("Give --lang and --voice together")
    topic = load_topics()[a.topic]
    key = "status_" + a.lang if a.lang else "status"
    if topic.get(key) not in ("approved", "rendered"):
        raise SystemExit("%s is '%s'. Only approved scripts are rendered." % (topic["id"], topic.get(key)))
    name, audio = topic["id"] + ("-" + a.lang if a.lang else ""), ROOT / "audio" / topic["id"]
    script = json.loads((ROOT / "episodes" / topic["id"] / ("script.%s.json" % a.lang if a.lang else "script.json")).read_text(encoding="utf-8"))
    folder, out = ROOT / "data" / "render" / name, ROOT / "out" / topic["id"]
    if a.lang and topic.get("series"):
        topic["series"].update({k: script[s] for k, s in (("name", "series"), ("label", "label")) if s in script})
    props = prepare(topic, script, audio / (a.voice or a.speaker), folder)
    if a.lang:
        retime(props, audio / a.voice, audio / a.speaker)
        props["lang"] = a.lang
        (folder / "props.json").write_text(json.dumps(props, indent=2))
    out.mkdir(parents=True, exist_ok=True)
    common = ["--props=%s" % (folder / "props.json"), "--public-dir=%s" % folder, "--gl=angle"]  # the Mac graphics chip: 7x faster
    if a.stills:
        for i, s in enumerate(props["scenes"]):
            remotion("still", "src/index.ts", "Episode", out / ("still-%d.png" % i), "--frame=%d" % (30 * (s["start"] + 0.8 * (s["end"] - s["start"]))), "--scale=0.5", *common)
        print("Stills in %s" % out.relative_to(ROOT))
        return
    raw, final = out / (name + "-raw.mp4"), out / (name + ("-opening" if a.opening else "") + ".mp4")
    remotion("render", "src/index.ts", "Episode", raw, *(["--frames=0-%d" % (min(90, round(30 * props["scenes"][1]["start"]) - 6) - 1)] if a.opening else []), "--codec=h264", "--crf=18", "--pixel-format=yuv420p", *common)
    m = loudness(raw)
    level = "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s:linear=true" % (
        m["input_i"], m["input_tp"], m["input_lra"], m["input_thresh"], m["target_offset"])
    remotion("ffmpeg", "-y", "-hide_banner", "-i", raw, "-c:v", "copy", "-af", level + ",aresample=48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", final)
    raw.unlink()
    if a.opening:  # nothing is finished yet, so the status stays
        print(final.relative_to(ROOT))
        return
    topics = json.loads((ROOT / "topics.json").read_text(encoding="utf-8"))
    for t in topics:
        if t["id"] == topic["id"]:
            t[key] = "rendered"
    (ROOT / "topics.json").write_text(json.dumps(topics, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print("%s, %s LUFS" % (final.relative_to(ROOT), loudness(final)["input_i"]))


if __name__ == "__main__":
    main()
