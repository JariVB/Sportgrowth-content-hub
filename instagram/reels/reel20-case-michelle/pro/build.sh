#!/bin/bash
# Reel 20 PRO · case study Michelle · ±17 s · origineel geluid in de ledenclips, muziek zacht in de app
set -e
W=${W:-/tmp/claude-0/-home-user-Sportgrowth-content-hub/0377841e-5e4e-590f-ab4a-00f0b5872ecb/scratchpad/r20/pro}
R3=/home/user/Sportgrowth-content-hub/klanten/michelle/reel3-leden/michelle-reel3-leden-schoon.mp4
BTS=/tmp/claude-0/-home-user-Sportgrowth-content-hub/0377841e-5e4e-590f-ab4a-00f0b5872ecb/scratchpad/wt4/files/IMG_4254.mov
mkdir -p $W; node overlays.js $W
V="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30"
ENC="-c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -r 30 -c:a aac -ar 48000 -ac 2"
SIL="-f lavfi -i anullsrc=r=48000:cl=stereo"
# 1 hook: Cindy 0-2,6 s
ffmpeg -v error -y -t 2.6 -i $R3 -i $W/hook.png -filter_complex "[0:v][1]overlay[v];[0:a]afade=t=out:st=2.45:d=0.15[a]" -map "[v]" -map "[a]" $ENC $W/s1.mp4
# 2 wat we deden: Jari filmt
ffmpeg -v error -y -ss 2.0 -t 2.4 -i $BTS -i $W/wat.png $SIL -filter_complex "[0:v]$V[b];[b][1]overlay[v]" -map "[v]" -map 2:a -t 2.4 $ENC $W/s2.mp4
# 3-5 bewijs met trage zoom
i=3; for k in "pA 2.6" "pC 2.0" "pD 2.4"; do set -- $k; n=$(python3 -c "print(int($2*30))")
  ffmpeg -v error -y -loop 1 -i $W/$1.png $SIL -filter_complex "[0]format=rgb24,scale=2160:3840,zoompan=z='1+0.04*on/$n':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=$n:s=1080x1920:fps=30,format=yuv420p[v]" -map "[v]" -map 1:a -t $2 $ENC $W/s$i.mp4; i=$((i+1)); done
# 6 Eva + tag
ffmpeg -v error -y -ss 7.95 -t 2.5 -i $R3 -i $W/naam.png -filter_complex "[0:v][1]overlay[v];[0:a]afade=t=in:d=0.1,afade=t=out:st=2.3:d=0.2[a]" -map "[v]" -map "[a]" $ENC $W/s6.mp4
# 7 eindkaart
ffmpeg -v error -y -loop 1 -t 2.5 -i $W/end.png $SIL -vf "fps=30,format=yuv420p" -map 0:v -map 1:a -t 2.5 $ENC $W/s7.mp4
for i in 1 2 3 4 5 6 7; do echo "file '$W/s$i.mp4'"; done > $W/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $W/list.txt -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -movflags +faststart reel20-case-study-michelle.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 reel20-case-study-michelle.mp4
