import unittest
from engine.ingest import DB
from engine.search import connect, load_topics, search, terms, top_sections, topic_passages

# Passages each script cannot do without, chosen by reading the scenes.
KEY = {
    "ekalavya-thumb": ["MB-01-134-008b", "MB-01-134-009"], "karna-refuses-krishna": ["MB-05-140-003c", "MB-05-141-001c"],
    "draupadis-question": ["MB-02-066-005"], "ashwatthama-is-dead": ["MB-07-191-002b"], "karnas-wheel": ["MB-08-090-002l", "MB-08-091-001b"],
    "yaksha-at-the-lake": ["MB-03-310-002d", "MB-03-311-002r"], "yudhishthira-dog": ["MB-17-003-008", "MB-17-003-010"],
    "rama-shoots-vali": ["RM-04-016-004f", "RM-04-017-004a", "RM-04-018-001i"], "rama-accepts-exile": ["RM-02-018-004d", "RM-02-019-004c"],
    "vibhishana-leaves": ["RM-06-016-003", "RM-06-017-005b"],
    # Shortlist for 11-20.
    "bhishmas-vow": ["MB-01-100-009a", "MB-01-100-010"], "amba": ["MB-05-174-002b", "MB-05-175-001b", "MB-05-177-001b"],
    "shalyas-promise": ["MB-05-008-002", "MB-05-008-004b"], "bhishmas-secret": ["MB-06-108-005b", "MB-06-108-005c"],
    "truth-that-killed": ["MB-08-069-004c"], "bhimas-foul-blow": ["MB-09-058-002d", "MB-09-060-002a"],
    "night-attack": ["MB-10-001-008a", "MB-10-005-003a", "MB-10-008-003a"], "arrow-in-the-dark": ["RM-02-063-001j", "RM-02-064-008b"],
    "marichas-choice": ["RM-03-040-002h", "RM-03-042-005a"], "kumbhakarna-fights": ["RM-06-063-001b", "RM-06-063-003a"],
    # Shortlist for 21-30, approved on 2026-12-26.
    "bharatas-refusal": ["RM-02-105-001a", "RM-02-112-006"], "lakshmana-leaves-sita": ["RM-03-045-001b", "RM-03-045-010b"],
    "the-middle-son": ["RM-01-061-007", "RM-01-062-008b"], "karnas-lie": ["MB-12-002-002c", "MB-12-003-001e"],
    "karnas-armour": ["MB-03-298-002c", "MB-03-308-005a"], "kunti-and-karna": ["MB-05-145-002a", "MB-05-146-002a"],
    "krishna-dances": ["MB-07-179-004h", "MB-07-180-001a"], "draupadis-justice": ["MB-10-011-003b", "MB-10-016-010"],
    "gandharis-curse": ["MB-11-025-003a", "MB-11-025-004"], "heaven-without-them": ["MB-18-002-010", "MB-18-003-002a"],
    # Shortlist for 31-40, approved on 2027-01-01.
    "krishna-or-his-army": ["MB-05-007-001c", "MB-05-007-002a"], "abhimanyu-in-the-ring": ["MB-07-033-002", "MB-07-041-001c", "MB-07-046-001f"],
    "savitri-follows-death": ["MB-03-292-002d", "MB-03-295-002j"], "nala-leaves-damayanti": ["MB-03-061-001e", "MB-03-062-002d"],
    "gangas-children": ["MB-01-098-001b", "MB-01-098-001c"], "arjuna-fights-his-son": ["MB-14-079-001a", "MB-14-081-001c"],
    "jatayu-fights-ravana": ["RM-03-050-001i", "RM-03-051-002d"], "hawk-and-the-pigeon": ["MB-03-131-002", "MB-03-131-004"],
    "kacha-refuses-devayani": ["MB-01-076-008", "MB-01-077-003"], "sitas-fire": ["RM-06-117-001e", "RM-06-118-005", "RM-06-120-003b"],
    "yayatis-youth": ["MB-01-084-007", "MB-01-085-001b"],
    "elephant-at-the-pit": ["MB-11-005-002b", "MB-11-006-002b"], "vishvamitra-starts-again": ["RM-01-063-003b", "RM-01-064-002d", "RM-01-065-001c"],
}
# Plain questions, worded the way a person would, and a section that must be in the top five.
ASK = [
    ("Drona asks Ekalavya for his thumb", ("Mahabharata", 1, 134)), ("Krishna offers Karna the kingdom as Kunti's son", ("Mahabharata", 5, 140)),
    ("Draupadi asks whether Yudhishthira lost himself first", ("Mahabharata", 2, 66)), ("Ashwatthama elephant slain Yudhishthira lies to Drona", ("Mahabharata", 7, 191)),
    ("Karna's chariot wheel stuck in the earth", ("Mahabharata", 8, 90)), ("Yaksha questions Yudhishthira at the lake about Nakula", ("Mahabharata", 3, 311)),
    ("Yudhishthira refuses heaven without his dog", ("Mahabharata", 17, 3)), ("Vali accuses Rama of shooting him in secret", ("Ramayana", 4, 17)),
    ("Kaikeyi tells Rama of fourteen years exile and Bharata's throne", ("Ramayana", 2, 18)), ("Vibhishana seeks refuge with Rama", ("Ramayana", 6, 17)),
]


class Terms(unittest.TestCase):
    def test_spellings_and_stop_words(self):
        self.assertEqual(terms("Why did Vali's brother"), [["vali", "bali"], ["brother"]])
        self.assertIn(["bharata", "bharat"], terms("Bharata"))
        self.assertEqual(terms("Bharata", "Mahabharata"), [["bharata"]])
        self.assertEqual(terms("why did he"), [])


@unittest.skipUnless(DB.exists(), "needs data/passages.db")
class Search(unittest.TestCase):
    def setUp(self):
        self.con, self.topics = connect(), load_topics()

    def tearDown(self):
        self.con.close()

    def test_each_episode_has_its_key_passages(self):
        self.assertEqual(set(KEY), set(self.topics))
        for tid, need in KEY.items():
            with self.subTest(tid):
                self.assertLessEqual(set(need), {r["id"] for r in topic_passages(self.con, self.topics[tid])})

    def test_plain_questions_find_the_section(self):
        # Keyword search misses two of these (Krishna's offer, Kaikeyi's demand). Do not let it get worse.
        found = [want in [(k[0], k[1], k[3]) for _, k in top_sections(self.con, q)] for q, want in ASK]
        self.assertGreaterEqual(sum(found), 8, [q for (q, _), ok in zip(ASK, found) if not ok])

    def test_filters_and_odd_input(self):
        self.assertTrue(all(r["work"] == "Ramayana" for r in search(self.con, "Indra", "Ramayana")))
        self.assertEqual(search(self.con, 'the "of" -- *'), [])
        search(self.con, 'dog" OR (NEAR')  # must not break the query syntax


if __name__ == "__main__":
    unittest.main()
