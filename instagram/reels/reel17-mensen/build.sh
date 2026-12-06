#!/bin/bash
# bash build.sh <IMG_3936.mov> <tmp> <map padelclips 24/11>  → reel17-mensen.mp4 (14,8 s)
# deur-shot 12.6-15.8 · kaarten 4 s · Jari 15.9-23.5 (bron) · overlay uit motion.js
SRC=$1; T=$2; mkdir -p $T; rm -rf $T/o; node motion.js $T/o >/dev/null
V="scale=1080:1920:flags=lanczos,fps=30,setsar=1,format=yuv420p"
E="-c:v libx264 -crf 16 -preset fast -c:a aac -ar 48000 -ac 1 -b:a 160k"
ffmpeg -nostdin -loglevel error -y -i $SRC -vf "trim=12.6:15.8,setpts=PTS-STARTPTS,$V" -af "atrim=12.6:15.8,asetpts=PTS-STARTPTS,volume=0.5" $E $T/A.mp4
# kaarten: 1 s navy (affiche) + 3 x 1 s eigen actiebeelden padeltraining 24/11 (map $3)
P=$3; X="$V,eq=brightness=-0.06:saturation=1.1"
ffmpeg -nostdin -loglevel error -y -f lavfi -i color=c=0x0d1b3e:s=1080x1920:r=30:d=1 -ss 8.0 -t 1 -i $P/IMG_3697.mov -ss 3.5 -t 1 -i $P/IMG_3700.mov -ss 122.0 -t 1 -i $P/IMG_3707.mov -f lavfi -i anullsrc=r=48000:cl=mono \
 -filter_complex "[0:v]format=yuv420p,setsar=1[a];[1:v]$X[b];[2:v]$X[c];[3:v]$X[d];[a][b][c][d]concat=n=4:v=1:a=0[v]" -map "[v]" -map 4:a -t 4 $E $T/B.mp4
ffmpeg -nostdin -loglevel error -y -i $SRC -vf "trim=15.9:23.5,setpts=PTS-STARTPTS,$V" -af "atrim=15.9:23.5,asetpts=PTS-STARTPTS,volume=1.6,afade=t=out:st=7.3:d=0.3" $E $T/C.mp4
printf "file '%s'\nfile '%s'\nfile '%s'\n" $T/A.mp4 $T/B.mp4 $T/C.mp4 > $T/list.txt
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i $T/list.txt -c copy $T/bg.mp4
python3 - $T/sfx.wav <<'P'
import math,random,struct,wave,sys
SR=48000;N=int(SR*14.8);L=[0.0]*N;random.seed(3)
def add(t0,g,d,v):
  s=int(t0*SR)
  for i in range(int(d*SR)):
    if s+i<N:L[s+i]+=g(i/SR)*v
for k in range(4):add(3.2+k*1.0,lambda t:(random.random()*2-1)*math.sin(math.pi*min(1,t/0.25)),0.25,0.35)
for k in range(1,4):add(3.2+k*1.0+0.45,lambda t:math.exp(-t*12)*math.sin(2*math.pi*1046*t),0.3,0.25)
add(3.2+0.45,lambda t:math.exp(-t*8)*math.sin(2*math.pi*180*t),0.35,0.4)
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR)
w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,x))*20000)) for x in L));w.close()
P
# geluid apart als één wav (sample-exact; concat van aac-stukken verschuift het geluid)
ffmpeg -nostdin -loglevel error -y -i $SRC -filter_complex "[0:a]atrim=12.6:15.8,asetpts=PTS-STARTPTS,aresample=48000,volume=0.5[a];[0:a]atrim=15.9:23.5,asetpts=PTS-STARTPTS,aresample=48000,volume=1.6,afade=t=out:st=7.3:d=0.3,adelay=7200:all=1[c];[a][c]amix=inputs=2:normalize=0:duration=longest,apad=whole_dur=14.8,atrim=0:14.8,volume=2.2[m]" -map "[m]" -ac 1 $T/stem.wav
ffmpeg -nostdin -loglevel error -y -i $T/bg.mp4 -framerate 30 -i $T/o/o%04d.png -i $T/stem.wav -i $T/sfx.wav \
 -filter_complex "[0:v][1:v]overlay=0:0,unsharp=5:5:0.4,format=yuv420p[v];[2:a][3:a]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.85:latency=0[a]" \
 -map "[v]" -map "[a]" -t 14.8 -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 160k -movflags +faststart reel17-mensen.mp4
