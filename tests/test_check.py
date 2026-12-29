import json
import socket
import unittest
from unittest import mock
from engine.check import check, claim_flags, hook_flags, longest_copy, review_page, rule_flags
from engine.sarvam import BadReply, OverBudget, Run, http_post

P = [{"id": "X-1", "text": "The king fell on the ground, wounded by the arrow of his foe."}, {"id": "X-2", "text": "Then he spoke to his son."}]
TOPIC = {"id": "t", "title": "T", "question": "Was it fair?", "canon_notes": "Keep the son.", "source_refs": [{"work": "Mahabharata"}]}


def reply(obj, finish="stop", out=100):
    return {"choices": [{"finish_reason": finish, "message": {"content": obj if isinstance(obj, str) else "ok " + json.dumps(obj)}}], "usage": {"prompt_tokens": 100, "completion_tokens": out}}


def script(text="A wounded ruler drops.", ids=("X-1",), n=1):
    return {"hook": {"text": text, "passage_ids": list(ids)}, "beats": [{"text": "word " * 60, "passage_ids": ["X-2"]}] * 2 * n, "closing_question": "Was it fair?", "telling": "Vyasa's Mahabharata"}


class Rules(unittest.TestCase):
    def test_a_good_script_has_no_rule_flags(self):
        self.assertEqual(rule_flags(script(), P), [])

    def test_problems_are_flagged(self):
        text = lambda s: " | ".join(p for _, p in rule_flags(s, P))
        self.assertIn("no passage ID", text(script(ids=())))
        self.assertIn("do not exist", text(script(ids=("X-9",))))
        self.assertIn("Copies 8 words", text(script("The king fell on the ground, wounded by")))
        self.assertIn("non-English", text(script("\u0927\u0930\u094d\u092e")))
        self.assertIn("must be 110 to 180", text(script(n=2)))
        self.assertEqual(longest_copy("he spoke to his son", P)[:2], (5, "X-2"))

    def test_supported_needs_a_real_quote(self):
        c = lambda e, v="supported": [{"claim": "c", "evidence": e, "verdict": v, "reason": ""}]
        self.assertEqual(claim_flags("hook", c("fell on the ground"), P), [])
        self.assertIn("unproven", claim_flags("hook", c("fell dead"), P)[0][1])
        self.assertIn("unproven", claim_flags("hook", c(""), P)[0][1])
        self.assertIn("changed", claim_flags("hook", c("fell on the ground", "changed"), P)[0][1])
        self.assertTrue(claim_flags("hook", [], P))


class Money(unittest.TestCase):
    def test_the_cap_stops_a_call_before_it_is_sent(self):
        sent = []
        run = Run("s", "w", 0.3, post=lambda b: sent.append(b) or reply({"a": 1}, out=10000))
        run.ask("s", "u", 10000)
        with self.assertRaises(OverBudget):
            run.ask("s", "u", 10000)
        self.assertEqual(len(sent), 1)
        self.assertAlmostEqual(run.spent, 0.251, places=3)
        with self.assertRaises(ValueError):
            Run("s", "w", 11)

    def test_cut_off_replies_are_paid_for_and_refused(self):
        run = Run("s", "w", 1, post=lambda b: reply("{", "length"))
        with self.assertRaises(BadReply):
            run.ask("s", "u", 100)
        self.assertGreater(run.spent, 0)

    def test_a_timeout_is_a_lost_reply_not_a_crash(self):
        with mock.patch("engine.sarvam.api_key", return_value="k"), mock.patch("urllib.request.urlopen", side_effect=socket.timeout("timed out")):
            with self.assertRaises(BadReply):
                http_post({})


class Flow(unittest.TestCase):
    def test_running_out_of_money_marks_lines_unchecked(self):
        flags, _ = check(Run("s", "w", 0.001, post=None), script(), P)
        self.assertTrue(all("unchecked" in p for _, p in flags) and len(flags) == 3)

    def test_passed_lines_are_not_paid_for_again(self):
        sent = []
        post = lambda b: sent.append(b) or reply({"claims": [{"claim": "c", "evidence": "spoke to his son", "verdict": "supported", "reason": ""}]})
        cache, s = {}, script()
        s["beats"] = [dict(s["beats"][0]), {"text": "other " * 60, "passage_ids": ["X-2"]}]
        self.assertEqual(check(Run("s", "w", 5, post=post), s, P, cache)[0], [])
        s["beats"][1]["text"] = "new " * 60
        check(Run("s", "w", 5, post=post), s, P, cache)
        self.assertEqual(len(sent), 4)

    def test_the_review_page_shows_flags_and_passages(self):
        rows = [dict(p, book_name="Adi Parva", section=1, source_line=9, source_file="f.txt") for p in P]
        page = review_page(TOPIC, script(), rows, [("hook", "made up")], {"hook": []})
        self.assertIn("> FLAG: made up", page)
        self.assertIn("> The king fell on the ground", page)


class Teaser(unittest.TestCase):
    def test_teaser_is_the_last_line_and_needs_a_source(self):
        from engine.check import lines_of, rule_flags
        s = {"hook": {"text": "word " * 60, "passage_ids": ["X-1"]}, "beats": [{"text": "word " * 60, "passage_ids": ["X-1"]}],
             "closing_question": "Was it fair?", "teaser": {"text": "Next: a lie.", "passage_ids": []}, "telling": "Vyasa's Mahabharata"}
        self.assertEqual([l[0] for l in lines_of(s)][-2:], ["closing question", "teaser"])
        self.assertIn("teaser", [label for label, _ in rule_flags(s, [{"id": "X-1", "text": "other"}])])


class Hooks(unittest.TestCase):
    def flags(self, number=20, hook="He sleeps on.", kind="shock", before="high-stakes", n=1, saved=None):
        topic = {"series": {"number": number}, "hook_type": kind, "hook_text": saved or hook}
        return " | ".join(p for _, p in hook_flags(topic, script(hook, n=n), [{"series": {"number": number - 1}, "hook_type": before}]))

    def test_new_episodes_need_a_short_varied_hook(self):
        self.assertEqual(self.flags(), "")
        self.assertIn("9 words", self.flags(hook="one two three four five six seven eight nine"))
        self.assertIn("banned", self.flags(hook="Long ago, he slept."))
        self.assertIn("same hook_type", self.flags(before="shock"))
        self.assertIn("Needs a hook_type", self.flags(kind="surprise"))
        self.assertIn("Is not the hook_text", self.flags(saved="Something else."))
        self.assertIn("the most is 145", self.flags(n=2))

    def test_older_episodes_are_left_alone(self):
        self.assertEqual(self.flags(number=19, hook="Long ago there was a king who never ever slept.", kind=None, n=2), "")


if __name__ == "__main__":
    unittest.main()
