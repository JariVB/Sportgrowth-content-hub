# Audio reel 21: per shot het geluid van de spreker (zelfde tijden als shots.json), korte fades, loudnorm -14 LUFS.
import json, subprocess, sys
SA, SB, OUT = sys.argv[1:4]
sh = json.load(open(__file__.replace('audio.py', 'shots.json')))
fc = []; ins = ['-i', SA, '-i', SB]
for i, s in enumerate(sh):
    src = 0 if s['who'] == 'A' else 1; d = round(round((s['t1'] - s['t0']) * 30) / 30, 4)
    fc.append(f"[{src}:a]atrim={s['t0']}:{s['t0']+d},asetpts=PTS-STARTPTS,highpass=f=80,afade=t=in:d=0.02,afade=t=out:st={d-0.04}:d=0.04[a{i}]")
fc.append(''.join(f'[a{i}]' for i in range(len(sh))) + f'concat=n={len(sh)}:v=0:a=1,loudnorm=I=-14:TP=-1.5:LRA=7[o]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[o]', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', OUT], check=True)
