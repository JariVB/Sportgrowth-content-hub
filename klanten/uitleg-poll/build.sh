#!/bin/bash
# bash build.sh <tmp>  → uitleg-poll-story.mp4
T=$1; rm -rf $T/f; node motion.js $T/f >/dev/null
python3 - "$T/f/taps.json" "$T/klik.wav" <<'P'
import math,random,struct,wave,sys,json
J=json.load(open(sys.argv[1]));SR=48000;N=int(SR*J['dur']);L=[0.0]*N;random.seed(2)
def add(t0,g,d,v):
  s=int(t0*SR)
  for i in range(int(d*SR)):
    if s+i<N:L[s+i]+=g(i/SR)*v
for c in J['taps']: add(c,lambda t:math.exp(-t*90)*(random.random()*2-1),0.06,0.6)
add(J['share'],lambda t:math.exp(-t*5)*(math.sin(2*math.pi*880*t)+0.5*math.sin(2*math.pi*1320*t)),0.8,0.3)
add(J['swipe'],lambda t:math.sin(math.pi*t/0.35)*(random.random()*2-1)*0.5,0.35,0.25)
w=wave.open(sys.argv[2],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR)
w.writeframes(b''.join(struct.pack('<h',int(max(-1,min(1,x))*20000)) for x in L));w.close()
P
ffmpeg -nostdin -loglevel error -y -framerate 30 -i $T/f/m%04d.png -i $T/klik.wav -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart -shortest uitleg-poll-story.mp4
