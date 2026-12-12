# Builds scenes.json from ../words.tsv.
# A screen (group) holds up to 3 eojeol. Each eojeol pops in on its own word start.
# The whole screen changes when the next group starts.
import json, csv, re
HOOK = {"clear", "close", "line", "morning", "light"}  # amber hook words (max 5)
MAX_PER_SCREEN = 3
rows = list(csv.DictReader(open('../words.tsv', encoding='utf-8'), delimiter='\t'))
groups = [{"s": 1.0, "kind": "title", "words": [{"t": "Blurred", "s": 1.0}]}]
i = 0
while i < len(rows):
    line = rows[i]['line']; line_rows = []
    while i < len(rows) and rows[i]['line'] == line:
        line_rows.append(rows[i]); i += 1
    for k in range(0, len(line_rows), MAX_PER_SCREEN):
        chunk = line_rows[k:k+MAX_PER_SCREEN]
        words = [{"t": c['word'], "s": round(float(c['start']), 2)} for c in chunk]
        keys = [re.sub(r"[^a-z]", "", c['word'].lower()) for c in chunk]
        latin = any(re.search(r"[A-Za-z]", c['word']) for c in chunk)
        kind = "hook" if any(x in HOOK for x in keys) else ("latin" if latin else "ko")
        groups.append({"s": words[0]['s'], "kind": kind, "words": words})
groups.sort(key=lambda g: g['s'])
json.dump(groups, open('scenes.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(groups), 'screens;', sum(len(g['words']) for g in groups), 'eojeol')
