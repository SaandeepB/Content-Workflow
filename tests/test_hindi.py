import json
import unittest
from engine.hindi import compare, rule_flags
from engine.sarvam import Run

EN = [("hook", "He runs. He falls.", ["X"]), ("closing question", "Why?", [])]


class Hindi(unittest.TestCase):
    def test_lines_must_pair_with_the_english(self):
        self.assertEqual(rule_flags(EN, {"lines": ["वह दौड़ता है। वह गिरता है।", "क्यों?"]}), [])
        self.assertEqual(len(rule_flags(EN, {"lines": ["वह दौड़ता है।", "क्यों?"]})), 1)
        self.assertEqual(rule_flags(EN, {"lines": ["क्यों?"]})[0][0], "script")

    def test_only_hindi_text_and_no_verse_marks(self):
        self.assertEqual(len(rule_flags(EN, {"lines": ["वह run है। वह गिरता है।", "क्यों?"]})), 1)
        sent = []
        run = Run("v", "w", 1, post=lambda body, url: sent.append(body) or {"audios": [""]})
        run.speak("क्यों?", "s", language="hi-IN")
        self.assertEqual(sent[0]["language_code"], "hi-IN")
        with self.assertRaises(ValueError):
            run.speak("क\u0965", "s", language="hi-IN")

    def test_a_lost_or_unaffordable_comparison_keeps_the_rest(self):
        hindi = {"lines": ["वह दौड़ता है। वह गिरता है।", "क्यों?"]}
        reply = {"usage": {"prompt_tokens": 1, "completion_tokens": 1}, "choices": [{"finish_reason": "stop", "message": {"content": json.dumps({"lines": [{"line": "hook", "back": "He runs. He falls.", "problems": []}]})}}]}
        found = compare(Run("c", "w", 1, post=lambda body: reply), EN, hindi, {})
        self.assertEqual((found["hook"]["problems"], found["closing question"]["problems"][0]["kind"]), ([], "unchecked"))
        self.assertEqual(compare(Run("c", "w", 0.001), EN, hindi, {})["hook"]["problems"][0]["kind"], "unchecked")


if __name__ == "__main__":
    unittest.main()
