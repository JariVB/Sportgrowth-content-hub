# Michelle · reel bouwen uit config.json: python3 build.py <reelmap> <clipmap> <tmp> [schoon]
# segs: [clip, start, duur, volume] = beeld + geluid uit dezelfde clip.
# Of apart: vsegs [clip, start, duur] (beeld) + asegs [clip, start, duur, volume] (geluid, bv. stem van een lid onder actiebeelden).
import json, subprocess, sys, os
R, F, T = sys.argv[1:4]; MODE = sys.argv[4] if len(sys.argv) > 4 else 'voorbeeld'
C = json.load(open(f'{R}/config.json'))
subprocess.run(['node', os.path.dirname(os.path.abspath(__file__)) + '/motion.js', f'{R}/config.json', f'{T}/m', MODE], check=True, stdout=subprocess.DEVNULL)
V = 'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,format=yuv420p'
vsegs = C.get('vsegs') or [s[:3] for s in C['segs']]
asegs = C.get('asegs') or C['segs']
args, fc, k = [], [], 0
vl, al = [], []
for c, ss, du in vsegs:
    args += ['-ss', str(ss), '-t', str(du), '-i', f'{F}/{c}.mov']; fc.append(f'[{k}:v]{V},setpts=PTS-STARTPTS[v{k}]'); vl.append(f'[v{k}]'); k += 1
for c, ss, du, vol in asegs:
    args += ['-ss', str(ss), '-t', str(du), '-i', f'{F}/{c}.mov']
    fc.append(f'[{k}:a]atrim=0:{du},asetpts=PTS-STARTPTS,volume={vol},afade=t=in:d=0.04,afade=t=out:st={du-0.06}:d=0.06[a{k}]'); al.append(f'[a{k}]'); k += 1
L = sum(s[2] for s in vsegs); tail = round(C['dur'] - L, 3)
if tail > 0.05:
    c, ss, du = vsegs[-1]
    args += ['-ss', str(ss), '-t', str(du), '-i', f'{F}/{c}.mov']
    fc.append(f'[{k}:v]{V},trim={du-0.05}:{du},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={tail},trim=0:{tail},gblur=sigma=18[ve]'); vl.append('[ve]'); k += 1
args += ['-framerate', '30', '-i', f'{T}/m/m%04d.png']
fc.append(''.join(vl) + f'concat=n={len(vl)}:v=1:a=0,eq=contrast=1.05:saturation=1.08[base]')
fc.append(f'[base][{k}:v]overlay=format=auto,format=yuv420p[v]')
fc.append(''.join(al) + f'concat=n={len(al)}:v=0:a=1,highpass=f=80,acompressor=threshold=-22dB:ratio=3:attack=5:release=80,apad=pad_dur={max(tail,0.1)},loudnorm=I=-14:TP=-1.5[a]')
out = f'{R}/{C["naam"]}-{MODE}.mp4'
subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y'] + args + ['-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[a]',
  '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-t', str(C['dur']), out], check=True)
print(out)
