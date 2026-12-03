# Reel 15 · 5 fouten · Jari (bron: origineel IMG_3552.mov in 4K, witte muur) op de studio-achtergrond.
# v8: niet meer de 720p Beeble-delen maar het 4K-origineel, rechtstreeks geschaald naar het eindkader (scherper).
# Segmentatie met MediaPipe, achtergrond studio-sgm-zonderstoel.png (wazig, donkerder), filmische grade.
# python3 comp.py <selfie_multiclass.tflite> <uit.mp4>
import sys, subprocess, numpy as np, cv2, mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
M, OUT, SRC = sys.argv[1:4]  # SRC = pad naar IMG_3552.mov (4K)
OFF = {1: 1.1, 2: 11.3, 3: 19.25}  # start van elk Beeble-deel in het origineel
BGP = '/home/user/Sportgrowth-content-hub/instagram/studio/v2/studio-groot-sgm-leeg.png'  # de grote studio (CLAUDE.md), bureau zonder laptop/micro/tas
# (deel, start in deel, duur, zoom)  · tijden uit IMG_3552 (deel1 = 1.1 s, deel2 = 11.3 s, deel3 = 19.25 s)
SEG = [(1,0.15,5.10,1.00),(1,5.90,1.85,1.14),(1,8.10,1.85,1.00),(2,0.20,3.75,1.14),
       (2,4.50,3.35,1.00),(3,0.10,5.65,1.14),(3,6.30,2.85,1.00)]
W, H = 1080, 1920; PS, PX, PY = 1.15, 81, 80  # Jari groot aan het bureau, hoofd ±y 520 (zoals reel 12-13)
seg = vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(
    base_options=BaseOptions(model_asset_path=M), output_confidence_masks=True))
g = cv2.resize(cv2.imread(BGP), (1458, 2592), interpolation=cv2.INTER_CUBIC)[50:50+H, 189:189+W]  # studio x1,35
bg = cv2.GaussianBlur(g, (0,0), 2.5).astype(np.float32) * 0.95
bgb = cv2.GaussianBlur(bg, (41,41), 0)
yy, xx = np.mgrid[0:H, 0:W]; d = np.sqrt(((xx-W*.5)/W)**2 + ((yy-H*.40)/H)**2)
VIG = np.clip(1 - 0.55*d**2*2.2, 0.55, 1)[..., None]
wr = subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-',
                       '-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p',OUT], stdin=subprocess.PIPE)
rng = np.random.default_rng(3); n = 0
# Opening (segment 0): handgebaar '5' is wazig tijdens het op- en neergaan.
# 0-0,5 s: stilstaand beeld van de open hand (0,5 s) · 0,85-1,55 s: punch-in op het gezicht (hand uit beeld).
HOLD = 0.5
def zin(t):  # vloeiende camerazoom (1,0 -> 1,3 -> 1,0) terwijl de hand zakt
    e = lambda x: 0.5 - 0.5*np.cos(np.pi*min(max(x, 0), 1))
    return 1 + 0.3*(e((t-0.75)/0.35) - e((t-1.55)/0.6))
VF = f'scale={round(W*PS)}:{round(H*PS)}:flags=lanczos,crop={W}:{H}:{PX}:{PY},unsharp=5:5:0.4'
def segm(im):
    r = seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(cv2.resize(im, (540, 960)), cv2.COLOR_BGR2RGB)))
    m = 1 - np.squeeze(r.confidence_masks[0].numpy_view())
    return cv2.resize(np.clip((m - .25) / .5, 0, 1).astype(np.float32), (W, H))
# Clean plate van de witte muur: gemiddelde van de muurpixels over de hele opname, gaten (achter Jari) opgevuld.
acc = np.zeros((H, W, 3), np.float64); cnt = np.zeros((H, W), np.float64)
for p in OFF:
    for tt in np.arange(0.3, 8.5, 0.7):
        im = subprocess.run(['ffmpeg','-v','error','-ss',str(OFF[p]+tt),'-i',SRC,'-frames:v','1','-vf',VF,'-f','rawvideo','-pix_fmt','bgr24','-'], capture_output=True).stdout
        if len(im) < W*H*3: continue
        im = np.frombuffer(im, np.uint8).reshape(H, W, 3)
        wall = cv2.dilate(segm(im), np.ones((61, 61), np.uint8)) < 0.05
        acc[wall] += im[wall]; cnt[wall] += 1
known = cnt > 0
plate = np.zeros((H, W, 3), np.uint8); plate[known] = (acc[known] / cnt[known][:, None]).astype(np.uint8)
sp = cv2.resize(plate, (W//4, H//4)); sk = cv2.resize((~known).astype(np.uint8), (W//4, H//4), interpolation=cv2.INTER_NEAREST)
fill = cv2.resize(cv2.inpaint(sp, sk, 25, cv2.INPAINT_TELEA), (W, H), interpolation=cv2.INTER_CUBIC)
plate = np.where(known[..., None], plate, fill)
PLATE = cv2.GaussianBlur(plate, (0, 0), 6).astype(np.float32)
cv2.imwrite('/tmp/claude-0/-home-user-Sportgrowth-content-hub/0377841e-5e4e-590f-ab4a-00f0b5872ecb/scratchpad/r5/plate.png', PLATE)
def matte(im, m):
    # kleurverschil met de muur: handen in beweging (motion blur) krijgen een zachte, correcte alpha
    d = np.sqrt(((im.astype(np.float32) - PLATE)**2).sum(axis=2)) / 255
    key = np.clip((d - 0.07) / 0.16, 0, 1)
    region = cv2.GaussianBlur(cv2.dilate(m, np.ones((121, 121), np.uint8)), (41, 41), 0)  # alleen rond Jari
    core = cv2.erode(m, np.ones((15, 15), np.uint8))
    a = np.maximum(key * region, core)
    return cv2.GaussianBlur(a, (3, 3), 0)
for si, (p, ss, du, z) in enumerate(SEG):
    rd = subprocess.Popen(['ffmpeg','-v','error','-ss',str(OFF[p]+ss),'-i',SRC,'-t',str(du),'-vf',VF,
                           '-r','30','-f','rawvideo','-pix_fmt','bgr24','-'], stdout=subprocess.PIPE)
    prev = None; k = 0
    while True:
        b = rd.stdout.read(W*H*3)
        if len(b) < W*H*3: break
        im = np.frombuffer(b, np.uint8).reshape(H, W, 3)
        m = segm(im)
        a = matte(im, m)
        hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)  # witte tafel uit de bron (onderaan) niet meenemen
        wit = (hsv[..., 1] < 45) & (hsv[..., 2] > 140); wit[:1650] = False
        a = a * (1 - cv2.GaussianBlur(wit.astype(np.float32), (9, 9), 0))
        mm = a[..., None]; tint = np.array([0.92, 0.95, 1.0])
        pf = im.astype(np.float32) * tint
        # bewegingsonscherpte correct mengen: vervang de muur in de pixel door de studio (I + (1-a)(studio - muur))
        o = pf + (1 - mm) * (bg - PLATE * tint)
        o = np.where(mm > 0.02, o, bg)
        edge = np.clip(mm - cv2.GaussianBlur(a, (31,31), 0)[..., None], 0, 1) * .35
        o = o*(1-edge) + bgb*edge
        x = o/255; x = x*x*(3-2*x)*.55 + x*.45
        lum = x.mean(axis=2, keepdims=True); x = x - (lum-.5)*np.array([-.05, 0, .06])
        x = np.clip(x*.96 + .02, 0, 1) * VIG + rng.normal(0, .006, (H, W, 1))
        f = np.clip(x*255, 0, 255).astype(np.uint8)
        t = k / 30; k += 1
        zz = zin(t) if si == 0 else z
        if si == 0 and t < HOLD - 1e-6: continue
        if abs(zz - 1.0) > 1e-3:  # punch-in op het gezicht, verbergt de sprong tussen takes
            zw, zh = round(W*zz), round(H*zz); big = cv2.resize(f, (zw, zh), interpolation=cv2.INTER_CUBIC)
            fy = 780 if si == 0 else 850; cx, cy = round(540*zz), round(fy*zz); f = big[cy-fy:cy-fy+H, cx-540:cx-540+W]
        reps = round(HOLD*30) + 1 if (si == 0 and abs(t - HOLD) < 1e-6) else 1
        for _ in range(reps): wr.stdin.write(f.tobytes()); n += 1
wr.stdin.close(); wr.wait(); print('frames', n, 'duur', n/30)
