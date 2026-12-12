# Builds scenes.json from ../words.tsv.
# One screen per lyric line (SRT line), so a line never shares a screen with the next line.
# Exception: the first two lines (줄내림 1–2, one 소절) share one screen, shown as two rows.
# Lines longer than 4 eojeol are split into two rows inside the same screen.
# Each eojeol pops in on its own word start. Screens hold until the next line or 2s after the last word.
# Dance break (94–123.35s): no text at all; the break is visual only.
# Optional per-screen "pos" [x%, y%] places the screen clear of the object; default is centre.
import json, csv, re
HOOK = {"clear", "close", "line", "morning", "light"}  # amber hook words
HOLD_AFTER = 2.0    # seconds a screen stays after its last word (capped by the next screen)
ROW_MAX = 6         # eojeol per visual row before wrapping (lines are kept on one row)
DEFAULT_POS = [26, 46]   # left of centre: the object sits right of centre in most shots
POS = {                  # frame review overrides: screen start (s) -> [x%, y%]
    45.14: [50, 16], 46.96: [50, 16], 48.90: [50, 16], 50.56: [50, 16],   # object centred: text in top band
    52.34: [50, 84],                                                       # hook line in bottom band
    69.88: [50, 16],                                                       # rings at both edges
    71.70: [74, 46],                                                       # rings on the left
    78.94: [50, 16],                                                       # rings centre-left
    86.56: [24, 46], 88.26: [24, 46],                                      # rings reaching the left
    90.14: [50, 16],
    92.02: [50, 88],
    158.54: [30, 46],                                                      # line ends clear of the bright slats                                                       # glowing ring fills centre
}

rows = list(csv.DictReader(open('../words.tsv', encoding='utf-8'), delimiter='\t'))

# intro credit: "NØX Present" only
groups = [{"s": 2.0, "e": 12.9, "kind": "title", "words": [{"t": "NØX", "s": 2.0, "row": 0}, {"t": "Present", "s": 2.4, "row": 0}]}]

# group the word rows by SRT line
lines = []
i = 0
while i < len(rows):
    line = rows[i]['line']; line_rows = []
    while i < len(rows) and rows[i]['line'] == line:
        line_rows.append(rows[i]); i += 1
    lines.append(line_rows)

def row_split(words):
    """Split a line into two visual rows when it is longer than 10 characters, cutting where the two rows balance."""
    n = len(words)
    lens = [len(re.sub(r"\s", "", w['word'])) for w in words]
    chars = sum(lens)
    if n <= 1 or (chars <= 10 and n <= ROW_MAX):
        return [words]
    if all(re.search(r"[A-Za-z]", w['word']) for w in words):
        return [words]   # an all-English line stays on one row (it sits in the bottom band)
    best_k, best_d = 1, None
    for k in range(1, n):
        d = abs(sum(lens[:k]) - sum(lens[k:]))
        if best_d is None or d < best_d:
            best_k, best_d = k, d
    return [words[:best_k], words[best_k:]]

def make_screen(line_groups):
    """line_groups: list of SRT lines that share one screen (each becomes its own row set)."""
    words = []; row = 0; start = None; last_end = None
    for line_rows in line_groups:
        for r in row_split(line_rows):
            for c in r:
                w = {"t": c['word'], "s": round(float(c['start']), 2), "row": row}
                words.append(w)
            row += 1
        start = start if start is not None else float(line_rows[0]['start'])
        last_end = float(line_rows[-1]['end'])
    keys = [re.sub(r"[^a-z]", "", w['t'].lower()) for w in words]
    latin = any(re.search(r"[A-Za-z]", w['t']) for w in words)
    kind = "hook" if any(k in HOOK for k in keys) else ("latin" if latin else "ko")
    return {"s": round(start, 2), "e": round(last_end + HOLD_AFTER, 2), "kind": kind, "words": words}

# first two SRT lines = one 소절 (one screen, two rows)
groups.append(make_screen([lines[0], lines[1]]))
for line_rows in lines[2:]:
    groups.append(make_screen([line_rows]))

import os
INK = json.load(open('ink.json', encoding='utf-8')) if os.path.exists('ink.json') else {}
BREAK_START = 94.0   # no lyric may be on screen once the dance break starts
LADDER_START = 123.0  # the ladder section (4막) begins after the break; text is left-anchored from here
for g in groups:
    if g['kind'] != 'title' and g['s'] < BREAK_START:
        g['e'] = min(g['e'], BREAK_START - 0.2)
for g in groups:
    if g['kind'] == 'title':
        continue
    g['pos'] = POS.get(g['s'], DEFAULT_POS)
    g['ink'] = INK.get(str(g['s']), 'light')   # from ink.py: dark ink over bright footage
    # from the ladder section (after the dance break) the text stays on the left
    if g['s'] >= LADDER_START:
        g['anchor'] = 'left'
        g['pos'] = [DEFAULT_POS[0], g['pos'][1]] if g['pos'] == DEFAULT_POS else g['pos']
groups.sort(key=lambda g: g['s'])
json.dump(groups, open('scenes.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(groups), 'screens;', sum(len(g['words']) for g in groups), 'eojeol')
