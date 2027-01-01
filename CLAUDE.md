# SlokaSteps Daily: content engine

Follow these rules in every session. Work one step at a time. Show me each result and wait for my OK.

## Goal
Short videos (45-75 s, 9:16) that retell Mahabharata and Ramayana dilemmas in English, for TikTok, Instagram Reels and YouTube Shorts. The aim is audience growth. No app links, waitlists or funnels yet. Long videos come later.

## Hard rules
1. Work only in this repo. Never modify the SlokaSteps app repo.
2. Story sources: only Ganguli's Mahabharata and Griffith's Ramayana.
3. Write only from passages retrieved from those files. Every factual line carries a passage ID. A line without one is cut.
4. Retell in plain modern English. Do not copy long passages.
5. Never generate or correct Sanskrit. Use a verse only if I give you the text and its reference. Never send Sanskrit to text-to-speech.
6. Name the epic on screen: "Vyasa's Mahabharata" or "Valmiki's Ramayana".
7. I approve twice: the script, then the final video. Nothing publishes by itself.
8. Read SARVAM_API_KEY from .env. Keep .env in .gitignore. Never print or commit the key.
9. Show me the estimated cost before your first Sarvam run. Stop if a run would pass Rs 10. Log the spend.

## Tools
- Python for ingest, search and scripts. SQLite FTS5 for search.
- Script: Claude writes it (changed by SB on 2026-12-24; Sarvam ran long and dropped key points). Check: Sarvam 105B.
- Voice: Sarvam Bulbul V4 Flash. Names are respelled for the voice only, in `SAY` in engine/voice.py (SB chose "Yudhishtira" for Yudhishthira on 2026-12-24). Captions keep the normal spelling. Use this for every episode.
- Hindi versions (asked for by SB on 2026-12-24): `script.hi.json` translates the approved English line by line, with the same number of sentences, so it keeps the same passages. Sarvam 105B compares it with the English. Voice: Bulbul V4 Flash `anand_hi_documentary` at pace 1.1 (SB heard it and approved it on 2026-12-24). At most 1000 characters. Status is `status_hi`. The art is re-timed from the English recording.
- Telugu and Tamil versions (asked for by SB on 2026-12-25): the same way as Hindi, with `script.te.json` and `script.ta.json`, `status_te` and `status_ta`, and `python3 -m engine.translate <id> --lang te`. Pace 1.1. At most 1015 characters in Telugu and 1150 in Tamil. Voices: `tarun_te_narration` and `senthil_ta_documentary` (SB said to go ahead with these on 2026-12-25).
- Kannada (asked for by SB on 2026-12-29): the same way, with `script.kn.json`, `status_kn` and `--lang kn`. Pace 1.1, at most 975 characters. Voice: `chaitra_kn_narration` (SB said either sample was fine). It speaks slowly, so recordings are fitted to 73 seconds (`longest` in engine/translate.py): shorter pauses first, then at most 10% faster. The clips as recorded stay in `recorded/`. Episodes 1 to 19 and the New Year specials are made (SB said yes on 2026-12-30).
- Channel kits (asked for by SB on 2026-12-30): one channel per language. The words are in `channel/kit.json`; `python3 -m engine.channel` makes the profile picture, banner, watermark and a page of words in `out/channel-kit/<Language>/`. No links in them. SB approved the names and taglines on 2026-12-30. The logo is SB's own (sent on 2026-12-30): `data/brand/logo.jpeg`, not in the repo. English uses it as it is; the other channels get the same emblem in their own colour with the language's name in place of "DAILY".
- SB's own character pictures (sent on 2026-12-30): ten cut-out characters in `data/cast/` (not in the repo, because it is public). Episode 7 uses them in all five languages, after SB saw the trial and sent Rama for the last scene. A topic asks for them with `art` in topics.json. The first art is kept in `video/src/scenes/yudhishthira-dog.tsx`, and its videos in `out/old/`.
- Episodes 22 to 30 use this painted cut-out style where the pictures exist (asked for by SB on 2026-12-30: "Do english videos 22 - 30. See if we can use the new animations"). It replaces the looks planned for 22 to 30 below: set `art` and no `look`. Shared scenery is in `video/src/scenes/painted-parts.tsx` and `painted-places.tsx`. Episode 30 was made first; in it Duryodhana and the sage are drawn, and Karna is only a shadow, because he is only a voice there. For 22 to 29 (made on 2026-12-31) SB had no new pictures, so `python3 -m engine.wardrobe` makes the other characters from SB's ten sheets: new colours, hair, veils and props (`video/src/Wardrobe.tsx`). They go to `data/cast/` too. To use a real sheet later, save it there under the same file names and render again. The prompts for real sheets are in `out/character-prompts/` (not in the repo). Episodes 20 to 30 are made in Hindi, Telugu, Tamil and Kannada too (SB approved the scripts on 2027-01-01).
- Episodes 31 to 40 (stories chosen by SB on 2027-01-01, including Sita's fire as 40): the scripts are written and checked, and wait for SB.
- For now (asked for by SB on 2026-12-25): after a script is approved, record the English voice only. Render no videos until SB says so. Keep writing the next scripts, in all four languages. Upload finished videos to SB's Google Drive folder, not `out/upload` (the link is not kept here, because this repo is public).
- Video: Remotion. Audio mix: ffmpeg, -14 LUFS.
- Read the current Sarvam and Remotion docs before coding against them.

## Source files (ask before downloading)
- Mahabharata (text zip, 3.4 MB): https://sacred-texts.com/hin/maha/mahatxt.zip
- Ramayana (plain text, 2.3 MB): https://www.gutenberg.org/ebooks/24869.txt.utf-8
- Uttara Kanda is not covered as a book. Do not script stories from it.

## Steps (in order)
1. Ingest: split both texts into passages with IDs like MB-05-141-003 (book, section, paragraph) and RM-04-016-002 (book, canto, stanza). Keep the source URL for each. Then confirm that each of the 10 references below lands on the right story.
2. Search: given a topic, return the matching passages.
3. Script: Claude writes from those passages only, as JSON: hook, beats [text, passage_ids], closing_question, teaser {text, passage_ids}, telling. 110-180 words.
4. Check: Sarvam sees only the script and the cited passages, one call per line, and flags any claim a passage does not support.
5. Review: one Markdown file per episode with each line beside its passage. I set the status to approved.
6. Voice: approved scripts only.
7. Render: 1080x1920, captions on screen, deep navy and gold painterly look for episodes 1 to 11 (from 12 on, see the look rule under Series). Placeholder art until I supply images. Show a sloka card only if I gave a verse. Add a low tanpura bed only if I supply a licensed file.
8. I approve the video and upload it by hand. n8n and auto-publishing come later.

## topics.json (one entry per episode)
    {"id": "", "pillar": "grey_dharma", "series": {"name": "", "number": 0}, "title": "", "question": "",
     "source_refs": [{"work": "", "book": 0, "section": 0, "url": ""}],
     "canon_notes": "", "sloka": null, "cta_keyword": null, "status": "backlog"}
Status order: backlog, script_review, approved, rendered, published.

## First 10 episodes (title | closing question | passage)
1. Ekalavya's thumb | Was Drona's fee ever fair? | Adi Parva 134, https://sacred-texts.com/hin/m01/m01135.htm
2. Karna turns down Krishna | Is loyalty a virtue when your side is wrong? | Udyoga Parva 141, https://sacred-texts.com/hin/m05/m05141.htm
3. Draupadi's question | Can a man who lost himself stake anyone else? | Sabha Parva 66, https://sacred-texts.com/book/the-mahabharata-book-2-sabha-parva/section-lxvi
4. "Ashwatthama is dead" | Is a half-truth a lie? | Drona Parva 191, https://sacred-texts.com/hin/m07/m07187.htm
5. Karna's stuck wheel | Do the rules protect someone who broke them? | Karna Parva 90-91, https://sacred-texts.com/hin/m08/m08090.htm
6. The Yaksha at the lake | Which brother would you bring back? | Vana Parva 310-311, https://sacred-texts.com/hin/m03/m03310.htm
7. Yudhishthira and the dog | Would you refuse heaven for a dog? | Mahaprasthanika Parva 3, https://sacred-texts.com/hin/m17/m17003.htm
8. Rama shoots Vali from hiding | Is an arrow from cover ever dharma? | Ramayana IV.16-18, https://www.sacred-texts.com/hin/rama/ry290.htm
9. Rama accepts exile | Is obeying an unfair order a virtue? | Ramayana II.18-19, https://sacred-texts.com/hin/rama/ry096.htm
10. Vibhishana leaves Ravana | Traitor, or the only honest brother? | Ramayana VI.17, index at https://www.sacred-texts.com/hin/rama/

## Series: The Price of Dharma (agreed with SB on 2026-12-24)
- Release in story order: 1 Ekalavya, 2 Draupadi's question, 3 Yaksha, 4 Karna turns down Krishna, 5 "Ashwatthama is dead", 6 Karna's stuck wheel, 7 Yudhishthira and the dog. The Ramayana three follow as season 2: exile, Vali, Vibhishana. They keep the series name and count on as 8, 9 and 10.
- Show "The Price of Dharma · N" under the epic's name. Never "Part N of 7".
- Look: Claude picks it, and it changes after each set of episodes (SB on 2026-12-28: "You pick, keep changing looks after a set of episodes are done"). Within a set, keep the same colours, font and caption style; only the opening shot changes. Sets picked by Claude: 14 to 19 block print, 20 to 23 `paper`, 24 to 27 a new look, 28 to 30 another new look. Set `look` in topics.json; no `look` means navy and gold. Never change how a finished episode looks. The epic's name, the series line and the voices stay the same. Episode 12 is `puppet`: a lit shadow-puppet theatre, captions on the curtain at the top. Episode 13 is `scroll`: a painted cloth scroll that winds sideways, ink captions below the picture. Episodes 14 to 19 are `block`: a carved block print in black, cream and blood red with thick, rough lines (approved by SB for episode 14 on 2026-12-25), words in wood type above the print, and an ink roller that brings in each scene. Episodes 20 to 23 are `paper`: layered cut paper with soft shadows, large rounded captions at the top.
- New Year specials (asked for by SB on 2026-12-30): `yayatis-youth` for 30 December, `elephant-at-the-pit` for 31 December and `vishvamitra-starts-again` for 1 January, in the `block` look. SB posts them as extra videos beside the daily episode. In English, Hindi, Telugu, Tamil and Kannada. They are 100, 101 and 102 in topics.json, but the screen shows "The Price of Dharma · New Year" (`series.label`).
- Every video must make sense alone. After the closing question, one short "Next:" line points to the next episode. It cites passages and is checked like any other line.

## Hooks and pacing (asked for by SB on 2026-12-27; from episode 20 on)
Goal: stop the scroll in the first 2 seconds and keep people to the end. Leave the scripts of episodes 1 to 5 as they are. Episodes 6 to 19 get only a new hook line and a new opening picture (SB's OK on 2026-12-29, after the first five got 118 to 1,306 views); the rest of each story stays the same.
- Hook, 0-2 s: frame 1 already shows the hook text and movement. No title card, greeting or intro. The series label stays small at the top. The voice starts within half a second and says the hook.
- `hook_text` is 8 words or fewer, large, clear of the app buttons, and works with the sound off. It raises a question that is answered only in the last third, and never gives away the ending. It is true to the source and cites passages.
- Never open with "Once upon a time", "Long ago", "Have you ever wondered" or "In the Mahabharata".
- `hook_type`, never the same twice in a row: shock, you-dilemma, cold-dialogue, impossible-choice, broken-expectation, high-stakes, object-first.
- Also vary the opening shot (close-up, wide, object), the first sound (drum, bell, silence) and the ending (A-or-B question, "what would you do", next-episode teaser). Keep the same colours, font and caption style within a set of episodes (see Look above).
- Pacing: 2-8 s says who this is and what is at stake. Something visibly changes every 3-4 seconds. The biggest reversal comes about two-thirds in. End on the closing question, then a one-line teaser. Aim for 45-60 seconds, which is at most 145 words.
- Steps, waiting for SB's OK at each: (1) five hooks of five different types, each scored 1-5 on curiosity, clear in 2 seconds, true to source and no spoiler, with one recommended; (2) the script; (3) a 3-second preview of the opening; (4) the full video.
- Save `hook_type` and `hook_text` in topics.json. `results.csv` holds episode, hook_type, chose-to-view %, average % viewed and comments; SB supplies the numbers.

## Done means
- Episode 1 goes from topics.json to an MP4. Build and test with it before touching the other nine.
- Every line in its script opens to a real passage.
- No key and no model-written Sanskrit anywhere in the repo.
