"""Steps 4 and 5. Check a script, then write its review page.

    python3 -m engine.check ekalavya-thumb --cap 3      paid: rules in code, then one Sarvam call per line
    python3 -m engine.check ekalavya-thumb --rules      free: rules only, nothing is saved

Reads  episodes/<id>/script.json  (hook, beats, closing_question, teaser for the next episode, telling)
Writes episodes/<id>/check.json and episodes/<id>/review.md, and moves the topic from backlog to script_review.
A line that already passed is not paid for again unless its words or passages change.
"""
import argparse
import json
import re
from concurrent.futures import ThreadPoolExecutor

from .ingest import ROOT
from .sarvam import BadReply, OverBudget, Run
from .search import connect, load_topics, topic_passages

MIN_WORDS, MAX_WORDS, MAX_COPIED = 110, 180, 7
HOOKS_FROM, HOOK_WORDS = 6, 8  # from this episode on: a short hook, all of it on screen from the first frame
SHORT_FROM, SHORT_WORDS = 20, 145  # from this episode on: 45 to 60 seconds in all
HOOK_TYPES = ("shock", "you-dilemma", "cold-dialogue", "impossible-choice", "broken-expectation", "high-stakes", "object-first")
BANNED_OPENINGS = ("once upon a time", "long ago", "have you ever wondered", "in the mahabharata")
VERIFY = """You are a strict fact checker for a retelling of an Indian epic. Judge only from the passages given, never from other knowledge of the epic.
You get the whole script for context, then ONE line to check with passages from the source, in story order.
Split that line into its separate factual claims, usually 2 to 6: who acts, who is acted on, what happens, state (wounded, dying, dead), place, order, number, motive, and who says what. Never lump the whole line into one claim.
- evidence: copy the exact words from one passage that prove the claim, 4 to 25 words, unaltered. Leave it empty if there are none.
- supported: the evidence states the claim, or it follows directly.
- changed: the passages say something different, weaker or stronger. "Fell" is not "fell dead". Someone who speaks afterwards was not dead.
- missing: the passages do not say it.
Do not list these as claims: that someone "says", "answers" or "asks" in general; linking words such as "then"; a question the narrator puts to the viewer.
Paraphrase, summary and present tense are fine. Look for errors; do not give the benefit of the doubt.
Answer with JSON only: {"claims":[{"claim":"","evidence":"","verdict":"supported|changed|missing","reason":""}]}"""


def words(s):
    return re.findall(r"[a-z0-9]+", re.sub(r"['’]", "", s.lower()))


def lines_of(script):
    """Every spoken line as (label, text, passage_ids)."""
    out = [("hook", script["hook"]["text"], script["hook"]["passage_ids"])]
    out += [("beat %d" % (i + 1), b["text"], b["passage_ids"]) for i, b in enumerate(script["beats"])]
    out.append(("closing question", script["closing_question"], []))
    if script.get("teaser"):
        out.append(("teaser", script["teaser"]["text"], script["teaser"]["passage_ids"]))
    return out


def longest_copy(text, passages):
    a, best = words(text), (0, "", "")
    for p in passages:
        b, prev = words(p["text"]), {}
        for i, w in enumerate(a):
            row = {}
            for j, v in enumerate(b):
                if v == w:
                    row[j] = prev.get(j - 1, 0) + 1
                    if row[j] > best[0]:
                        best = (row[j], p["id"], " ".join(a[i - row[j] + 1:i + 1]))
            prev = row
    return best


def hook_flags(topic, script, topics):
    """The opening rules for new episodes."""
    number, hook, kind = topic["series"]["number"], script["hook"]["text"], topic.get("hook_type")
    if number < HOOKS_FROM:
        return []
    flags, n = [], sum(len(t.split()) for _, t, _ in lines_of(script))
    if number >= SHORT_FROM and n > SHORT_WORDS:
        flags.append(("script", "It is %d words; the most is %d, to stay under 60 seconds" % (n, SHORT_WORDS)))
    if len(hook.split()) > HOOK_WORDS:
        flags.append(("hook", "It is %d words; the most is %d" % (len(hook.split()), HOOK_WORDS)))
    if hook.lower().startswith(BANNED_OPENINGS):
        flags.append(("hook", "Opens with a banned phrase"))
    if hook != topic.get("hook_text"):
        flags.append(("hook", "Is not the hook_text in topics.json"))
    if kind not in HOOK_TYPES:
        flags.append(("hook", "Needs a hook_type in topics.json"))
    if kind and any(t["series"]["number"] == number - 1 and t.get("hook_type") == kind for t in topics):
        flags.append(("hook", "Has the same hook_type as the episode before it"))
    return flags


def rule_flags(script, passages):
    flags, known = [], {p["id"] for p in passages}
    n = sum(len(t.split()) for _, t, _ in lines_of(script))
    if not MIN_WORDS <= n <= MAX_WORDS:
        flags.append(("script", "It is %d words; it must be %d to %d. %s" % (n, MIN_WORDS, MAX_WORDS,
                      "Cut at least %d words by shortening the longest beats" % (n - MAX_WORDS + 10) if n > MAX_WORDS else "Add about %d words" % (MIN_WORDS - n + 10))))
    for label, text, ids in lines_of(script):
        if re.search(r"[^\x00-\x7F\u2010-\u2026]", text):
            flags.append((label, "Contains non-English characters"))
        if label == "closing question":
            continue
        if not ids:
            flags.append((label, "Has no passage ID, so it must be cut"))
        bad = [i for i in ids if i not in known]
        if bad:
            flags.append((label, "Cites passages that do not exist in the source: " + ", ".join(bad)))
        run, pid, copied = longest_copy(text, passages)
        if run > MAX_COPIED:
            flags.append((label, 'Copies %d words in a row from %s: "%s"' % (run, pid, copied)))
    return flags


def claim_flags(label, claims, passages):
    """A "supported" claim only counts if its quote really is in the source."""
    if not claims:
        return [(label, "The fact check returned no claims")]
    flags, texts = [], [" %s " % " ".join(words(p["text"])) for p in passages]
    for c in claims:
        if c.get("verdict") != "supported":
            flags.append((label, "%s: %s. %s" % (c.get("verdict", "unchecked"), c.get("claim", ""), c.get("reason", ""))))
            continue
        parts = [" ".join(words(q)) for q in re.split(r"[.?!\u2026]+", c.get("evidence") or "") if words(q)]
        if not parts or not all(any(" %s " % q in t for t in texts) for q in parts):
            flags.append((label, 'unproven: %s. The quote given is not in the source: "%s"' % (c.get("claim", ""), c.get("evidence", ""))))
    return flags


def cited_with_neighbours(ids, passages):
    keep = {j for i, p in enumerate(passages) if p["id"] in ids for j in (i - 1, i, i + 1)}
    return [p for i, p in enumerate(passages) if i in keep]


def script_passages(con, topic, script):
    """The topic's own passages, plus the sections of any other episode a line cites (teasers and callbacks)."""
    out = topic_passages(con, topic)
    for pid in [i for _, _, ids in lines_of(script) for i in ids]:
        if pid not in {p["id"] for p in out}:
            row = con.execute("SELECT work, book, section FROM passages WHERE id = ?", (pid,)).fetchone()
            if row:
                out += topic_passages(con, {"source_refs": [dict(row)]})
    return out


def show(passages):
    return "\n\n".join("[%s] %s" % (p["id"], p["text"]) for p in passages)


def check(run, script, passages, cache=None):
    """Return (flags, claims by line). Lines that have not changed since the last round are not paid for twice."""
    cache = {} if cache is None else cache
    todo = [l for l in lines_of(script) if l[0] != "closing question"]
    whole = "\n".join("%s: %s" % (label, text) for label, text, _ in lines_of(script))

    def one(line):
        label, text, ids = line
        key = (text, tuple(ids))
        if key not in cache:
            user = "WHOLE SCRIPT:\n%s\n\nCHECK THIS LINE (%s): %s\n\nPASSAGES:\n%s" % (whole, label, text, show(cited_with_neighbours(ids, passages)))
            for attempt in (1, 2):
                try:
                    cache[key] = run.ask(VERIFY, user, max_tokens=12000, temperature=0).get("claims") or []
                    break
                except (BadReply, OverBudget) as e:
                    if attempt == 2 or isinstance(e, OverBudget):
                        return label, [{"claim": "whole line", "verdict": "unchecked", "reason": str(e)}]
        return label, cache[key]

    with ThreadPoolExecutor(4) as pool:
        claims = dict(pool.map(one, todo))
    flags = rule_flags(script, passages)
    for label, _, _ in todo:
        flags += claim_flags(label, claims[label], passages)
    return flags, claims


def review_page(topic, script, passages, flags, claims):
    """Each line beside its passages, so a person can judge it."""
    text = {p["id"]: p for p in passages}
    n = sum(len(t.split()) for _, t, _ in lines_of(script))
    out = ["# %s" % topic["title"], "%s | %d words, about %d seconds | %d claims checked | %s" % (
        script["telling"], n, round(n / 2.4), sum(map(len, claims.values())), "%d flags to look at" % len(flags) if flags else "no flags"),
        "To approve: set `status` to `approved` for `%s` in topics.json." % topic["id"]]
    out += ["> FLAG: %s" % p for l, p in flags if l == "script"]
    for label, line, ids in lines_of(script):
        out.append("## %s\n\n**%s**" % (label.capitalize(), line))
        out += ["> FLAG: %s" % p for l, p in flags if l == label]
        for i in ids:
            if i in text:
                out.append("`%s` (%s, section %d, line %d of %s)\n\n%s" % (i, text[i]["book_name"], text[i]["section"], text[i]["source_line"], text[i]["source_file"],
                                                                       "\n".join("> " + t for t in text[i]["text"].split("\n"))))
    return "\n\n".join(out) + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("topic")
    ap.add_argument("--cap", type=float, default=3.0, help="most this run may spend, in rupees")
    ap.add_argument("--rules", action="store_true")
    a = ap.parse_args()
    topic = load_topics()[a.topic]
    folder = ROOT / "episodes" / topic["id"]
    script = json.loads((folder / "script.json").read_text(encoding="utf-8"))
    passages = script_passages(connect(), topic, script)
    rules = hook_flags(topic, script, load_topics().values()) + rule_flags(script, passages)
    if a.rules or rules:  # never pay to check a script that breaks a free rule
        print("\n".join("FLAG %s | %s" % f for f in rules) or "Rules: no flags")
        return
    old = json.loads((folder / "check.json").read_text(encoding="utf-8")) if (folder / "check.json").exists() else {"lines": []}
    cache = {(l["text"], tuple(l["passage_ids"])): l["claims"] for l in old["lines"] if not claim_flags("", l["claims"], passages)}
    run = Run("check", topic["id"], a.cap)
    try:
        flags, claims = check(run, script, passages, cache)
    finally:
        run.log()
    (folder / "check.json").write_text(json.dumps({"flags": [{"line": l, "problem": p} for l, p in flags],
        "lines": [{"line": l, "text": t, "passage_ids": i, "claims": claims[l]} for l, t, i in lines_of(script) if l in claims]}, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    (folder / "review.md").write_text(review_page(topic, script, passages, flags, claims), encoding="utf-8")
    topics = json.loads((ROOT / "topics.json").read_text(encoding="utf-8"))
    for t in topics:
        if t["id"] == topic["id"] and t["status"] == "backlog":
            t["status"] = "script_review"
    (ROOT / "topics.json").write_text(json.dumps(topics, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print("%d claims checked, %d flags, Rs %.2f" % (sum(map(len, claims.values())), len(flags), run.spent))
    for f in flags:
        print("FLAG %s | %s" % f)


if __name__ == "__main__":
    main()
