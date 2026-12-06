#!/bin/bash
# bash build.sh <IMG_3936.mov> <tmp> <map padelclips 24/11>  → reel17-mensen.mp4 (13,6 s)
# opbouw: 3 flitsende actiebeelden + hook · 3 actiebeelden met cijfers · Jari analyse + CTA
SRC=$1; T=$2; P=$3; mkdir -p $T; rm -rf $T/o; node motion.js $T/o >/dev/null
V="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,format=yuv420p"
X="$V,eq=brightness=-0.05:saturation=1.1"
E="-an -c:v libx264 -crf 16 -preset fast"
ffmpeg -nostdin -loglevel error -y -ss 120.5 -t 0.8 -i $P/IMG_3707.mov -ss 5.5 -t 0.8 -i $P/IMG_3696.mov -ss 20.0 -t 0.8 -i $P/IMG_3704.mov \
 -filter_complex "[0:v]$X[a];[1:v]$X[b];[2:v]$X[c];[a][b][c]concat=n=3:v=1:a=0[v]" -map "[v]" -t 2.4 $E $T/H.mp4
ffmpeg -nostdin -loglevel error -y -ss 4.5 -t 1.2 -i $P/IMG_3699.mov -ss 3.3 -t 1.2 -i $P/IMG_3700.mov -ss 124.3 -t 1.2 -i $P/IMG_3707.mov \
 -filter_complex "[0:v]$X[a];[1:v]$X[b];[2:v]$X[c];[a][b][c]concat=n=3:v=1:a=0[v]" -map "[v]" -t 3.6 $E $T/B.mp4
ffmpeg -nostdin -loglevel error -y -i $SRC -vf "trim=15.9:23.5,setpts=PTS-STARTPTS,$V" $E $T/C.mp4
printf "file '%s'\n" $T/H.mp4 $T/B.mp4 $T/C.mp4 > $T/list.txt
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i $T/list.txt -c copy $T/bg.mp4
# geluid als één wav (sample-exact)
ffmpeg -nostdin -loglevel error -y -i $P/IMG_3707.mov -i $SRC -filter_complex "\
[0:a]atrim=120.5:122.9,asetpts=PTS-STARTPTS,aresample=48000,volume=0.6,afade=t=out:st=2.2:d=0.2[h];\
[1:a]atrim=15.9:23.5,asetpts=PTS-STARTPTS,aresample=48000,volume=1.6,afade=t=out:st=7.3:d=0.3,adelay=6000:all=1[c];\
[h][c]amix=inputs=2:normalize=0:duration=longest,apad=whole_dur=13.6,atrim=0:13.6,volume=2.2[m]" -map "[m]" -ac 1 $T/stem.wav
python3 - $T/sfx.wav <<'P'
import math,random,struct,wave,sys
SR=48000;N=int(SR*13.6);L=[0.0]*N;random.seed(3)
def add(t0,g,d,v):
  s=int(t0*SR)
  for i in range(int(d*SR)):
    if s+i<N:L[s+i]+=g(i/SR)*v
for t0 in [0.8,1.6,2.4,3.6,4.8,6.0]:add(t0-0.1,lambda t:(random.random()*2-1)*math.sin(math.pi*min(1,t/0.25)),0.25,0.3)
for k in range(3):add(2.4+k*1.2+0.45,lambda t:math.exp(-t*12)*math.sin(2*math.pi*1046*t),0.3,0.25)
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR)
w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,x))*20000)) for x in L));w.close()
P
ffmpeg -nostdin -loglevel error -y -i $T/bg.mp4 -framerate 30 -i $T/o/o%04d.png -i $T/stem.wav -i $T/sfx.wav \
 -filter_complex "[0:v][1:v]overlay=0:0,unsharp=5:5:0.4,format=yuv420p[v];[2:a][3:a]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.85:latency=0[a]" \
 -map "[v]" -map "[a]" -t 13.6 -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 160k -movflags +faststart reel17-mensen.mp4
