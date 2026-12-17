#!/bin/bash
# Reel 20 PRO met voice-over Jari (take 3, pauzes ingekort, tempo 1,06) · ±22 s
set -e
W=${W:-/tmp/claude-0/-home-user-Sportgrowth-content-hub/0377841e-5e4e-590f-ab4a-00f0b5872ecb/scratchpad/r20/vo}
R3=/home/user/Sportgrowth-content-hub/klanten/michelle/reel3-leden/michelle-reel3-leden-schoon.mp4
BTS=/tmp/claude-0/-home-user-Sportgrowth-content-hub/0377841e-5e4e-590f-ab4a-00f0b5872ecb/scratchpad/wt4/files/IMG_4254.mov
OV1=/tmp/claude-0/-home-user-Sportgrowth-content-hub/0377841e-5e4e-590f-ab4a-00f0b5872ecb/scratchpad/r20/ov
mkdir -p $W; node overlays.js $W; [ -f $OV1/geheim.png ] || node ../overlays.js $OV1
T=1.06
# stem: take 3, stiltes korter, opgekuist, sneller
ffmpeg -v error -y -ss 67.45 -to 93.85 -i voice-over-jari-raw.m4a -af "silenceremove=start_periods=1:start_threshold=-40dB:stop_periods=-1:stop_duration=0.35:stop_threshold=-40dB:stop_silence=0.22,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,atempo=$T,loudnorm=I=-15:TP=-1.5:LRA=7,apad=pad_dur=0.6" -ar 48000 -ac 2 $W/vo.wav
d(){ python3 -c "print(round($1/$T,3))"; }
D1=$(d 3.55); D2=$(d 1.65); D3=$(d 5.6); D4=$(d 2.35); D5=$(d 3.0); D6=$(d 3.05); D7=$(d 4.0)
V="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30"
ENC="-an -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -r 30"
ffmpeg -v error -y -t $D1 -i $R3 -i $W/hook.png -filter_complex "[0:v][1]overlay" $ENC $W/s1.mp4
ffmpeg -v error -y -ss 2.0 -t $D2 -i $BTS -i $W/wat.png -filter_complex "[0:v]$V[b];[b][1]overlay" $ENC $W/s2.mp4
i=3; for k in "pA $D3" "pC $D4" "pD $D5"; do set -- $k; n=$(python3 -c "print(int($2*30))")
  ffmpeg -v error -y -loop 1 -i $W/$1.png -filter_complex "[0]format=rgb24,scale=2160:3840,zoompan=z='1+0.04*on/$n':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=$n:s=1080x1920:fps=30,format=yuv420p" -t $2 $ENC $W/s$i.mp4; i=$((i+1)); done
A=$(python3 -c "print(min(2.25,$D6))"); B=$(python3 -c "print(round($D6-$A,3))")
ffmpeg -v error -y -ss 10.4 -t $A -i $R3 -ss 12.75 -t $B -i $R3 -i $OV1/geheim.png -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0[c];[c][2]overlay" $ENC $W/s6.mp4
ffmpeg -v error -y -loop 1 -t $D7 -i $W/end.png -vf "fps=30,format=yuv420p" $ENC $W/s7.mp4
for i in 1 2 3 4 5 6 7; do echo "file '$W/s$i.mp4'"; done > $W/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $W/list.txt -i $W/vo.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart reel20-case-study-michelle-vo.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 reel20-case-study-michelle-vo.mp4
