# Chooses the text ink per screen from the footage behind the text.
# Samples the base video (no type) at the middle of each screen, over the estimated text rectangle,
# and writes ink.json: screen start (s) -> "light" or "dark". Dark ink is used where the footage is bright.
import json, subprocess, sys
from PIL import Image
import numpy as np

VIDEO = sys.argv[1]
S = json.load(open('scenes.json', encoding='utf-8'))
NXT = [g['s'] for g in S[1:]] + [180.8]
out = {}
for i, g in enumerate(S):
    if g['kind'] == 'title':
        continue
    end = min(g['e'], NXT[i])
    t = g['s'] + min(1.0, max(0.2, (end - g['s']) / 2))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', VIDEO, '-frames:v', '1',
                    '/tmp/claude-0/s/562016869314/scratchpad/ink/f.png'], check=True)
    im = np.asarray(Image.open('/tmp/claude-0/s/562016869314/scratchpad/ink/f.png').convert('L'), dtype=float)
    rows = sorted({w.get('row', 0) for w in g['words']})
    nchars = max(sum(len(w['t']) for w in g['words'] if w.get('row', 0) == r) for r in rows)
    tw = min(1700, nchars * 88 + 60)          # estimated text width at 104px
    th = len(rows) * 120                      # estimated text height
    cx, cy = g.get('pos', [50, 50])
    cx, cy = cx * 19.2, cy * 10.8
    x0, x1 = int(max(0, cx - tw / 2)), int(min(1919, cx + tw / 2))
    y0, y1 = int(max(0, cy - th / 2)), int(min(1079, cy + th / 2))
    mean = im[y0:y1, x0:x1].mean()
    out[str(g['s'])] = 'dark' if mean > 120 else 'light'
    print(f"{g['s']:7.2f} lum {mean:6.1f} -> {out[str(g['s'])]}")
json.dump(out, open('ink.json', 'w'), indent=0)
print('dark:', sum(v == 'dark' for v in out.values()), 'of', len(out))
