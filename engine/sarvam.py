"""Sarvam chat and voice calls with a hard spending cap per run and a spend log.

API reference, read 2026-12-24: https://docs.sarvam.ai/api-reference/chat/chat-completions-v2.md
and https://docs.sarvam.ai/api-reference/text-to-speech/convert.md
"""
import base64
import csv
import datetime
import json
import os
import threading
import time
import urllib.error
import urllib.request

from .ingest import ROOT

URL = "https://api.sarvam.ai/v2/chat/completions"
MODEL = "sarvam-105b"
VOICE_URL = "https://api.sarvam.ai/text-to-speech"
VOICE_MODEL = "bulbul:v4-flash"
PRICE_CHAR = 2 / 1000
PRICE_IN, PRICE_OUT = 10 / 1e6, 25 / 1e6  # rupees per token before GST; introductory rate until the end of 2026
SPEND_LOG = ROOT / "logs" / "spend.csv"
HARD_LIMIT = 10.0  # CLAUDE.md rule 9


class OverBudget(Exception):
    pass


class BadReply(Exception):
    pass


def api_key():
    if os.environ.get("SARVAM_API_KEY"):
        return os.environ["SARVAM_API_KEY"]
    env = ROOT / ".env"
    for line in env.read_text().splitlines() if env.exists() else []:
        name, _, value = line.partition("=")
        if name.strip() == "SARVAM_API_KEY" and value.strip():
            return value.strip().strip("\"'")
    raise SystemExit("SARVAM_API_KEY is missing from .env")


def http_post(body, url=URL):
    req = urllib.request.Request(url, json.dumps(body).encode(), {"api-subscription-key": api_key(), "content-type": "application/json"})
    for attempt in (1, 2, 3):
        try:
            with urllib.request.urlopen(req, timeout=240) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if attempt == 3 or (e.code != 429 and e.code < 500):
                raise RuntimeError("Sarvam HTTP %d: %s" % (e.code, e.read()[:300].decode("utf-8", "replace"))) from None
            time.sleep(3 * attempt)
        except OSError as e:  # a timeout or a dropped line; the caller keeps the answers it already has
            raise BadReply("no reply from Sarvam (%s)" % e) from None


class Run:
    """One run with a cap. Each call reserves its worst case first, so parallel calls cannot overshoot."""

    def __init__(self, step, what, cap, post=http_post):
        if cap > HARD_LIMIT:
            raise ValueError("A run may not be allowed more than Rs %.0f" % HARD_LIMIT)
        self.step, self.what, self.cap, self.post = step, what, cap, post
        self.spent = self.reserved = 0.0
        self.calls = 0
        self.lock = threading.Lock()

    def pay(self, worst, call, price):
        with self.lock:
            if self.spent + self.reserved + worst > self.cap:
                raise OverBudget("Stopped: Rs %.2f spent, and the next call could pass the Rs %.2f cap" % (self.spent, self.cap))
            self.reserved += worst
        cost = worst  # if the reply is lost, assume the worst
        try:
            reply = call()
            cost = price(reply)
            return reply
        finally:
            with self.lock:
                self.reserved -= worst
                self.spent += cost
                self.calls += 1

    def speak(self, text, speaker, pace=1.0, language="en-IN"):
        """Return one line of narration as WAV bytes. English unless another language is asked for; never a verse."""
        if (language == "en-IN" and not text.isascii()) or "\u0965" in text:
            raise ValueError("This text may not be sent to text-to-speech: %r" % text)
        body = {"text": text, "language_code": language, "speaker": speaker, "model": VOICE_MODEL, "pace": pace,
                "speech_sample_rate": 48000, "output_audio_codec": "wav"}
        cost = len(text) * PRICE_CHAR
        return base64.b64decode(self.pay(cost, lambda: self.post(body, VOICE_URL), lambda r: cost)["audios"][0])

    def ask(self, system, user, max_tokens, effort="low", temperature=0.4, schema=None):
        """Return the JSON object the model wrote. With `schema` the shape is guaranteed, but the model answers without reasoning."""
        body = {"model": MODEL, "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}],
                "reasoning_effort": effort, "temperature": temperature, "max_tokens": max_tokens}
        if schema:
            body["response_format"] = {"type": "json_schema", "json_schema": {"name": "reply", "strict": True, "schema": schema}}
        worst = (len(system) + len(user)) / 3 * PRICE_IN + max_tokens * PRICE_OUT
        r = self.pay(worst, lambda: self.post(body), lambda r: r["usage"]["prompt_tokens"] * PRICE_IN + r["usage"]["completion_tokens"] * PRICE_OUT)
        choice = r["choices"][0]
        text = choice["message"].get("content") or ""
        if choice["finish_reason"] != "stop":
            raise BadReply("the reply was cut off (%s)" % choice["finish_reason"])
        try:
            return json.loads(text[text.index("{"):text.rindex("}") + 1])
        except ValueError:
            raise BadReply("the reply was not valid JSON") from None

    def log(self):
        SPEND_LOG.parent.mkdir(exist_ok=True)
        with SPEND_LOG.open("a", newline="") as f:
            csv.writer(f).writerow([datetime.date.today().isoformat(), self.step, "%s (%d calls)" % (self.what, self.calls), "%.2f" % self.spent, "computed from API usage"])
