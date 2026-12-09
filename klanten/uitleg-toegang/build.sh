#!/bin/bash
# bash build.sh <tmp>  → uitleg-toegang-instagram.mp4
T=$1; rm -rf $T/f; node motion.js $T/f >/dev/null
python3 - "$T/klik.wav" <<'P'
import math,random,struct,wave,sys
SR=48000;DUR=47.5;N=int(SR*DUR);L=[0.0]*N;random.seed(2)
clicks=[3.6+5+2.0,13.6+2.0,13.6+3.4,19.6+2.0,25.6+2.0,31.1+2.0,38.1+2.0]
def add(t0,g,d,v):
  s=int(t0*SR)
  for i in range(int(d*SR)):
    if s+i<N:L[s+i]+=g(i/SR)*v
for c in clicks: add(c,lambda t:math.exp(-t*90)*(random.random()*2-1),0.06,0.6)
add(38.1+2.4,lambda t:math.exp(-t*5)*(math.sin(2*math.pi*880*t)+0.5*math.sin(2*math.pi*1320*t)),0.8,0.3)
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR)
w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,x))*20000)) for x in L));w.close()
P
ffmpeg -nostdin -loglevel error -y -framerate 30 -i $T/f/m%04d.png -i $T/klik.wav -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart -shortest uitleg-toegang-instagram.mp4
