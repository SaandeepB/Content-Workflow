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
- Look: from episode 12 on, change the style so viewers don't take a new video for one they have seen (asked for by SB on 2026-12-25). Set `look` in topics.json; no `look` means navy and gold. Never change how a finished episode looks. The epic's name, the series line and the voices stay the same. Episode 12 is `puppet`: a lit shadow-puppet theatre, captions on the curtain at the top. Episode 13 is `scroll`: a painted cloth scroll that winds sideways, ink captions below the picture. Episode 14 will be a carved block print in black, cream and blood red with thick, rough lines (approved by SB on 2026-12-25, not built yet).
- Every video must make sense alone. After the closing question, one short "Next:" line points to the next episode. It cites passages and is checked like any other line.

## Done means
- Episode 1 goes from topics.json to an MP4. Build and test with it before touching the other nine.
- Every line in its script opens to a real passage.
- No key and no model-written Sanskrit anywhere in the repo.
