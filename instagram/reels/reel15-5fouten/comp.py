# Reel 15 · 5 fouten · Jari (bron: studio/beeble/5fouten-deel*.mp4, witte muur) op de studio-achtergrond.
# Segmentatie met MediaPipe, achtergrond studio-sgm-zonderstoel.png (wazig, donkerder), filmische grade.
# python3 comp.py <selfie_multiclass.tflite> <uit.mp4>
import sys, subprocess, numpy as np, cv2, mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
M, OUT = sys.argv[1:3]
B = '/home/user/Sportgrowth-content-hub/instagram/studio/beeble/5fouten-deel%d.mp4'
BGP = '/home/user/Sportgrowth-content-hub/instagram/studio/studio-sgm-zonderstoel.png'
# (deel, start in deel, duur, zoom)  · tijden uit IMG_3552 (deel1 = 1.1 s, deel2 = 11.3 s, deel3 = 19.25 s)
SEG = [(1,0.15,5.10,1.00),(1,5.90,1.85,1.14),(1,8.10,1.85,1.00),(2,0.20,3.75,1.14),
       (2,4.50,3.35,1.00),(3,0.10,5.65,1.14),(3,6.30,2.85,1.00)]
W, H, Y0 = 1080, 1920, 330
seg = vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(
    base_options=BaseOptions(model_asset_path=M), output_confidence_masks=True))
bg = cv2.GaussianBlur(cv2.imread(BGP), (0,0), 9).astype(np.float32) * 0.85
bgb = cv2.GaussianBlur(bg, (41,41), 0)
yy, xx = np.mgrid[0:H, 0:W]; d = np.sqrt(((xx-W*.5)/W)**2 + ((yy-H*.42)/H)**2)
VIG = np.clip(1 - 0.55*d**2*2.2, 0.55, 1)[..., None]
wr = subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-',
                       '-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p',OUT], stdin=subprocess.PIPE)
rng = np.random.default_rng(3); n = 0
# Opening (segment 0): handgebaar '5' is wazig tijdens het op- en neergaan.
# 0-0,5 s: stilstaand beeld van de open hand (0,5 s) · 0,85-1,55 s: punch-in op het gezicht (hand uit beeld).
HOLD, ZIN = 0.5, (0.85, 1.55, 1.5)
for si, (p, ss, du, z) in enumerate(SEG):
    rd = subprocess.Popen(['ffmpeg','-v','error','-ss',str(ss),'-i',B % p,'-t',str(du),'-vf','scale=1080:1920:flags=lanczos',
                           '-r','30','-f','rawvideo','-pix_fmt','bgr24','-'], stdout=subprocess.PIPE)
    prev = None; k = 0
    while True:
        b = rd.stdout.read(W*H*3)
        if len(b) < W*H*3: break
        im = np.frombuffer(b, np.uint8).reshape(H, W, 3)
        small = cv2.resize(im, (540, 960))
        r = seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(small, cv2.COLOR_BGR2RGB)))
        m = 1 - np.squeeze(r.confidence_masks[0].numpy_view())
        m = cv2.resize(np.clip((m - .25) / .5, 0, 1).astype(np.float32), (W, H))
        m = cv2.GaussianBlur(cv2.erode(m, np.ones((5,5), np.uint8)), (9,9), 0)
        a = 0.85 if si == 0 else 0.55
        m = m if prev is None else a*m + (1-a)*prev; prev = m
        pm = np.zeros((H, W), np.float32); pi = np.zeros_like(im)
        pm[Y0:] = m[:H-Y0]; pi[Y0:] = im[:H-Y0]
        mm = pm[..., None]; pf = pi.astype(np.float32) * np.array([0.92, 0.95, 1.0])
        edge = np.clip(mm - cv2.GaussianBlur(pm, (31,31), 0)[..., None], 0, 1) * .5
        o = bg*(1-mm) + pf*mm; o = o*(1-edge) + bgb*edge
        x = o/255; x = x*x*(3-2*x)*.55 + x*.45
        lum = x.mean(axis=2, keepdims=True); x = x - (lum-.5)*np.array([-.05, 0, .06])
        x = np.clip(x*.96 + .02, 0, 1) * VIG + rng.normal(0, .010, (H, W, 1))
        f = np.clip(x*255, 0, 255).astype(np.uint8)
        t = k / 30; k += 1
        zz = ZIN[2] if (si == 0 and ZIN[0] <= t < ZIN[1]) else z
        if si == 0 and t < HOLD - 1e-6: continue
        if zz != 1.0:  # punch-in op het gezicht, verbergt de sprong tussen takes
            zw, zh = round(W*zz), round(H*zz); big = cv2.resize(f, (zw, zh), interpolation=cv2.INTER_CUBIC)
            cx, cy = round(540*zz), round(1050*zz); f = big[cy-1050:cy-1050+H, cx-540:cx-540+W]
        reps = round(HOLD*30) + 1 if (si == 0 and abs(t - HOLD) < 1e-6) else 1
        for _ in range(reps): wr.stdin.write(f.tobytes()); n += 1
wr.stdin.close(); wr.wait(); print('frames', n, 'duur', n/30)
