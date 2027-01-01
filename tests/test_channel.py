import json
import unittest

from engine.channel import KIT, bios, page


class ChannelKit(unittest.TestCase):
    def setUp(self):
        self.kit = json.loads(KIT.read_text(encoding="utf-8"))

    def test_every_language_has_the_same_parts_and_fits(self):
        parts = set(self.kit["en"])
        for lang, k in self.kit.items():
            self.assertEqual(set(k), parts, lang)
            self.assertRegex(k["handle"], r"^[a-z]{3,24}$")
            self.assertLessEqual(len(bios(k)["instagram"]), 150)
            self.assertLessEqual(len(bios(k)["tiktok"]), 80)
            self.assertLessEqual(len("\n\n".join(k["description"])), 1000)
            self.assertIn(k["tagline"], page(k))

    def test_no_links_or_funnels(self):
        for k in self.kit.values():
            self.assertNotRegex(page(k), r"https?:|www\.|\.com|\bapp\b|waitlist")

    def test_series_name_matches_the_videos(self):
        for lang in ("hi", "te", "ta", "kn"):
            script = json.loads((KIT.parent.parent / "episodes" / "ekalavya-thumb" / ("script.%s.json" % lang)).read_text(encoding="utf-8"))
            self.assertEqual(self.kit[lang]["series"], script["series"])


if __name__ == "__main__":
    unittest.main()
