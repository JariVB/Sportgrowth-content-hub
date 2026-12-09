#!/bin/bash
# Michelle reel 1 · bash build.sh <map met clips> <tmp> [schoon]
F=$1; T=$2; MODE=${3:-voorbeeld}; mkdir -p $T
V="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,format=yuv420p"
node motion.js $T/m $MODE >/dev/null
ffmpeg -nostdin -loglevel error -y \
 -ss 0 -t 2.75 -i $F/IMG_3924.mov -ss 1.0 -t 2.15 -i $F/IMG_3918.mov -ss 1.0 -t 1.8 -i $F/IMG_3925.mov \
 -ss 4.0 -t 1.8 -i $F/IMG_3919.mov -ss 9.5 -t 2.1 -i $F/IMG_3925.mov -ss 10.6 -t 2.8 -i $F/IMG_3924.mov \
 -i $F/IMG_3924.mov -framerate 30 -i $T/m/m%04d.png \
 -filter_complex "[0:v]$V,setpts=PTS-STARTPTS[v0];[1:v]$V,setpts=PTS-STARTPTS,zoompan=z='1+0.0025*on':d=1:s=1080x1920:fps=30[v1];[2:v]$V,setpts=PTS-STARTPTS[v2];[3:v]$V,setpts=PTS-STARTPTS[v3];[4:v]$V,setpts=PTS-STARTPTS[v4];[5:v]$V,setpts=PTS-STARTPTS[v5];[5:v]$V,trim=2.75:2.8,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=2.2,trim=0:2.2,gblur=sigma=18[v6];[v0][v1][v2][v3][v4][v5][v6]concat=n=7:v=1:a=0,eq=contrast=1.05:saturation=1.08[base];[base][7:v]overlay=format=auto,format=yuv420p[v];[6:a]atrim=0:13.4,asetpts=PTS-STARTPTS,highpass=f=80,acompressor=threshold=-22dB:ratio=3:attack=5:release=80,apad=pad_dur=2.2,afade=t=out:st=13.3:d=0.3,loudnorm=I=-14:TP=-1.5[a]" \
 -map "[v]" -map "[a]" -c:v libx264 -crf 20 -preset slow -c:a aac -b:a 192k -movflags +faststart -t 15.6 michelle-reel1-toestel-$MODE.mp4
