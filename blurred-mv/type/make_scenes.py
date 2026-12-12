# Builds scenes.json from ../words.tsv.
# A screen (group) holds up to 3 eojeol. Each eojeol pops in on its own word start.
# The whole screen changes when the next group starts.
import json, csv, re
HOOK = {"clear", "close", "line", "morning", "light"}  # amber hook words (max 5)
MAX_PER_SCREEN = 3
rows = list(csv.DictReader(open('../words.tsv', encoding='utf-8'), delimiter='\t'))
# intro credit: "NØX Present" only (no song title); small, thin, left third, 0:02–0:12.9 (motion-design BLURRED_KEYFRAMES)
groups = [{"s": 2.0, "e": 12.9, "kind": "title", "words": [{"t": "NØX", "s": 2.0}, {"t": "Present", "s": 2.4}]}]
i = 0
while i < len(rows):
    line = rows[i]['line']; line_rows = []
    while i < len(rows) and rows[i]['line'] == line:
        line_rows.append(rows[i]); i += 1
    # an all-English line of up to 5 eojeol stays on one screen ("Nothing's clear but you tonight");
    # each eojeol still pops on its own start
    all_latin = all(re.search(r"[A-Za-z]", r['word']) for r in line_rows)
    step = 5 if (all_latin and len(line_rows) <= 5) else MAX_PER_SCREEN
    for k in range(0, len(line_rows), step):
        chunk = line_rows[k:k+step]
        words = [{"t": c['word'], "s": round(float(c['start']), 2)} for c in chunk]
        keys = [re.sub(r"[^a-z]", "", c['word'].lower()) for c in chunk]
        latin = any(re.search(r"[A-Za-z]", c['word']) for c in chunk)
        kind = "hook" if any(x in HOOK for x in keys) else ("latin" if latin else "ko")
        last_end = round(float(chunk[-1]['end']), 2)
        groups.append({"s": words[0]['s'], "e": last_end + 0.25, "kind": kind, "words": words})
# dance break (PLAN §5-5): one large fragment per break clip, popped on the beat
BREAK_STARTS = [94.0, 97.83, 101.42, 105.02, 108.62, 112.22, 115.82, 119.42, 123.35]
BREAK_WORDS = ["Blurred", "clear", "close", "line", "light", "morning", "Stay", "tonight"]
for k in range(8):
    w = BREAK_WORDS[k]
    kind = "hook" if w.lower() in HOOK else "latin"
    groups.append({"s": BREAK_STARTS[k] + 0.12, "e": BREAK_STARTS[k + 1] - 0.05, "kind": kind,
                   "words": [{"t": w, "s": BREAK_STARTS[k] + 0.12}], "break": True})
groups.sort(key=lambda g: g['s'])
json.dump(groups, open('scenes.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(groups), 'screens;', sum(len(g['words']) for g in groups), 'eojeol')
