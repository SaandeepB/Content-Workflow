"""Hindi versions. Each Hindi line translates one approved English line, so it carries that line's passages.

    python3 -m engine.hindi ekalavya-thumb --rules      free: rules only
    python3 -m engine.hindi ekalavya-thumb --cap 1      paid: one Sarvam call, Hindi against English
    python3 -m engine.hindi ekalavya-thumb --samples anand_hi_documentary ratan_hi_documentary
    python3 -m engine.hindi ekalavya-thumb --speaker anand_hi_documentary --cap 2.5

Reads  episodes/<id>/script.hi.json  (title, telling, series, lines: one per English line, in order)
Writes episodes/<id>/check.hi.json and review.hi.md, and sets status_hi to script_review in topics.json.
"""
import argparse
import json
import re

from .check import lines_of
from .ingest import ROOT
from .sarvam import BadReply, OverBudget, Run
from .search import load_topics
from .voice import SAMPLE_LINES, join, record

LANGUAGE = "hi-IN"
PACE = 1.1  # Hindi needs more syllables than English; this keeps it under 75 seconds
ALLOWED = re.compile(r"[\u0900-\u0963\u200c\u200d ,:?!\-\u0964]+")  # Hindi letters and marks, no verse mark, digits or English
MAX_CHARS = 1000  # about 75 seconds with the Hindi voices at pace 1.1
COMPARE = """You compare Hindi narration lines with the approved English lines they translate. The story is from an Indian epic.
For every line, first translate the Hindi back into plain English. Then list real problems only:
- meaning: something added, dropped, stronger, weaker, or done by a different person than in the English.
- language: a grammar, gender, number or spelling mistake in the Hindi, or a phrase a native speaker would not say.
Natural rewording, respectful plural forms, idiom and different word order are fine. Naming a person where the English has a pronoun is fine, and so is a pronoun where the person is clear. An empty list is a good answer.
Answer with JSON only, one entry per line, in order: {"lines":[{"line":"the label","back":"","problems":[{"kind":"meaning|language","hindi":"the exact Hindi words","issue":"in English"}]}]}"""


def sentences(text):
    return len(re.findall(r"[.?!\u0964]+", text))


def load(topic_id):
    folder = ROOT / "episodes" / topic_id
    english = lines_of(json.loads((folder / "script.json").read_text(encoding="utf-8")))
    return english, json.loads((folder / "script.hi.json").read_text(encoding="utf-8"))


def pair(english, hindi):
    """Hindi lines in the shape lines_of gives: (label, text, passage_ids)."""
    return [(label, text, ids) for (label, _, ids), text in zip(english, hindi["lines"])]


def rule_flags(english, hindi):
    if len(english) != len(hindi["lines"]):
        return [("script", "It has %d lines; the English has %d" % (len(hindi["lines"]), len(english)))]
    flags = []
    size = sum(map(len, hindi["lines"]))
    if size > MAX_CHARS:
        flags.append(("script", "It is %d characters; the most is %d" % (size, MAX_CHARS)))
    for (label, en, _), hi in zip(english, hindi["lines"]):
        if not ALLOWED.fullmatch(hi):
            flags.append((label, "Contains something other than Hindi text: " + ALLOWED.sub("", hi)))
        if sentences(en) != sentences(hi):  # the pictures are timed sentence by sentence
            flags.append((label, "Has %d sentences; the English has %d" % (sentences(hi), sentences(en))))
    return flags


def compare(run, english, hindi, cache):
    """One call for every line that has not been compared yet. A line the reply leaves out is marked unchecked."""
    items = [(label, en, hi) for (label, en, _), hi in zip(english, hindi["lines"])]
    todo = [i for i in items if i[1:] not in cache]
    ask = "\n\n".join("LINE: %s\nENGLISH: %s\nHINDI: %s" % i for i in todo)
    why = "not in the reply"
    for _ in range(2):
        if not todo:
            break
        try:
            got = {l.get("line"): l for l in run.ask(COMPARE, ask, max_tokens=16000, temperature=0).get("lines") or []}
            cache.update({(en, hi): {"back": got[label].get("back", ""), "problems": got[label].get("problems") or []} for label, en, hi in todo if label in got})
            break
        except (BadReply, OverBudget) as e:
            why = str(e)
    lost = lambda hi: {"back": "", "problems": [{"kind": "unchecked", "hindi": hi, "issue": why}]}
    return {label: cache.get((en, hi)) or lost(hi) for label, en, hi in items}


def review_page(hindi, english, found):
    n = sum(len(t.split()) for t in hindi["lines"])
    out = ["# %s" % hindi["title"], "%s | %s | %d words" % (hindi["telling"], hindi["series"] or "", n)]
    for (label, en, ids), hi in zip(english, hindi["lines"]):
        out.append("## %s\n\n**%s**\n\n%s" % (label.capitalize(), hi, en))
        out += ["> FLAG: %s: %s (%s)" % (p.get("kind"), p.get("issue"), p.get("hindi")) for p in found[label].get("problems") or []]
        out += ["Passages: " + ", ".join("`%s`" % i for i in ids)] if ids else []
    return "\n\n".join(out) + "\n"


def set_status(topic_id, status):
    topics = json.loads((ROOT / "topics.json").read_text(encoding="utf-8"))
    for t in topics:
        if t["id"] == topic_id:
            t["status_hi"] = status
    (ROOT / "topics.json").write_text(json.dumps(topics, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("topic")
    ap.add_argument("--rules", action="store_true")
    ap.add_argument("--samples", nargs="+", metavar="SPEAKER")
    ap.add_argument("--speaker")
    ap.add_argument("--pace", type=float, default=PACE)
    ap.add_argument("--cap", type=float, default=1.0, help="most this run may spend, in rupees")
    a = ap.parse_args()
    topic = load_topics()[a.topic]
    english, hindi = load(topic["id"])
    rules = rule_flags(english, hindi)
    if a.rules or rules:
        print("\n".join("FLAG %s | %s" % f for f in rules) or "Rules: no flags, %d characters" % sum(map(len, hindi["lines"])))
        return
    folder = ROOT / "episodes" / topic["id"]
    if a.speaker:
        if topic.get("status_hi") not in ("approved", "rendered"):
            raise SystemExit("The Hindi script of %s is '%s'. Only approved scripts are recorded." % (topic["id"], topic.get("status_hi", "backlog")))
        run = Run("voice", topic["id"] + " Hindi", a.cap)
        try:
            print("%s: %.1f s" % (topic["id"], record(run, pair(english, hindi), a.speaker, a.pace, ROOT / "audio" / topic["id"] / a.speaker, LANGUAGE)))
        finally:
            run.log()
            print("Rs %.2f" % run.spent)
        return
    if a.samples:
        run, out = Run("voice", topic["id"] + " Hindi samples", a.cap), ROOT / "audio" / topic["id"] / "samples-hi"
        out.mkdir(parents=True, exist_ok=True)
        try:
            for speaker in a.samples:
                wav, times = join([run.speak(t, speaker, language=LANGUAGE) for l, t, _ in pair(english, hindi) if l in SAMPLE_LINES])
                (out / (speaker + ".wav")).write_bytes(wav)
                print("%s: %.1f s" % (speaker, times[-1][1]))
        finally:
            run.log()
            print("Rs %.2f" % run.spent)
        return
    saved = folder / "check.hi.json"
    old = json.loads(saved.read_text(encoding="utf-8")) if saved.exists() else []
    cache = {(l["english"], l["hindi"]): {"back": l["back"], "problems": l["problems"]} for l in old if not any(p.get("kind") == "unchecked" for p in l["problems"])}
    run = Run("check", topic["id"] + " Hindi", a.cap)
    try:
        found = compare(run, english, hindi, cache)
    finally:
        run.log()
    saved.write_text(json.dumps([{"line": l, "english": en, "hindi": hi, "back": found[l].get("back", ""), "problems": found[l].get("problems") or []}
                                 for (l, en, _), hi in zip(english, hindi["lines"])], indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    (folder / "review.hi.md").write_text(review_page(hindi, english, found), encoding="utf-8")
    if topic.get("status_hi", "backlog") == "backlog":
        set_status(topic["id"], "script_review")
    print("%s: %d lines, %d problems, Rs %.2f" % (topic["id"], len(english), sum(len(f.get("problems") or []) for f in found.values()), run.spent))
    for l, f in found.items():
        for p in f.get("problems") or []:
            print("FLAG %s | %s | %s | %s" % (l, p.get("kind"), p.get("hindi"), p.get("issue")))


if __name__ == "__main__":
    main()
