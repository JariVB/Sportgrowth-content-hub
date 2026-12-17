#!/bin/bash
# Reel 20 "Case Michelle" · ±17,7 s · origineel geluid (leden aan het woord) + stille eindkaart
set -e
W=${W:-/tmp/claude-0/-home-user-Sportgrowth-content-hub/0377841e-5e4e-590f-ab4a-00f0b5872ecb/scratchpad/r20}
SRC=/home/user/Sportgrowth-content-hub/klanten/michelle/reel3-leden/michelle-reel3-leden-schoon.mp4
OV=$W/ov; mkdir -p $OV; node overlays.js $OV
ENC="-c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -r 30"
ffmpeg -v error -y -t 14.7 -i $SRC -i $OV/hook.png -i $OV/voor.png -i $OV/na.png -i $OV/geheim.png -filter_complex \
"[0:v][1]overlay=enable='lt(t,3.85)'[a];[a][2]overlay=enable='between(t,3.85,7.85)'[b];[b][3]overlay=enable='between(t,7.85,12.65)'[c];[c][4]overlay=enable='gte(t,12.65)'[v];[0:a]afade=t=out:st=14.2:d=0.5,aresample=48000[au]" \
-map "[v]" -map "[au]" $ENC -c:a aac -ar 48000 -ac 2 $W/main.mp4
ffmpeg -v error -y -loop 1 -t 3 -i $OV/end.png -f lavfi -t 3 -i anullsrc=r=48000:cl=stereo -vf "fps=30,format=yuv420p" $ENC -c:a aac -ar 48000 -ac 2 -shortest $W/end.mp4
printf "file '%s'\nfile '%s'\n" $W/main.mp4 $W/end.mp4 > $W/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $W/list.txt -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -movflags +faststart reel20-case-michelle.mp4
ffmpeg -v error -y -ss 0.5 -i reel20-case-michelle.mp4 -frames:v 1 -q:v 2 cover.jpg
ffprobe -v error -show_entries format=duration -of csv=p=0 reel20-case-michelle.mp4
