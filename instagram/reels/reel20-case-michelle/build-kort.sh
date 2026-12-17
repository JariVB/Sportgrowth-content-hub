#!/bin/bash
# Reel 20 kort (±13 s): Cindy 0-6 s (hook + vóór), Eva 7,95-12,65 s (na), eindkaart 2,5 s
set -e
W=${W:-/tmp/claude-0/-home-user-Sportgrowth-content-hub/0377841e-5e4e-590f-ab4a-00f0b5872ecb/scratchpad/r20}
SRC=/home/user/Sportgrowth-content-hub/klanten/michelle/reel3-leden/michelle-reel3-leden-schoon.mp4
OV=$W/ov; [ -f $OV/hook.png ] || node overlays.js $OV
ENC="-c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -r 30 -c:a aac -ar 48000 -ac 2"
ffmpeg -v error -y -t 6.0 -i $SRC -i $OV/hook.png -i $OV/voor.png -filter_complex "[0:v][1]overlay=enable='lt(t,3.85)'[a];[a][2]overlay=enable='gte(t,3.85)'[v];[0:a]afade=t=out:st=5.85:d=0.15[au]" -map "[v]" -map "[au]" $ENC $W/k1.mp4
ffmpeg -v error -y -ss 7.95 -t 4.7 -i $SRC -loop 1 -t 4.7 -i $OV/bewijs.png -filter_complex "[1]format=yuv420p,scale=1080:1920[b];[0:v][b]overlay=enable='lt(t,2.4)'[v];[0:a]afade=t=in:d=0.1,afade=t=out:st=4.4:d=0.3[au]" -map "[v]" -map "[au]" $ENC $W/k2.mp4
ffmpeg -v error -y -loop 1 -t 2.5 -i $OV/end.png -f lavfi -t 2.5 -i anullsrc=r=48000:cl=stereo -vf "fps=30,format=yuv420p" $ENC -shortest $W/k3.mp4
printf "file '%s'\nfile '%s'\nfile '%s'\n" $W/k1.mp4 $W/k2.mp4 $W/k3.mp4 > $W/klist.txt
ffmpeg -v error -y -f concat -safe 0 -i $W/klist.txt -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -movflags +faststart reel20-case-michelle-kort.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 reel20-case-michelle-kort.mp4
