import json
import unittest
from engine.translate import compare, rule_flags
from engine.sarvam import Run

EN = [("hook", "He runs. He falls.", ["X"]), ("closing question", "Why?", [])]


class Translate(unittest.TestCase):
    def test_lines_must_pair_with_the_english(self):
        self.assertEqual(rule_flags(EN, {"lines": ["वह दौड़ता है। वह गिरता है।", "क्यों?"]}, "hi"), [])
        self.assertEqual(len(rule_flags(EN, {"lines": ["वह दौड़ता है।", "क्यों?"]}, "hi")), 1)
        self.assertEqual(rule_flags(EN, {"lines": ["क्यों?"]}, "hi")[0][0], "script")

    def test_only_that_script_and_no_verse_marks(self):
        self.assertEqual(len(rule_flags(EN, {"lines": ["वह run है। वह गिरता है।", "क्यों?"]}, "hi")), 1)
        self.assertEqual(rule_flags(EN, {"lines": ["అతను పరిగెడతాడు. అతను పడిపోతాడు.", "ఎందుకు?"]}, "te"), [])
        self.assertEqual(rule_flags(EN, {"lines": ["அவன் ஓடுகிறான். அவன் விழுகிறான்.", "ஏன்?"]}, "ta"), [])
        self.assertEqual(len(rule_flags(EN, {"lines": ["அவன் ஓடுகிறான். அவன் விழுகிறான்.", "ఎందుకు?"]}, "ta")), 1)
        sent = []
        run = Run("v", "w", 1, post=lambda body, url: sent.append(body) or {"audios": [""]})
        run.speak("क्यों?", "s", language="hi-IN")
        self.assertEqual(sent[0]["language_code"], "hi-IN")
        with self.assertRaises(ValueError):
            run.speak("क\u0965", "s", language="hi-IN")

    def test_a_lost_or_unaffordable_comparison_keeps_the_rest(self):
        hindi = {"lines": ["वह दौड़ता है। वह गिरता है।", "क्यों?"]}
        reply = {"usage": {"prompt_tokens": 1, "completion_tokens": 1}, "choices": [{"finish_reason": "stop", "message": {"content": json.dumps({"lines": [{"line": "hook", "back": "He runs. He falls.", "problems": []}]})}}]}
        found = compare(Run("c", "w", 1, post=lambda body: reply), EN, hindi, {}, "hi")
        self.assertEqual((found["hook"]["problems"], found["closing question"]["problems"][0]["kind"]), ([], "unchecked"))
        self.assertEqual(compare(Run("c", "w", 0.001), EN, hindi, {}, "hi")["hook"]["problems"][0]["kind"], "unchecked")


if __name__ == "__main__":
    unittest.main()
