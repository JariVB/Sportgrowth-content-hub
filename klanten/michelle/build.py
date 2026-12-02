# Michelle · reel bouwen uit config.json: python3 build.py <reelmap> <clipmap> <tmp> [schoon]
# segs: [clip, start, duur, geluid (1 = spraak, 0.3 = sfeer)]
import json, subprocess, sys, os
R, F, T = sys.argv[1:4]; MODE = sys.argv[4] if len(sys.argv) > 4 else 'voorbeeld'
C = json.load(open(f'{R}/config.json'))
subprocess.run(['node', os.path.dirname(os.path.abspath(__file__)) + '/motion.js', f'{R}/config.json', f'{T}/m', MODE], check=True, stdout=subprocess.DEVNULL)
V = 'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,format=yuv420p'
args, fc, n = [], [], len(C['segs'])
for i, (c, ss, du, vol) in enumerate(C['segs']):
    args += ['-ss', str(ss), '-t', str(du), '-i', f'{F}/{c}.mov']
    fc.append(f'[{i}:v]{V},setpts=PTS-STARTPTS[v{i}]')
    fc.append(f'[{i}:a]atrim=0:{du},asetpts=PTS-STARTPTS,volume={vol},afade=t=in:d=0.04,afade=t=out:st={du-0.06}:d=0.06[a{i}]')
L = sum(s[2] for s in C['segs']); tail = C['dur'] - L; last = n - 1
HAS_END = tail > 0.05
if HAS_END: fc.append(f'[{last}:v]{V},trim={C["segs"][-1][2]-0.05}:{C["segs"][-1][2]},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={tail},trim=0:{tail},gblur=sigma=18[ve]'.replace(f'[{last}:v]', f'[{n}:v]'))
args += ['-ss', str(C['segs'][-1][1]), '-t', str(C['segs'][-1][2]), '-i', f'{F}/{C["segs"][-1][0]}.mov', '-framerate', '30', '-i', f'{T}/m/m%04d.png']
fc.append(''.join(f'[v{i}]' for i in range(n)) + ('[ve]' if HAS_END else '') + f'concat=n={n+1 if HAS_END else n}:v=1:a=0,eq=contrast=1.05:saturation=1.08[base]')
fc.append(f'[base][{n+1}:v]overlay=format=auto,format=yuv420p[v]')
fc.append(''.join(f'[a{i}]' for i in range(n)) + f'concat=n={n}:v=0:a=1,highpass=f=80,acompressor=threshold=-22dB:ratio=3:attack=5:release=80,apad=pad_dur={max(tail,0)},loudnorm=I=-14:TP=-1.5[a]')
out = f'{R}/{C["naam"]}-{MODE}.mp4'
subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y'] + args + ['-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[a]',
  '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', str(C['dur']), out], check=True)
print(out)
