#!/usr/bin/env python3
"""Build the SILK background track from looping video plates, then composite the lyric layer and song.

  python3 build_bg.py bg        -> renders/bg.mp4      (plates on the shots.json timeline)
  python3 build_bg.py final     -> renders/silk.mp4    (bg + text layer + audio)

Plates: plates/<name>.mp4 (10 s seamless loops). Missing video falls back to plates/<name>.jpg.
Text layer: renders/text1.mov + renders/text2.mov (ProRes 4444 with alpha from render-video.mjs --alpha).
"""
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
FPS, DUR = 30, 194.8
# SILK_FMT=reels -> vertical 1080x1920 (centre crop of the 16:9 plates), files suffixed _reels
REELS = os.environ.get('SILK_FMT') == 'reels'
W, H = (1080, 1920) if REELS else (1920, 1080)
SUF = '_reels' if REELS else ''
AUDIO = os.environ.get('SILK_AUDIO', os.path.join(HERE, 'audio', 'silk.mp3'))


def srt_hooks():
    """Second half of each 'Silk on, silk off' line: the plate goes dark."""
    txt = open(os.path.join(HERE, 'lyrics.srt'), encoding='utf8').read().replace('\r', '')
    out = []
    for b in txt.strip().split('\n\n'):
        m = re.search(r'(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)\n(.*)', b, re.S)
        if not m: continue
        g = [int(x) for x in m.groups()[:8]]
        s = g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000
        e = g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000
        if re.match(r'Silk on, silk off', m.group(9).strip(), re.I):
            out.append(((s + e) / 2, e + 0.4))
    return out


def bg():
    shots = json.load(open(os.path.join(HERE, 'shots.json')))['shots']
    hooks = srt_hooks()
    inputs, chains = [], []
    segs = []
    for i, (s, key, fade, tr) in enumerate(shots):
        end = shots[i + 1][0] if i + 1 < len(shots) else DUR
        nfade = shots[i + 1][2] if i + 1 < len(shots) else 0
        segs.append((s, end, key, fade, nfade, tr))
    for i, (s, end, key, fade, nfade, tr) in enumerate(segs):
        length = end - s + max(nfade, 0.04)
        plate = key.split(':')[-1]
        vid = os.path.join(HERE, 'plates', plate + '.mp4')
        if key == 'black':
            inputs += ['-f', 'lavfi', '-t', f'{length:.3f}', '-i', f'color=c=black:s={W}x{H}:r={FPS}']
            chain = f'[{i}:v]format=yuv420p,setsar=1'
        else:
            if os.path.exists(vid):
                inputs += ['-stream_loop', '-1', '-t', f'{length:.3f}', '-i', vid]
            else:
                inputs += ['-loop', '1', '-framerate', str(FPS), '-t', f'{length:.3f}', '-i', os.path.join(HERE, 'plates', plate + '.jpg')]
            d = max(length, 1)
            sgn = 1 if i % 2 else -1
            # slow pan across a 1.10x frame, alternating direction per shot
            if REELS:  # cover 1080x1920 from a 16:9 plate; gentle pan around the centre
                sh = int(H * 1.06) // 2 * 2
                chain = (f'[{i}:v]fps={FPS},scale=-2:{sh},setsar=1,'
                         f"crop={W}:{H}:x='(iw-{W})/2+{sgn}*(t/{d:.2f}-0.5)*{W*0.22:.0f}':y='(ih-{H})/2-(t/{d:.2f}-0.5)*(ih-{H})*0.6',format=yuv420p")
            else:
                chain = (f'[{i}:v]fps={FPS},scale={int(W*1.10)}:{int(H*1.10)},setsar=1,'
                         f"crop={W}:{H}:x='(iw-{W})/2+{sgn}*(t/{d:.2f}-0.5)*(iw-{W})*0.8':y='(ih-{H})/2-(t/{d:.2f})*(ih-{H})*0.3',format=yuv420p")
            if plate == 'bridge':
                chain += ',eq=brightness=-0.05:contrast=1.15'
            if key.startswith('hook:'):
                for a, b in hooks:
                    if a < end and b > s:
                        la, lb = max(a - s, 0), min(b - s, length)
                        chain += f",lutyuv=y='val*0.12':u='128+(val-128)*0.3':v='128+(val-128)*0.3':enable='between(t,{la:.3f},{lb:.3f})'"
        chain += f',trim=duration={length:.3f},setpts=PTS-STARTPTS[s{i}]'
        chains.append(chain)
    # crossfade chain
    cur, t_acc = 's0', segs[0][1] - segs[0][0]
    for i in range(1, len(segs)):
        f = max(segs[i][3], 0.04)
        off = t_acc
        chains.append(f'[{cur}][s{i}]xfade=transition={segs[i][5]}:duration={f:.3f}:offset={off:.3f}[x{i}]')
        cur = f'x{i}'
        t_acc += segs[i][1] - segs[i][0]
    chains.append(f'[{cur}]noise=alls=7:allf=t,trim=duration={DUR},setpts=PTS-STARTPTS,format=yuv420p[out]')
    out = os.path.join(HERE, 'renders', f'bg{SUF}.mp4')
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-filter_complex', ';'.join(chains), '-map', '[out]',
           '-r', str(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', out]
    subprocess.run(cmd, check=True)
    print('->', out)


def final():
    r = os.path.join(HERE, 'renders')
    lst = os.path.join(r, f'text{SUF}.txt')
    open(lst, 'w').write(f"file 'text1{SUF}.mov'\nfile 'text2{SUF}.mov'\n")
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', os.path.join(r, f'text{SUF}.mov')], check=True)
    out = os.path.join(r, f'silk{SUF}.mp4')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(r, f'bg{SUF}.mp4'), '-i', os.path.join(r, f'text{SUF}.mov'), '-i', AUDIO,
                    '-filter_complex', '[0:v][1:v]overlay=format=auto,format=yuv420p[v]', '-map', '[v]', '-map', '2:a',
                    '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-c:a', 'aac', '-b:a', '256k', '-shortest',
                    '-movflags', '+faststart', out], check=True)
    print('->', out)


if __name__ == '__main__':
    {'bg': bg, 'final': final}[sys.argv[1]]()
