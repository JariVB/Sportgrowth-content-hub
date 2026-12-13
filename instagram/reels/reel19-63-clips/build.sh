#!/bin/bash
# Reel 19 "Van 63 clips naar 3 reels" · 19,5 s · zonder geluid (muziek in de Instagram-app kiezen)
set -e
W=${W:-/tmp/claude-0/-home-user-Sportgrowth-content-hub/0377841e-5e4e-590f-ab4a-00f0b5872ecb/scratchpad/r15}
SRC=$W/../wt4/files; M=/home/user/Sportgrowth-content-hub/klanten/michelle; OV=$W/ov; S=$W/seg; mkdir -p $S
V="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30"
ENC="-an -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p"
# A: raster van 63 clips, trage zoom
ffmpeg -v error -y -loop 1 -t 2 -i $W/grid.png -i $OV/hook.png -filter_complex "[0]scale=1188:2112,zoompan=z='1+0.0008*on':d=60:s=1080x1920:fps=30[g];[g][1]overlay" $ENC -t 2 $S/a.mp4
# B: 10 ruwe clips van 0,5 s
i=0
for c in "IMG_3864 5" "IMG_3874 3" "IMG_3918 2" "IMG_3925 5" "IMG_3859 8" "IMG_3888 3" "IMG_3890 10" "IMG_3897 5" "IMG_3899 4" "IMG_3898 10"; do
  set -- $c
  ffmpeg -v error -y -ss $2 -i $SRC/$1.mov -i $OV/raw$i.png -filter_complex "[0]$V[v];[v][1]overlay" $ENC -t 0.5 $S/b$i.mp4
  i=$((i+1))
done
# C-E: afgewerkte reels
ffmpeg -v error -y -ss 7.0 -i $M/reel1-toestel/michelle-reel1-toestel-schoon.mp4 -i $OV/r1.png -filter_complex "[0]$V[v];[v][1]overlay" $ENC -t 2.5 $S/c.mp4
ffmpeg -v error -y -ss 9.6 -i $M/reel2-eerste-les/michelle-reel2-eerste-les-schoon.mp4 -i $OV/r2.png -filter_complex "[0]$V[v];[v][1]overlay" $ENC -t 2.5 $S/d.mp4
ffmpeg -v error -y -ss 4.0 -i $M/reel3-leden/michelle-reel3-leden-schoon.mp4 -i $OV/r3.png -i $OV/r3s.png -filter_complex "[0]$V[v];[v][1]overlay=enable='lt(t,0.8)'[x];[x][2]overlay=enable='gte(t,0.8)'" $ENC -t 4 $S/e.mp4
# F: eindkaart
ffmpeg -v error -y -loop 1 -t 3.5 -i $OV/end.png -vf "fps=30,format=yuv420p" $ENC $S/f.mp4
( echo "file '$S/a.mp4'"; for i in $(seq 0 9); do echo "file '$S/b$i.mp4'"; done; for x in c d e f; do echo "file '$S/$x.mp4'"; done ) > $S/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $S/list.txt -f lavfi -t 19.5 -i anullsrc=r=48000:cl=stereo -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -shortest -movflags +faststart reel19-63-clips.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 reel19-63-clips.mp4
