"""Hindi, Telugu, Tamil and Kannada versions. Each line translates one approved English line, so it carries that line's passages.

    python3 -m engine.translate ekalavya-thumb --lang te --rules      free: rules only
    python3 -m engine.translate ekalavya-thumb --lang te --cap 1      paid: one Sarvam call, the translation against the English
    python3 -m engine.translate ekalavya-thumb --lang te --samples venkat_te_narration tarun_te_narration
    python3 -m engine.translate ekalavya-thumb --lang hi --speaker anand_hi_documentary --cap 2.5

Reads  episodes/<id>/script.<lang>.json  (title, telling, series, lines: one per English line, in order)
Writes episodes/<id>/check.<lang>.json and review.<lang>.md, and sets status_<lang> to script_review in topics.json.
"""
import argparse
import json
import re

from .check import HOOKS_FROM, lines_of
from .ingest import ROOT
from .sarvam import BadReply, OverBudget, Run
from .search import load_topics
from .voice import SAMPLE_LINES, join, record

# letters: the script's letters and signs, without its digits. chars: about 75 seconds of speech at this pace.
# longest: seconds. The Kannada voice is slow, so its recordings are fitted to this.
LANGUAGES = {
    "hi": {"name": "Hindi", "code": "hi-IN", "letters": "\u0900-\u0963", "pace": 1.1, "chars": 1000},
    "te": {"name": "Telugu", "code": "te-IN", "letters": "\u0c00-\u0c63", "pace": 1.1, "chars": 1015},
    "ta": {"name": "Tamil", "code": "ta-IN", "letters": "\u0b80-\u0be5", "pace": 1.1, "chars": 1150},
    "kn": {"name": "Kannada", "code": "kn-IN", "letters": "\u0c80-\u0ce3", "pace": 1.1, "chars": 975, "longest": 73},
}
COMPARE = """You compare LANGUAGE narration lines with the approved English lines they translate. The story is from an Indian epic.
For every line, first translate the LANGUAGE back into plain English. Then list real problems only:
- meaning: something added, dropped, stronger, weaker, or done by a different person than in the English.
- language: a grammar, gender, number or spelling mistake in the LANGUAGE, or a phrase a native speaker would not say.
Natural rewording, respectful plural forms, idiom and different word order are fine. Naming a person where the English has a pronoun is fine, and so is a pronoun where the person is clear. An empty list is a good answer.
Answer with JSON only, one entry per line, in order: {"lines":[{"line":"the label","back":"","problems":[{"kind":"meaning|language","words":"the exact LANGUAGE words","issue":"in English"}]}]}"""


def sentences(text):
    return len(re.findall(r"[.?!\u0964]+", text))


def load(topic_id, lang):
    folder = ROOT / "episodes" / topic_id
    english = lines_of(json.loads((folder / "script.json").read_text(encoding="utf-8")))
    return english, json.loads((folder / ("script.%s.json" % lang)).read_text(encoding="utf-8"))


def pair(english, script):
    """Translated lines in the shape lines_of gives: (label, text, passage_ids)."""
    return [(label, text, ids) for (label, _, ids), text in zip(english, script["lines"])]


def rule_flags(english, script, lang):
    if len(english) != len(script["lines"]):
        return [("script", "It has %d lines; the English has %d" % (len(script["lines"]), len(english)))]
    flags, l = [], LANGUAGES[lang]
    allowed = re.compile("[%s\u200c\u200d ,.:?!\\-%s]+" % (l["letters"], "\u0964" if lang == "hi" else ""))  # no verse mark, digits or English
    size = sum(map(len, script["lines"]))
    if size > l["chars"]:
        flags.append(("script", "It is %d characters; the most is %d" % (size, l["chars"])))
    for (label, en, _), text in zip(english, script["lines"]):
        if not allowed.fullmatch(text):
            flags.append((label, "Contains something other than %s text: %s" % (l["name"], allowed.sub("", text))))
        if sentences(en) != sentences(text):  # the pictures are timed sentence by sentence
            flags.append((label, "Has %d sentences; the English has %d" % (sentences(text), sentences(en))))
    return flags


def compare(run, english, script, cache, lang):
    """One call for every line that has not been compared yet. A line the reply leaves out is marked unchecked."""
    name = LANGUAGES[lang]["name"]
    items = [(label, en, text) for (label, en, _), text in zip(english, script["lines"])]
    todo = [i for i in items if i[1:] not in cache]
    ask = "\n\n".join("LINE: %s\nENGLISH: %s\n%s: %s" % (label, en, name.upper(), text) for label, en, text in todo)
    why = "not in the reply"
    for _ in range(2):
        if not todo:
            break
        try:
            got = {l.get("line"): l for l in run.ask(COMPARE.replace("LANGUAGE", name), ask, max_tokens=16000, temperature=0).get("lines") or []}
            cache.update({(en, text): {"back": got[label].get("back", ""), "problems": got[label].get("problems") or []} for label, en, text in todo if label in got})
            break
        except (BadReply, OverBudget) as e:
            why = str(e)
    lost = lambda text: {"back": "", "problems": [{"kind": "unchecked", "words": text, "issue": why}]}
    return {label: cache.get((en, text)) or lost(text) for label, en, text in items}


def words_of(problem):
    return problem.get("words") or problem.get("hindi")  # the first Hindi checks were saved under "hindi"


def review_page(script, english, found):
    n = sum(len(t.split()) for t in script["lines"])
    out = ["# %s" % script["title"], "%s | %s | %d words" % (script["telling"], script["series"] or "", n)]
    for (label, en, ids), text in zip(english, script["lines"]):
        out.append("## %s\n\n**%s**\n\n%s" % (label.capitalize(), text, en))
        out += ["> FLAG: %s: %s (%s)" % (p.get("kind"), p.get("issue"), words_of(p)) for p in found[label].get("problems") or []]
        out += ["Passages: " + ", ".join("`%s`" % i for i in ids)] if ids else []
    return "\n\n".join(out) + "\n"


def set_status(topic_id, lang, status):
    topics = json.loads((ROOT / "topics.json").read_text(encoding="utf-8"))
    for t in topics:
        if t["id"] == topic_id:
            t["status_" + lang] = status
    (ROOT / "topics.json").write_text(json.dumps(topics, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("topic")
    ap.add_argument("--lang", choices=LANGUAGES, required=True)
    ap.add_argument("--rules", action="store_true")
    ap.add_argument("--samples", nargs="+", metavar="SPEAKER")
    ap.add_argument("--speaker")
    ap.add_argument("--pace", type=float)
    ap.add_argument("--cap", type=float, default=1.0, help="most this run may spend, in rupees")
    a = ap.parse_args()
    topic, l, status = load_topics()[a.topic], LANGUAGES[a.lang], "status_" + a.lang
    what, pace = "%s %s" % (topic["id"], l["name"]), a.pace or l["pace"]
    english, script = load(topic["id"], a.lang)
    rules = rule_flags(english, script, a.lang)
    if a.rules or rules:
        print("\n".join("FLAG %s | %s" % f for f in rules) or "Rules: no flags, %d characters" % sum(map(len, script["lines"])))
        return
    folder = ROOT / "episodes" / topic["id"]
    if a.speaker:
        if topic.get(status) not in ("approved", "rendered"):
            raise SystemExit("The %s script of %s is '%s'. Only approved scripts are recorded." % (l["name"], topic["id"], topic.get(status, "backlog")))
        run = Run("voice", what, a.cap)
        try:
            print("%s: %.1f s" % (topic["id"], record(run, pair(english, script), a.speaker, pace, ROOT / "audio" / topic["id"] / a.speaker, l["code"], topic["series"]["number"] >= HOOKS_FROM, l.get("longest"))))
        finally:
            run.log()
            print("Rs %.2f" % run.spent)
        return
    if a.samples:
        run, out = Run("voice", what + " samples", a.cap), ROOT / "audio" / topic["id"] / ("samples-" + a.lang)
        out.mkdir(parents=True, exist_ok=True)
        try:
            for speaker in a.samples:
                wav, times = join([run.speak(t, speaker, pace, l["code"]) for label, t, _ in pair(english, script) if label in SAMPLE_LINES])
                (out / (speaker + ".wav")).write_bytes(wav)
                print("%s: %.1f s" % (speaker, times[-1][1]))
        finally:
            run.log()
            print("Rs %.2f" % run.spent)
        return
    saved = folder / ("check.%s.json" % a.lang)
    old = json.loads(saved.read_text(encoding="utf-8")) if saved.exists() else []
    cache = {(x["english"], x.get("text") or x.get("hindi")): {"back": x["back"], "problems": x["problems"]} for x in old if not any(p.get("kind") == "unchecked" for p in x["problems"])}
    run = Run("check", what, a.cap)
    try:
        found = compare(run, english, script, cache, a.lang)
    finally:
        run.log()
    saved.write_text(json.dumps([{"line": label, "english": en, "text": text, "back": found[label].get("back", ""), "problems": found[label].get("problems") or []}
                                 for (label, en, _), text in zip(english, script["lines"])], indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    (folder / ("review.%s.md" % a.lang)).write_text(review_page(script, english, found), encoding="utf-8")
    if topic.get(status, "backlog") == "backlog":
        set_status(topic["id"], a.lang, "script_review")
    print("%s: %d lines, %d problems, Rs %.2f" % (what, len(english), sum(len(f.get("problems") or []) for f in found.values()), run.spent))
    for label, f in found.items():
        for p in f.get("problems") or []:
            print("FLAG %s | %s | %s | %s" % (label, p.get("kind"), words_of(p), p.get("issue")))


if __name__ == "__main__":
    main()
