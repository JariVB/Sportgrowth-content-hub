#!/bin/bash
# Reel 21 "Affiche vs. verhaal": beeld (comp.py) + stem (audio.py) + overlays (overlays.js) + eindkaart.
# bash build.sh <beeld.mp4> <stem.m4a> <uit.mp4>
set -e; D=$(dirname "$0"); V=$1; A=$2; O=$3; END=23.533; TOT=25.8
ov=(hook:0:2.733 labels:0:2.733 s_b1:0:2.733 s_a1:2.733:5.3 s_b2:5.3:6.867 like:5.45:6.867 s_a2a:6.867:8.467 s_a2b:8.467:11.033
    view:8.6:11.033 s_b3:11.033:13.233 s_a3a:13.233:14.2 s_a3b:14.2:17.767 s_b4:17.767:19.367 s_a4a:19.367:20.367 s_a4b:20.367:$END end:$END:$TOT)
in=(-i "$V" -i "$A"); fc="[0:v]tpad=stop_mode=clone:stop_duration=3[v0]"; last=v0; i=2
for o in "${ov[@]}"; do IFS=: read n s e <<< "$o"; in+=(-loop 1 -t $TOT -i "$D/ov/$n.png")
  fc+=";[$i:v]format=rgba,fade=t=in:st=$s:d=0.12:alpha=1[o$i];[$last][o$i]overlay=0:0:enable='between(t,$s,$e)'[v$i]"; last=v$i; i=$((i+1)); done
fc+=";[1:a]apad,atrim=0:$TOT[a]"
ffmpeg -v error -y "${in[@]}" -filter_complex "$fc" -map "[$last]" -map "[a]" -t $TOT -r 30 -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$O"
