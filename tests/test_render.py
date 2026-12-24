import unittest
from engine.render import MAX_CAPTION, captions, image_name, phrases


class Captions(unittest.TestCase):
    def test_a_longer_pause_in_the_wrong_place_does_not_win(self):
        text = "Aaaa bbbb cccc dddd. Eeee ffff, gggg hhhh iiii jjjj."
        # The comma pause (0.6 s) is longer than the sentence pause (0.3 s).
        c = captions(text, 10.0, 14.9, [(0.3, 1.55, 1.85), (0.6, 2.7, 3.3)])
        start = {x["text"]: x["start"] for x in c}
        self.assertAlmostEqual(next(v for k, v in start.items() if k.startswith("Eeee")), 11.85, places=1)

    def test_captions_cover_the_line_without_gaps_or_lost_words(self):
        text = "Drona finds Ekalavya. If you are really my student, pay my fee. Ekalavya offers anything."
        c = captions(text, 5.0, 12.0, [])
        self.assertEqual(" ".join(x["text"] for x in c), text)
        self.assertEqual((c[0]["start"], c[-1]["end"]), (5.0, 12.0))
        self.assertTrue(all(a["end"] == b["start"] and a["start"] < a["end"] for a, b in zip(c, c[1:])))

    def test_phrases_fit(self):
        for s in ("As a Nishada he might one day outshine every one of the high-born students.", "Short one."):
            self.assertTrue(all(len(p) <= MAX_CAPTION + 4 for p in phrases(s)))
            self.assertEqual(" ".join(phrases(s)), s)

    def test_no_word_is_left_alone(self):
        self.assertEqual(phrases("Yet Karna calls Yudhishthira fit to rule."), ["Yet Karna calls", "Yudhishthira fit to rule."])

    def test_image_names(self):
        self.assertEqual([image_name(i, l) for i, l in enumerate(("hook", "beat 1", "closing question", "teaser"))], ["0-hook", "1-beat", "2-question", "3-teaser"])


if __name__ == "__main__":
    unittest.main()
