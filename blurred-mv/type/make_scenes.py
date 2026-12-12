# Builds scenes.json from ../words.tsv: 1-2 eojeol per scene, hook words in amber serif italic.
import json, csv, re
HOOK = {"clear", "close", "line", "morning", "light"}  # amber hook words (max 5)
rows = list(csv.DictReader(open('../words.tsv', encoding='utf-8'), delimiter='\t'))
scenes = [{"s": 1.0, "text": "Blurred", "kind": "title"}]  # intro title card
i = 0
while i < len(rows):
    line = rows[i]['line']
    group = []
    while i < len(rows) and rows[i]['line'] == line:
        group.append(rows[i]); i += 1
    # split line into scenes of up to 2 eojeol
    for k in range(0, len(group), 2):
        chunk = group[k:k+2]
        s = float(chunk[0]['start'])
        text = ' '.join(c['word'] for c in chunk)
        words = [re.sub(r"[^a-z]", "", c['word'].lower()) for c in chunk]
        hook = any(w in HOOK for w in words)
        latin = bool(re.search(r"[A-Za-z]", text))
        scenes.append({"s": round(s, 2), "text": text, "kind": "hook" if hook else ("latin" if latin else "ko")})
scenes.sort(key=lambda d: d['s'])
json.dump(scenes, open('scenes.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(scenes), 'scenes')
