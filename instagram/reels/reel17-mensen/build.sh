#!/bin/bash
# bash build.sh <IMG_3936.mov> <tmp> <map met pen/kalken/mvp.mp4 + gpen/gkal/gmvp.mp4 (schermopnames posts + grids)>  → reel17-mensen.mp4 (15,7 s)
# opbouw: 3 flitsende voorbeelden + hook · 3 voorbeelden met cijfers + bron · Jari analyse + CTA
SRC=$1; T=$2; P=$3; mkdir -p $T; rm -rf $T/o; node motion.js $T/o >/dev/null
V="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,format=yuv420p"
X="$V,eq=brightness=-0.05:saturation=1.1"
E="-an -c:v libx264 -crf 16 -preset fast"
# voorbeelden = schermopnames van de echte posts (citaat met bron in beeld), zonder hun geluid
CP="crop=560:996:40:700,$V"; CK="crop=1000:1700:40:260,$V"; CM="crop=840:1494:183:430,$V"
ffmpeg -nostdin -loglevel error -y -ss 9.7 -t 0.8 -i $P/pen.mp4 -ss 4.6 -t 0.8 -i $P/kalken.mp4 -ss 5.3 -t 0.8 -i $P/mvp.mp4 \
 -filter_complex "[0:v]$CP[a];[1:v]$CK[b];[2:v]$CM[c];[a][b][c]concat=n=3:v=1:a=0[v]" -map "[v]" -t 2.4 $E $T/H.mp4
# per voorbeeld: 1.0 s post + 0.9 s grid (eerste beeld van de grid-opname) met lichte zoom
G="crop=1206:2144:0:300,scale=1080:1920,setsar=1,fps=30,format=yuv420p"
ffmpeg -nostdin -loglevel error -y -ss 9.3 -t 1.0 -i $P/pen.mp4 -ss 0.05 -t 0.9 -i $P/gpen.mp4 -ss 2.4 -t 1.0 -i $P/kalken.mp4 -ss 0.05 -t 0.9 -i $P/gkal.mp4 -ss 1.8 -t 1.0 -i $P/mvp.mp4 -ss 0.05 -t 0.9 -i $P/gmvp.mp4 \
 -filter_complex "[0:v]$CP[a];[1:v]trim=end_frame=1,$G,tpad=stop_mode=clone:stop_duration=0.9,trim=duration=0.9[b];[2:v]$CK[c];[3:v]trim=end_frame=1,$G,tpad=stop_mode=clone:stop_duration=0.9,trim=duration=0.9[d];[4:v]$CM[e];[5:v]trim=end_frame=1,$G,tpad=stop_mode=clone:stop_duration=0.9,trim=duration=0.9[f];[a][b][c][d][e][f]concat=n=6:v=1:a=0[v]" -map "[v]" -t 5.7 $E $T/B.mp4
ffmpeg -nostdin -loglevel error -y -i $SRC -vf "trim=15.9:23.5,setpts=PTS-STARTPTS,$V" $E $T/C.mp4
printf "file '%s'\n" $T/H.mp4 $T/B.mp4 $T/C.mp4 > $T/list.txt
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i $T/list.txt -c copy $T/bg.mp4
# geluid als één wav (sample-exact)
ffmpeg -nostdin -loglevel error -y -i $SRC -filter_complex "\
[0:a]atrim=15.9:23.5,asetpts=PTS-STARTPTS,aresample=48000,volume=1.6,afade=t=out:st=7.3:d=0.3,aformat=channel_layouts=mono[c];\
aevalsrc=0:s=48000:d=8.1:c=mono[z];[z][c]concat=n=2:v=0:a=1,apad=whole_dur=15.7,atrim=0:15.7,volume=2.2[m]" -map "[m]" -ac 1 $T/stem.wav
python3 - $T/sfx.wav <<'P'
import math,random,struct,wave,sys
SR=48000;N=int(SR*15.7);L=[0.0]*N;random.seed(3)
def add(t0,g,d,v):
  s=int(t0*SR)
  for i in range(int(d*SR)):
    if s+i<N:L[s+i]+=g(i/SR)*v
for t0 in [0.8,1.6,2.4,3.4,4.3,5.3,6.2,7.2,8.1]:add(t0-0.1,lambda t:(random.random()*2-1)*math.sin(math.pi*min(1,t/0.25)),0.25,0.3)
for k in range(3):add(2.4+k*1.9+1.05,lambda t:math.exp(-t*12)*math.sin(2*math.pi*1046*t),0.3,0.25)
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR)
w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,x))*20000)) for x in L));w.close()
P
ffmpeg -nostdin -loglevel error -y -i $T/bg.mp4 -framerate 30 -i $T/o/o%04d.png -i $T/stem.wav -i $T/sfx.wav \
 -filter_complex "[0:v][1:v]overlay=0:0,unsharp=5:5:0.4,format=yuv420p[v];[2:a][3:a]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.85:latency=0[a]" \
 -map "[v]" -map "[a]" -t 15.7 -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 160k -movflags +faststart reel17-mensen.mp4
