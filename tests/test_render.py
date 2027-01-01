import tempfile
import unittest
from pathlib import Path
from unittest import mock

from engine import render
from engine.render import MAX_CAPTION, captions, image_name, phrases


class Captions(unittest.TestCase):
    def test_a_longer_pause_in_the_wrong_place_does_not_win(self):
        text = "Aaaa bbbb cccc dddd. Eeee ffff, gggg hhhh iiii jjjj."
        # The comma pause (0.6 s) is longer than the sentence pause (0.3 s).
        c = captions(text, 10.0, 14.9, [(0.3, 1.55, 1.85), (0.6, 2.7, 3.3)])
        start = {x["text"]: x["start"] for x in c}
        self.assertAlmostEqual(next(v for k, v in start.items() if k.startswith("Eeee")), 11.85, places=1)

    def test_a_pause_inside_a_sentence_is_not_taken_for_its_start(self):
        # Real timings: the longest pause comes after "Yudhishthira", not after "Yaksha."
        text = "Now choose one brother, says the Yaksha. Yudhishthira passes over mighty Bhima and Arjuna. He picks Nakula, his stepbrother."
        c = captions(text, 0.0, 9.2, [(0.21, 1.34, 1.55), (0.2, 2.47, 2.67), (0.4, 3.58, 3.98), (0.2, 6.49, 6.69), (0.25, 7.98, 8.23)])
        self.assertAlmostEqual(next(x["start"] for x in c if x["text"].startswith("Yudhishthira")), 2.67, places=2)

    def test_a_clear_pause_at_a_sentence_end_is_used(self):
        text = "One day a dog barks at him. He puts seven arrows in its mouth before it can close it. The princes are amazed."
        c = captions(text, 0.0, 7.76, [(0.26, 1.77, 2.03), (0.22, 5.38, 5.6)])
        self.assertAlmostEqual(c[-1]["start"], 5.6, places=2)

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


class Retime(unittest.TestCase):
    def test_sentences_start_after_the_pause_in_either_language(self):
        from engine.render import sentence_starts
        self.assertEqual(sentence_starts("One two. Three four.", 4.0, [(0.5, 1.5, 2.0)]), [0.0, 2.0, 4.0])
        self.assertEqual(sentence_starts("\u0915\u0915 \u0915\u0915\u0964 \u0915\u0915 \u0915\u0915\u0964", 4.0, [(0.5, 1.5, 2.0)]), [0.0, 2.0, 4.0])


class Cast(unittest.TestCase):
    def test_character_pictures_are_copied_and_a_missing_set_stops_the_render(self):
        with tempfile.TemporaryDirectory() as d:
            cast, folder = Path(d) / "cast-in", Path(d) / "render"
            cast.mkdir()
            folder.mkdir()
            with mock.patch.object(render, "CAST", cast), mock.patch.object(render, "ROOT", Path(d)):
                self.assertRaises(SystemExit, render.add_cast, folder)
                (cast / "rama-front.png").write_bytes(b"x")
                render.add_cast(folder)
            self.assertTrue((folder / "cast" / "rama-front.png").exists())


if __name__ == "__main__":
    unittest.main()
