import unittest
from engine.ingest import build, fix_numbers, parse_mahabharata, parse_ramayana, roman, split_lines, split_words
from pathlib import Path
import tempfile

MB = "BOOK 1\n\nSECTION I\n\n(Test Parva continued)\n\nFirst para[1] here.\nMore of it.\n\nSecond para.\n\nSECTION II\n\nThird.\n\nFOOTNOTES\n\n1. A note.\n"
RM = "BOOK I.(6)\n\nCanto I. N\u00e1rad.(7)\n\n  To sainted N\u00e1rad,(8) prince\nWhose lore flows.\n\nNext stanza.\n\nCanto III. End.\n\nLast.\n\nAPPENDIX.\n\nUttara.\n"


class Ingest(unittest.TestCase):
    def test_roman(self):
        self.assertEqual([roman(s) for s in ("IV", "XC", "CXLI", "cxci")], [4, 90, 141, 191])

    def test_only_provable_misprints_are_fixed(self):
        self.assertEqual(fix_numbers([149, 101, 151]), [149, 150, 151])
        self.assertEqual(fix_numbers([122, 122, 124]), [122, 123, 124])
        self.assertEqual(fix_numbers([53, 56, 57]), [53, 56, 57])
        self.assertEqual(fix_numbers([175, 177, 176, 178]), [175, 177, 176, 178])

    def test_mahabharata(self):
        rows, fixes, missing = parse_mahabharata(MB, 1)
        self.assertEqual([(r[0], r[6]) for r in rows], [("MB-01-001-001", "First para here. More of it."), ("MB-01-001-002", "Second para."), ("MB-01-002-001", "Third.")])
        self.assertEqual((fixes, missing), ([], []))

    def test_unusual_headings(self):
        text = "SECTION I\n\nA.\n\nSECTION II-III\n\nB.\n\nSection 4\n\nC.\n"
        rows, fixes, missing = parse_mahabharata("\n" + text, 11)
        self.assertEqual([r[0] for r in rows], ["MB-11-001-001", "MB-11-002-001", "MB-11-004-001"])
        self.assertEqual((fixes, missing), ([], []))

    def test_ramayana_stops_before_the_appendix(self):
        rows, missing = parse_ramayana(RM)
        self.assertEqual([r[0] for r in rows], ["RM-01-001-001", "RM-01-001-002", "RM-01-003-001"])
        self.assertEqual(rows[0][6], "To sainted N\u00e1rad, prince\nWhose lore flows.")
        self.assertEqual(missing, {1: [2]})

    def test_splitting_loses_nothing(self):
        text = " ".join("Word%d ends." % i for i in range(300))
        parts = split_words(text)
        self.assertEqual(" ".join(parts), text)
        self.assertTrue(all(len(p.split()) <= 180 for p in parts))
        lines = ["line %d%s" % (i, "." if i % 3 == 0 else ",") for i in range(100)]
        self.assertEqual(sum(split_lines(lines), []), lines)

    def test_duplicate_ids_are_refused(self):
        rows, _, _ = parse_mahabharata(MB, 1)
        with tempfile.TemporaryDirectory() as d, self.assertRaises(Exception):
            build(rows + rows, Path(d) / "x.db")


if __name__ == "__main__":
    unittest.main()
