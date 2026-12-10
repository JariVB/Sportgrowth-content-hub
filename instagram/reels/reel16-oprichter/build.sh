#!/bin/bash
# bash build.sh <map met clips (.mov)> <IMG_4110.mov stem> <tmp>  → reel16-oprichter.mp4
# Stem: IMG_4110 vanaf 0,90 s. Muziek: in Instagram (Sound Collection), instrumentaal ±25%.
F=$1; VO=$2; T=$3; B=/home/user/Sportgrowth-content-hub/instagram/beeldbank; mkdir -p $T/s; rm -rf $T/o; node motion.js $T/o >/dev/null
V="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,format=yuv420p"
L=$T/list.txt; : > $L; i=0
python3 -c "import json;[print(s[0],s[1],s[2],s[3]) for s in json.load(open('shots.json'))]" | while read c ss k d; do
 o=$T/s/$(printf %02d $i).mp4; n=$(python3 -c "print(round($d*30))")
 case $k in
  end) ffmpeg -nostdin -loglevel error -y -f lavfi -i color=c=0x0d1b3e:s=1080x1920:r=30:d=$d -vf format=yuv420p -an -c:v libx264 -crf 16 -preset fast $o;;
  p) ffmpeg -nostdin -loglevel error -y -loop 1 -i $B/$c -vf "scale=2160:3840,zoompan=z='1+0.08*on/$n':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=$n:s=1080x1920:fps=30,setsar=1,format=yuv420p" -frames:v $n -an -c:v libx264 -crf 16 -preset fast $o;;
  phone2) M=/home/user/Sportgrowth-content-hub/klanten/michelle/reel3-leden/michelle-reel3-leden-schoon.mp4
   ffmpeg -nostdin -loglevel error -y -ss $ss -i $F/$c.mov -i $M -filter_complex "[0:v]$V,trim=0:$d,setpts=PTS-STARTPTS,gblur=sigma=28,eq=brightness=-0.18:saturation=0.8[bg];[1:v]trim=0:$d,setpts=PTS-STARTPTS,fps=30,scale=-2:1106,crop=556:1106,setsar=1[m];[bg][m]overlay=262:272,format=yuv420p" -t $d -an -c:v libx264 -crf 16 -preset fast $o;;
  blur) ffmpeg -nostdin -loglevel error -y -ss $ss -i $F/$c.mov -t $d -vf "$V,gblur=sigma=28,eq=brightness=-0.18:saturation=0.8" -an -c:v libx264 -crf 16 -preset fast $o;;
  *) ffmpeg -nostdin -loglevel error -y -ss $ss -i $F/$c.mov -t $d -vf "$V" -an -c:v libx264 -crf 16 -preset fast $o;;
 esac
 echo "file '$o'" >> $L; i=$((i+1))
done
ffmpeg -nostdin -loglevel error -y -f concat -safe 0 -i $L -c copy $T/bg.mp4
DUR=$(python3 -c "import json;print(round(sum(s[3] for s in json.load(open('shots.json'))),3))")
# stem als één wav: start op 0,90 s, opgeschoond en op -14 LUFS
ffmpeg -nostdin -loglevel error -y -ss 0.90 -i $VO -t $DUR -vn -af "highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,loudnorm=I=-14:TP=-1.5:LRA=9,apad" -ar 48000 -ac 1 -t $DUR $T/vo.wav
ffmpeg -nostdin -loglevel error -y -i $T/bg.mp4 -framerate 30 -i $T/o/o%04d.png -i $T/vo.wav \
 -filter_complex "[0:v][1:v]overlay=0:0,unsharp=5:5:0.4,format=yuv420p[v]" -map "[v]" -map 2:a -t $DUR -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 160k -movflags +faststart reel16-oprichter.mp4
