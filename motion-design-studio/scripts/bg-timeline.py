#!/usr/bin/env python3
r"""Background track for a lyric video, built from clips named by SRT time.

Naming rule (zero-padded, so sorting by name = timeline order):
    <MMmSSsmmm>_<first lyric of the clip>.mp4     e.g. 00m13s400_불빛이 번진 유리창.mp4
    <MMmSSsmmm>_<label>.mp4  for stretches with no lyrics   e.g. 01m34s000_break-01.mp4
The time is where the clip starts on the song timeline. Characters that are not allowed in file
names (/ \ : * ? " < > |) are dropped from the lyric. The older form BG_<start>-<end>_<section>.mp4 still works.

Commands
  names  <song.srt> <clips>             print the file name for each clip
         clips = "1-4,5-8,9-16,@94.0:break-01,@97.6:break-02,..."
         a-b   = the clip covers SRT lines a..b and is named after line a's lyric
         @T:label = a clip starting at T seconds with no lyric (intro, dance break, outro)
  build  <clip_dir> <out.mp4> [--duration S] [--size 1920x1080] [--fps 30] [--xfade 0]
         Each clip covers the song from its start time until the next clip's start
         (the last one until its own end time, or --duration). A clip shorter than its slot
         is looped; that is seamless when the clip's first and last frames are the same image.
         A clip longer than its slot is cut. Time before the first clip is black.
         --xfade S cross-dissolves S seconds into each clip, centred on its start time.
         --fit stretch   retime every clip to exactly fill its slot (slow-motion or speed-up with
                         motion interpolation) instead of looping/cutting. Use this for chained clips
                         (each clip's last frame = the next clip's first frame), so the journey never jumps.
"""
import os, re, sys, subprocess, tempfile

PAT = re.compile(r'BG_(\d+)m(\d+)s(\d+)-(\d+)m(\d+)s(\d+)(?:_([^.]*))?\.(mp4|mov|webm|mkv)$', re.I)
PAT2 = re.compile(r'(\d+)m(\d+)s(\d+)_(.+)\.(mp4|mov|webm|mkv)$', re.I)
BAD = re.compile(r'[\\/:*?"<>|\x00-\x1f]')

def fmt(t):
    ms = round(t * 1000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{m:02d}m{s:02d}s{ms:03d}'

def srt_lines(path):
    txt = open(path, encoding='utf-8-sig').read().replace('\r', '')
    out = []
    for block in re.split(r'\n\s*\n', txt.strip()):
        rows = block.split('\n')
        for i, r in enumerate(rows):
            if '-->' in r:
                out.append(' '.join(x.strip() for x in rows[i + 1:] if x.strip()))
                break
    return out

def srt_times(path):
    txt = open(path, encoding='utf-8-sig').read().replace('\r', '')
    out = []
    for block in re.split(r'\n\s*\n', txt.strip()):
        m = re.search(r'(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)', block)
        if m:
            g = list(map(int, m.groups()))
            out.append((g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000, g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000))
    return out

def cmd_names(srt, spec):
    times, texts = srt_times(srt), srt_lines(srt)
    for part in [p.strip() for p in spec.split(',') if p.strip()]:
        if part.startswith('@'):
            t, label = part[1:].split(':', 1)
            print(f'{fmt(float(t))}_{label}.mp4')
            continue
        rng = part.split(':')[0]
        a, b = (int(x) for x in rng.split('-')) if '-' in rng else (int(rng),) * 2
        lyric = re.sub(r'\s+', ' ', BAD.sub('', texts[a - 1])).strip().rstrip('.')
        print(f'{fmt(times[a - 1][0])}_{lyric}.mp4   (SRT {a}-{b})')

def opt(args, name, default):
    return args[args.index(name) + 1] if name in args else default

def cmd_build(d, out, args):
    clips = []
    for f in sorted(os.listdir(d)):
        m, m2 = PAT.match(f), PAT2.match(f)
        if m:
            g = m.groups()
            s = int(g[0]) * 60 + int(g[1]) + int(g[2]) / 1000
            e = int(g[3]) * 60 + int(g[4]) + int(g[5]) / 1000
        elif m2:
            g = m2.groups()
            s = int(g[0]) * 60 + int(g[1]) + int(g[2]) / 1000
            e = None  # runs until the next clip, or --duration
        else:
            continue
        clips.append((s, e, os.path.join(d, f)))
    if not clips:
        sys.exit('no clips named MMmSSsmmm_<lyric>.mp4 (or BG_<start>-<end>_*.mp4) in ' + d)
    clips.sort()
    W, H = opt(args, '--size', '1920x1080').split('x'); fps = opt(args, '--fps', '30')
    X = float(opt(args, '--xfade', '0'))
    if '--duration' not in args and clips[-1][1] is None:
        sys.exit('the last clip has no end time in its name: pass --duration <song length>')
    total = float(opt(args, '--duration', clips[-1][1]))
    if clips[0][0] > 0.001:
        clips.insert(0, (0.0, clips[0][0], None))  # black lead-in
    tmp = tempfile.mkdtemp(prefix='bgtl-')
    segs = []
    for i, (s, e, f) in enumerate(clips):
        end = clips[i + 1][0] if i + 1 < len(clips) else total
        # each segment runs X/2 longer on both sides so the dissolve is centred on the cut
        a = max(0.0, s - X / 2) if i else 0.0
        b = min(total, end + X / 2) if i + 1 < len(clips) else total
        dur = b - a
        seg = os.path.join(tmp, f'{i:03d}.mp4')
        vf = f'scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={fps},setsar=1,format=yuv420p'
        src = ['-f', 'lavfi', '-i', f'color=black:s={W}x{H}:r={fps}'] if f is None else ['-stream_loop', '-1', '-i', f]
        if f is not None and opt(args, '--fit', 'loop') == 'stretch':
            sd = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f],
                                      capture_output=True, text=True, check=True).stdout.strip())
            k = dur / sd  # >1 slows the clip down, <1 speeds it up
            src = ['-i', f]
            vf = (f'setpts={k:.6f}*PTS,minterpolate=fps={fps}:mi_mode=mci:mc_mode=aobmc:vsbmc=1,tpad=stop_mode=clone:stop_duration=1,'
                  + vf)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', *src, '-t', f'{dur:.4f}', '-an', '-vf', vf,
                        '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', seg], check=True)
        segs.append((seg, a, dur))
        print(f'{s:8.3f}-{end:8.3f}s  {os.path.basename(f) if f else "(black)"}')
    if X <= 0 or len(segs) == 1:
        lst = os.path.join(tmp, 'list.txt')
        open(lst, 'w').write(''.join("file '" + p.replace("'", "'\\''") + "'\n" for p, _, _ in segs))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', out], check=True)
    else:
        ins, fc, prev, acc = [], [], '[0:v]', segs[0][2]
        for p, _, _ in segs:
            ins += ['-i', p]
        for i in range(1, len(segs)):
            off = acc - X
            fc.append(f'{prev}[{i}:v]xfade=transition=fade:duration={X}:offset={off:.4f}[x{i}]')
            prev = f'[x{i}]'; acc = off + segs[i][2]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', prev,
                        '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-t', f'{total:.4f}', out], check=True)
    print('->', out)

if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) >= 3 and a[0] == 'names':
        cmd_names(a[1], a[2])
    elif len(a) >= 3 and a[0] == 'build':
        cmd_build(a[1], a[2], a[3:])
    else:
        print(__doc__)
