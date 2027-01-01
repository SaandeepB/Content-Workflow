"""Step 1. Split Ganguli's Mahabharata and Griffith's Ramayana into passages with stable IDs.

    python3 -m engine.ingest

Reads  data/raw/mahabharata/txt/maha01.txt ... maha18.txt  and  data/raw/ramayana/pg24869.txt
Writes data/passages.db (table `passages`, full-text table `passages_fts`) and data/ingest_report.json

IDs: MB-<book>-<section>-<paragraph>  and  RM-<book>-<canto>-<stanza>. A paragraph or stanza that is
too long to cite usefully is cut into parts at sentence or line ends: MB-05-141-003a, -003b, ...
"""
import json
import re
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
DB = DATA / "passages.db"
MB_URL = "https://sacred-texts.com/hin/maha/mahatxt.zip"
RM_URL = "https://www.gutenberg.org/ebooks/24869.txt.utf-8"
PARVAS = ["Adi", "Sabha", "Vana", "Virata", "Udyoga", "Bhishma", "Drona", "Karna", "Shalya", "Sauptika", "Stri",
          "Shanti", "Anushasana", "Ashvamedhika", "Ashramavasika", "Mausala", "Mahaprasthanika", "Svargarohanika"]
KANDAS = ["Bala", "Ayodhya", "Aranya", "Kishkindha", "Sundara", "Yuddha"]
MAX_WORDS, MAX_LINES = 180, 16
ROMAN = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}


def roman(s):
    vals = [ROMAN[c] for c in s.upper()]
    return sum(-v if i + 1 < len(vals) and vals[i + 1] > v else v for i, v in enumerate(vals))


def fix_numbers(printed):
    """Correct a misprinted heading only when both neighbours prove it (e.g. 149, 101, 151 -> 150)."""
    out = list(printed)
    for i in range(1, len(out) - 1):
        if out[i] != out[i - 1] + 1 and printed[i + 1] == out[i - 1] + 2:
            out[i] = out[i - 1] + 1
    return out


def split_words(text, limit=MAX_WORDS):
    if len(text.split()) <= limit:
        return [text]
    parts, cur = [], []
    for sentence in re.findall(r".+?[.?!;][\"')\]]*(?:\s+|$)|.+$", text):
        n = len(sentence.split())
        if cur and sum(len(s.split()) for s in cur) + n > limit:
            parts.append("".join(cur).strip())
            cur = []
        cur.append(sentence)
    parts.append("".join(cur).strip())
    return parts


def split_lines(lines, limit=MAX_LINES):
    """Cut long verse at the ends of sentences, never inside a line."""
    parts, cur = [], []
    for i, line in enumerate(lines):
        cur.append(line)
        ends = re.search(r"[.?!][\"'’”\s]*$", line)
        if len(cur) >= limit * 2 or (ends and len(cur) >= limit // 2 and len(lines) - i - 1 >= 4):
            parts.append(cur)
            cur = []
    if cur:
        parts.append(cur)
    return parts


def suffixes(n):
    if n == 1:
        return [""]
    letters = "abcdefghijklmnopqrstuvwxyz"
    return [letters[i] if n <= 26 else letters[i // 26] + letters[i % 26] for i in range(n)]


def blocks(lines, first_line):
    """Yield (line number, [lines]) for each run of non-blank lines."""
    cur, start = [], None
    for n, line in enumerate(lines, first_line):
        if line.strip():
            if not cur:
                start = n
            cur.append(line)
        elif cur:
            yield start, cur
            cur = []
    if cur:
        yield start, cur


def parse_mahabharata(text, book):
    """Return (rows, heading corrections, missing section numbers) for one book."""
    lines = text.replace("\r", "").split("\n")
    end = next((i for i, l in enumerate(lines) if l.strip() == "FOOTNOTES"), len(lines))
    heads, covered = [], set()
    for i in range(1, end):
        m = re.match(r"^\s*(?:SECTION\s+([IVXLCDM]+)(?:-([IVXLCDM]+))?\.?|(?:SECTION\s+)?(\d{1,3}))\s*$", lines[i], re.I)
        if m and not lines[i - 1].strip():
            heads.append((i, roman(m[1]) if m[1] else int(m[3])))
            if m[2]:  # "SECTION XXXIV-XXXV": both sections sit under the first number
                covered.update(range(roman(m[1]) + 1, roman(m[2]) + 1))
    printed = [n for _, n in heads]
    fixed = fix_numbers(printed)
    name = PARVAS[book - 1]
    rows = []
    for k, (i, _) in enumerate(heads):
        stop = heads[k + 1][0] if k + 1 < len(heads) else end
        para = 0
        for line_no, block in blocks(lines[i + 1:stop], i + 2):
            body = re.sub(r"\s*\[\d+\]", "", " ".join(l.strip() for l in block)).strip()
            if re.fullmatch(r"\(.{0,80}(parva|continued).{0,40}\)", body, re.I) or not re.search(r"[A-Za-z]", body):
                continue  # running headings such as "(Chaitraratha Parva continued)"
            para += 1
            parts = split_words(body)
            for suffix, part in zip(suffixes(len(parts)), parts):
                rows.append(("MB-%02d-%03d-%03d%s" % (book, fixed[k], para, suffix), "Mahabharata", book, name + " Parva",
                             fixed[k], para, part, MB_URL, "maha%02d.txt" % book, line_no))
    corrections = [{"book": book, "printed": p, "used": f, "line": heads[j][0] + 1} for j, (p, f) in enumerate(zip(printed, fixed)) if p != f]
    missing = sorted(set(range(1, max(fixed) + 1)) - set(fixed) - covered) if fixed else []
    return rows, corrections, missing


def parse_ramayana(text):
    lines = text.replace("\r", "").split("\n")
    first = next(i for i, l in enumerate(lines) if re.match(r"^BOOK I\.\(\d+\)", l))
    end = next(i for i, l in enumerate(lines) if i > first and l.strip() == "APPENDIX.")
    rows, missing, book, heads = [], {}, 0, []
    for i in range(first, end):
        if re.match(r"^BOOK [IVX]+\.", lines[i]):
            book += 1
            heads.append((i, book, None, ""))
        m = re.match(r"^Canto ([IVXLC]+)\.\s*(.*)$", lines[i])
        if m:
            heads.append((i, book, roman(m[1]), re.sub(r"\(\d+\)", "", m[2]).strip(" .")))
    for k, (i, bk, canto, _) in enumerate(heads):
        if canto is None:
            continue
        stop = heads[k + 1][0] if k + 1 < len(heads) else end
        stanza = 0
        for line_no, block in blocks(lines[i + 1:stop], i + 2):
            clean = [re.sub(r"\(\d{1,4}\)", "", l).strip() for l in block]
            if not re.search(r"[A-Za-z]{2}", " ".join(clean)):
                continue
            stanza += 1
            parts = split_lines(clean)
            for suffix, part in zip(suffixes(len(parts)), parts):
                rows.append(("RM-%02d-%03d-%03d%s" % (bk, canto, stanza, suffix), "Ramayana", bk, KANDAS[bk - 1] + " Kanda",
                             canto, stanza, "\n".join(part), RM_URL, "pg24869.txt", line_no))
    for bk in range(1, book + 1):
        have = {c for _, b, c, _ in heads if b == bk and c}
        gone = sorted(set(range(1, max(have) + 1)) - have)
        if gone:
            missing[bk] = gone
    return rows, missing


def build(rows, path=DB):
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists():
        path.unlink()
    con = sqlite3.connect(str(path))
    con.execute("""CREATE TABLE passages (id TEXT PRIMARY KEY, work TEXT, book INTEGER, book_name TEXT, section INTEGER,
                   para INTEGER, text TEXT, source_url TEXT, source_file TEXT, source_line INTEGER)""")
    con.executemany("INSERT INTO passages VALUES (?,?,?,?,?,?,?,?,?,?)", rows)  # fails on a duplicate ID
    con.execute("CREATE INDEX by_section ON passages (work, book, section)")
    con.execute("CREATE VIRTUAL TABLE passages_fts USING fts5(text, content='passages', content_rowid='rowid', tokenize='porter unicode61 remove_diacritics 2')")
    con.execute("INSERT INTO passages_fts(passages_fts) VALUES ('rebuild')")
    con.commit()
    return con


def main():
    rows, corrections, missing = [], [], {}
    for book in range(1, 19):
        text = (DATA / "raw/mahabharata/txt" / ("maha%02d.txt" % book)).read_text(encoding="ascii")
        r, c, m = parse_mahabharata(text, book)
        rows += r
        corrections += c
        if m:
            missing[book] = m
    rm, rm_missing = parse_ramayana((DATA / "raw/ramayana/pg24869.txt").read_text(encoding="utf-8"))
    con = build(rows + rm)
    report = {"passages": {"Mahabharata": len(rows), "Ramayana": len(rm)}, "mahabharata_heading_corrections": corrections,
              "mahabharata_sections_missing_in_source": missing, "ramayana_cantos_missing_in_source": rm_missing}
    (DATA / "ingest_report.json").write_text(json.dumps(report, indent=2) + "\n")
    for work, book, name, sections, n in con.execute("SELECT work, book, book_name, COUNT(DISTINCT section), COUNT(*) FROM passages GROUP BY work, book"):
        print("%-12s %2d %-22s %3d sections %5d passages" % (work, book, name, sections, n))
    print(json.dumps({k: v for k, v in report.items() if k != "passages"}))


if __name__ == "__main__":
    main()
