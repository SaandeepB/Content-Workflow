"""Step 2. Find passages for a topic.

    python3 -m engine.search ekalavya-thumb                      an episode in topics.json
    python3 -m engine.search "why did Rama hide to shoot Vali"   plain words, both epics
    python3 -m engine.search "..." --work Ramayana --limit 5 --full

An episode returns every passage in its source sections, in story order.
Plain words rank passages across the epics (SQLite FTS5, BM25) and list the sections they cluster in.
"""
import argparse
import json
import re
import sqlite3
from collections import defaultdict

from .ingest import DB, ROOT

# The two translators spell names their own way. Each row is one person or word; any spelling finds them all.
NAMES = [
    ["ashwatthama", "ashvatthama", "aswatthaman", "aswatthama"], ["vali", "bali"], ["vibhishana", "vibhishan"],
    ["ravana", "ravan"], ["lakshmana", "lakshman"], ["dasharatha", "dasaratha"],
    ["krishna", "kesava", "keshava", "vasudeva", "janardana", "govinda", "madhava", "hrishikesa"],
    ["draupadi", "yajnaseni", "panchali", "princess of panchala"],
    ["arjuna", "dhananjaya", "partha", "phalguna", "savyasachin", "kiritin", "vibhatsu"],
    ["karna", "vasusena", "son of radha", "radha s son", "suta s son"], ["yudhishthira", "yudhisthira", "ajatasatru"],
    ["duryodhana", "suyodhana"], ["bhima", "bhimasena", "vrikodara"], ["duhshasana", "dushasana", "dussasana", "duhsasana"],
    ["indra", "sakra", "shakra"], ["shakuni", "sakuni", "son of suvala"], ["hanuman", "hanumat"], ["jatayu", "jatayus"],
    ["vanara", "vanar", "monkey"], ["rakshasa", "rakshas", "giant", "demon"], ["kunti", "pritha"], ["chariot", "car"],
    ["sita", "janaki"], ["shiva", "siva", "mahadeva"], ["bhishma", "bhisma"], ["ashoka", "asoka"],
    ["shikhandi", "sikhandin", "sikhandi"], ["heaven", "celestial region"], ["exile", "banish"],
]
RAMAYANA_ONLY = {"bharata": ["bharata", "bharat"]}  # in the Mahabharata "Bharata" is a form of address
STOP = set("""a an and any are as at be because been before but by can could did do does for from had has have he her him his how i if in
into is it its me my no not of on one or our she should so than that the their them then there they this to too was we were what when
where which who whom whose why will with would you your ever else someone""".split())


def terms(query, work=None):
    """Turn plain words into groups of equivalent spellings."""
    out = []
    for w in re.findall(r"[a-z]+", re.sub(r"['’]s\b", "", query.lower())):
        if w in STOP or len(w) < 3:
            continue
        group = next((g for g in NAMES if w in g), None)
        if group is None and w in RAMAYANA_ONLY and work != "Mahabharata":
            group = RAMAYANA_ONLY[w]
        group = group or [w]
        if group not in out:
            out.append(group)
    return out


def fts(group):
    return "(" + " OR ".join('"%s"' % g for g in group) + ")"


def connect():
    if not DB.exists():
        raise SystemExit("No passages yet. Run: python3 -m engine.ingest")
    con = sqlite3.connect(str(DB))
    con.row_factory = sqlite3.Row
    return con


def search(con, query, work=None, sections=None, limit=10):
    """Rank passages. Ones that match more of the query's ideas come first, then BM25 decides."""
    groups = terms(query, work)
    if not groups:
        return []
    where, args = "", [" OR ".join(fts(g) for g in groups)]
    if work:
        where += " AND p.work = ?"
        args.append(work)
    if sections:
        where += " AND (" + " OR ".join("(p.work = ? AND p.book = ? AND p.section = ?)" for _ in sections) + ")"
        args += [v for s in sections for v in s]
    rows = [dict(r) for r in con.execute(
        "SELECT p.*, p.rowid AS n, -bm25(passages_fts) AS score FROM passages_fts JOIN passages p ON p.rowid = passages_fts.rowid WHERE passages_fts MATCH ?" + where, args)]
    hits = defaultdict(int)
    for g in groups:
        for (n,) in con.execute("SELECT rowid FROM passages_fts WHERE passages_fts MATCH ?", (fts(g),)):
            hits[n] += 1
    for r in rows:
        r["matched"], r["of"] = hits[r["n"]], len(groups)
        r["rank"] = r["score"] * r["matched"] / len(groups)
    rows.sort(key=lambda r: (-r["rank"], r["n"]))
    return rows if limit < 0 else rows[:limit]


def top_sections(con, query, work=None, limit=5):
    """Sections where the matches cluster: the three best passages, weighted by how much of the query the whole section covers."""
    groups = terms(query, work)
    best, covered = defaultdict(list), defaultdict(set)
    for r in search(con, query, work, limit=-1):
        best[(r["work"], r["book"], r["book_name"], r["section"])].append(r["rank"])
    for i, g in enumerate(groups):
        for r in con.execute("SELECT DISTINCT p.work, p.book, p.book_name, p.section FROM passages_fts JOIN passages p ON p.rowid = passages_fts.rowid WHERE passages_fts MATCH ?", (fts(g),)):
            covered[tuple(r)].add(i)
    return sorted(((sum(v[:3]) * (len(covered[k]) / len(groups)) ** 2, k) for k, v in best.items()), reverse=True)[:limit]


def load_topics():
    return {t["id"]: t for t in json.loads((ROOT / "topics.json").read_text(encoding="utf-8"))}


def topic_passages(con, topic):
    """Every passage in the topic's source sections, in story order."""
    refs = list(dict.fromkeys((r["work"], r["book"], r["section"]) for r in topic["source_refs"]))
    out = []
    for ref in refs:
        rows = [dict(r) for r in con.execute("SELECT *, rowid AS n FROM passages WHERE work = ? AND book = ? AND section = ? ORDER BY rowid", ref)]
        if not rows:
            raise ValueError("%s %d.%d is not in the ingested text" % ref)
        out += rows
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("query")
    ap.add_argument("--work", choices=["Mahabharata", "Ramayana"])
    ap.add_argument("--limit", type=int, default=8)
    ap.add_argument("--full", action="store_true", help="print whole passages")
    a = ap.parse_args()
    con, topic = connect(), load_topics().get(a.query)
    show = lambda t: t if a.full else re.sub(r"\s+", " ", t)[:150]
    if topic:
        rows = topic_passages(con, topic)
        print("%s: %d passages, %d words" % (topic["title"], len(rows), sum(len(r["text"].split()) for r in rows)))
        for r in rows:
            print("%-15s %s" % (r["id"], show(r["text"])))
        return
    for r in search(con, a.query, a.work, limit=a.limit):
        print("%-15s %s, section %d (matched %d of %d)\n    %s" % (r["id"], r["book_name"], r["section"], r["matched"], r["of"], show(r["text"])))
    print("Sections:", "; ".join("%s %d" % (k[2], k[3]) for _, k in top_sections(con, a.query, a.work)))


if __name__ == "__main__":
    main()
