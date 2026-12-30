import base64
import io
import json
import tempfile
import unittest
import wave
from pathlib import Path
from unittest import mock
from engine.sarvam import OverBudget, Run
from engine.voice import join, read, record


def tone(seconds, rate=1000):
    b = io.BytesIO()
    with wave.open(b, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate)
        w.writeframes(b"\1\1" * int(seconds * rate))
    return b.getvalue()


class Voice(unittest.TestCase):
    def test_names_are_respelled_for_the_voice_only(self):
        from engine.voice import spoken
        self.assertEqual(spoken("So Yudhishthira's chariot"), "So Yudhishtira's chariot")

    def test_join_times_each_line(self):
        wav, times = join([tone(1), tone(2)], gaps=[0, 0.5])
        self.assertEqual(times, [(0.0, 1.0), (1.5, 3.5)])
        self.assertEqual(len(read(wav)[1]), 3500 * 2)

    def test_only_changed_lines_are_recorded_again(self):
        sent = []
        run = Run("v", "w", 1, post=lambda body, url: sent.append(body["text"]) or {"audios": [base64.b64encode(tone(1)).decode()]})
        with tempfile.TemporaryDirectory() as d:
            record(run, [("hook", "One.", []), ("beat 1", "Two.", [])], "s", 1.0, Path(d))
            self.assertAlmostEqual(record(run, [("hook", "One.", []), ("beat 1", "Three.", [])], "s", 1.0, Path(d)), 2.35)
            self.assertEqual(json.loads((Path(d) / "timings.json").read_text())[1]["start"], 1.35)
        self.assertEqual(sent, ["One.", "Two.", "Three."])
        self.assertAlmostEqual(run.spent, 14 * 0.002)

    def test_a_long_recording_is_fitted_and_the_original_kept(self):
        run = Run("v", "w", 1, post=lambda body, url: {"audios": [base64.b64encode(tone(5)).decode()]})
        lines = [("hook", "One.", []), ("beat 1", "Two.", []), ("teaser", "Three.", [])]
        with tempfile.TemporaryDirectory() as d, mock.patch("engine.voice.quicken", side_effect=lambda c, f: tone(5 / f)) as quick:
            self.assertAlmostEqual(record(run, lines, "s", 1.1, Path(d) / "a", longest=20), 16.35)  # short enough: left alone
            quick.assert_not_called()
            self.assertAlmostEqual(record(run, lines, "s", 1.1, Path(d) / "b", longest=15.8), 15.8)  # shorter pauses are enough
            quick.assert_not_called()
            self.assertAlmostEqual(record(run, lines, "s", 1.1, Path(d) / "c", longest=15), 15, places=1)
            self.assertEqual((Path(d) / "c" / "recorded" / "00.wav").read_bytes(), tone(5))
            self.assertLess(len((Path(d) / "c" / "00.wav").read_bytes()), len(tone(5)))
            with self.assertRaises(ValueError):
                record(run, lines, "s", 1.1, Path(d) / "d", longest=13)

    def test_non_english_text_and_overspending_are_refused(self):
        with self.assertRaises(ValueError):
            Run("v", "w", 1).speak("\u0927\u0930\u094d\u092e", "s")
        with self.assertRaises(OverBudget):
            Run("v", "w", 0.001).speak("Too dear.", "s")


if __name__ == "__main__":
    unittest.main()
