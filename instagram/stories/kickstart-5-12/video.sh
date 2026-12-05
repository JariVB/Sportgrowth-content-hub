#!/bin/bash
# bash video.sh <map met clips 2/12> <map met ov1.png/ov2.png>  → story1.mp4 (±10 s), story2.mp4 (6 s)
F=$1; O=$2; V="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1"
ffmpeg -nostdin -loglevel error -y \
 -ss 1.5 -t 3.0 -i $F/IMG_4254.mov -ss 7.0 -t 2.5 -i $F/IMG_3898.mov -ss 1.0 -t 2.0 -i $F/IMG_4253.mov -ss 1.0 -t 2.8 -i $F/IMG_4249.mov -loop 1 -t 10.3 -i $O/ov1.png \
 -filter_complex "[0:v]$V[a];[1:v]$V[b];[2:v]$V[c];[3:v]$V,fade=t=out:st=2.4:d=0.4[d];[a][b][c][d]concat=n=4:v=1:a=0[v];[4:v]format=rgba,fade=t=in:st=0.3:d=0.5:alpha=1[t];[v][t]overlay=0:0,format=yuv420p[o]" \
 -map "[o]" -t 10.3 -c:v libx264 -crf 18 -preset slow -movflags +faststart story1.mp4
ffmpeg -nostdin -loglevel error -y -ss 2 -t 6 -i $F/IMG_4250.mov -loop 1 -t 6 -i $O/ov2.png \
 -filter_complex "[0:v]$V,gblur=sigma=18[b];[1:v]format=rgba,fade=t=in:st=0:d=0.5:alpha=1[t];[b][t]overlay=0:0,fade=t=in:st=0:d=0.3,format=yuv420p[o]" \
 -map "[o]" -t 6 -c:v libx264 -crf 18 -preset slow -movflags +faststart story2.mp4
