#!/bin/bash
# bash build.sh <map clips 2/12> <tmp>  → reel18-bts-fitness.mp4 (stil + swooshes; muziek in Instagram uit de Sound Collection)
F=$1; T=$2; mkdir -p $T/s; rm -rf $T/o; node motion.js $T/o >/dev/null
V="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,format=yuv420p"
L=$T/list.txt; : > $L; i=0
python3 -c "import json;[print(s[0],s[1],s[3]) for s in json.load(open('shots.json'))]" | while read c ss d; do
 o=$T/s/$(printf %02d $i).mp4
 if [ "$c" = END ]; then ffmpeg -nostdin -loglevel error -y -f lavfi -i color=c=0x0d1b3e:s=1080x1920:r=30:d=$d -vf format=yuv420p -an -c:v libx264 -crf 16 -preset fast $o
 else ffmpeg -nostdin -loglevel error -y -i $F/$c.mov -vf "trim=$ss:$(python3 -c "print($ss+$d)"),setpts=PTS-STARTPTS,$V" -an -c:v libx264 -crf 16 -preset fast $o; fi
 echo "file '$o'" >> $L; i=$((i+1))
done
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i $L -c copy $T/bg.mp4
DUR=$(python3 -c "import json;print(sum(s[3] for s in json.load(open('shots.json'))))")
python3 - $T/sfx.wav $DUR <<'P'
import math,random,struct,wave,sys,json
SR=48000;D=float(sys.argv[2]);N=int(SR*D);L=[0.0]*N;random.seed(5)
def add(t0,g,d,v):
  s=int(t0*SR)
  for i in range(int(d*SR)):
    if 0<=s+i<N:L[s+i]+=g(i/SR)*v
t=0
for s in json.load(open('shots.json'))[:-1]:
  t+=s[3];add(t-0.12,lambda x:(random.random()*2-1)*math.sin(math.pi*min(1,x/0.22)),0.22,0.25)
add(t+0.1,lambda x:math.exp(-x*5)*(math.sin(2*math.pi*880*x)+0.5*math.sin(2*math.pi*1320*x)),0.8,0.25)
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR)
w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,x))*20000)) for x in L));w.close()
P
ffmpeg -nostdin -loglevel error -y -i $T/bg.mp4 -framerate 30 -i $T/o/o%04d.png -i $T/sfx.wav \
 -filter_complex "[0:v][1:v]overlay=0:0,unsharp=5:5:0.4,format=yuv420p[v]" -map "[v]" -map 2:a -t $DUR -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 160k -movflags +faststart reel18-bts-fitness.mp4
