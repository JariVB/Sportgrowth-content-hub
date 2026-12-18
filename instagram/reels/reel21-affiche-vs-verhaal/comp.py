# Reel 21 "Affiche vs. verhaal" · kloon: zaakvoerder (take B, rode jas) links, SGM (take A, zwarte t-shirt) rechts,
# samen achter het bureau in de grote SGM-studio. Matte met RVM op het 4K-origineel, canvas 2x (2160x3840) zodat
# de punch-ins (x1,8) scherp blijven.  python3 comp.py <rvm.onnx> <A.mov> <B.mov> <uit.mp4> [still]
import sys, json, subprocess, numpy as np, cv2, onnxruntime as ort
M, SA, SB, OUT = sys.argv[1:5]; STILL = len(sys.argv) > 5
RVM = ort.InferenceSession(M, providers=['CPUExecutionProvider']); DS = np.array([0.25], np.float32)
R = '/home/user/Sportgrowth-content-hub'
CW, CH = 2160, 3840; W, H = 1080, 1920; FPS = 30
TABLE = 2656                      # bovenrand bureaublad op het canvas (1328 x 2)
S = 0.68                          # schaal 4K -> canvas
# per persoon: bron, uitsnede in 4K (x0,y0,x1,y1), hoofdmidden x in 4K, doel hoofdmidden x op het canvas
P = {'B': dict(src=SB, crop=(0, 1350, 2000, 3500), hx=860, tx=700, grade=(0.78, 0.80, 0.84)),
     'A': dict(src=SA, crop=(400, 1350, 2160, 3500), hx=1380, tx=1640, grade=(0.80, 0.82, 0.90))}
HEADTOP_4K, HEADTOP_C = 1660, 1560
st = cv2.imread(R + '/instagram/studio/v2/studio-groot-sgm-leeg.png')
bg = cv2.resize(st, (CW, CH), interpolation=cv2.INTER_CUBIC)
bg = (cv2.GaussianBlur(bg, (0, 0), 3.0).astype(np.float32) * 0.92)
tbl = bg[TABLE:].copy()                                  # bureau = voorgrond
yy, xx = np.mgrid[0:H, 0:W]; d = np.sqrt(((xx - W * .5) / W) ** 2 + ((yy - H * .42) / H) ** 2)
VIG = np.clip(1 - 0.55 * d ** 2 * 2.2, 0.6, 1)[..., None].astype(np.float32)
rng = np.random.default_rng(5)

class Reader:
    def __init__(s, who, t0, dur, warm=1.0):
        p = P[who]; x0, y0, x1, y1 = p['crop']; s.p = p
        s.w, s.h = round((x1 - x0) * S) // 2 * 2, round((y1 - y0) * S) // 2 * 2
        w0 = min(warm, t0); s.skip = round(w0 * FPS)
        s.rd = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{t0 - w0:.3f}', '-i', p['src'], '-t', f'{dur + w0 + 0.2:.3f}',
            '-vf', f'crop={x1-x0}:{y1-y0}:{x0}:{y0},scale={s.w}:{s.h}:flags=lanczos', '-r', str(FPS),
            '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
        s.rec = [np.zeros([1, 1, 1, 1], np.float32)] * 4
        s.cx = round(p['tx'] - (p['hx'] - x0) * S); s.cy = round(HEADTOP_C - (HEADTOP_4K - y0) * S)
        s.last = None
    def next(s):
        while True:
            b = s.rd.stdout.read(s.w * s.h * 3)
            if len(b) < s.w * s.h * 3: return s.last
            im = np.frombuffer(b, np.uint8).reshape(s.h, s.w, 3)
            src = (im[..., ::-1].astype(np.float32) / 255).transpose(2, 0, 1)[None]
            _, pha, *s.rec = RVM.run(None, {'src': src, 'r1i': s.rec[0], 'r2i': s.rec[1], 'r3i': s.rec[2], 'r4i': s.rec[3], 'downsample_ratio': DS})
            if s.skip > 0: s.skip -= 1; continue
            a = np.clip((pha[0, 0] - 0.06) / 0.94, 0, 1).astype(np.float32)
            s.last = (im, a); return s.last

def paste(cv, r, fr):
    im, a = fr; g = np.array(r.p['grade'], np.float32)
    x, y = r.cx, r.cy; h, w = a.shape
    xs, ys = max(0, x), max(0, y); xe, ye = min(CW, x + w), min(CH, y + h)
    a = a[ys - y:ye - y, xs - x:xe - x]; f = im[ys - y:ye - y, xs - x:xe - x].astype(np.float32) * g
    reg = cv[ys:ye, xs:xe]
    edge = np.clip(a - cv2.GaussianBlur(a, (0, 0), 6), 0, 1)[..., None] * 0.5   # rand iets laten opgaan in de studio
    m = a[..., None]
    o = f * m + reg * (1 - m)
    o = o * (1 - edge) + cv2.GaussianBlur(reg, (0, 0), 8) * edge
    cv[ys:ye, xs:xe] = o

def grade(x):
    x = x / 255; x = x * x * (3 - 2 * x) * .45 + x * .55
    lum = x.mean(axis=2, keepdims=True); x = x - (lum - .5) * np.array([-.04, 0, .05], np.float32)
    x = np.clip(x * .97 + .015, 0, 1) * VIG + rng.normal(0, .005, (H, W, 1)).astype(np.float32)
    return np.clip(x * 255, 0, 255).astype(np.uint8)

def view(cv, z, fx, fy):
    vw, vh = CW / z, CH / z
    x0 = min(max(fx - vw / 2, 0), CW - vw); y0 = min(max(fy - vh / 2, 0), CH - vh)
    M_ = np.float32([[W / vw, 0, -x0 * W / vw], [0, H / vh, -y0 * H / vh]])
    return cv2.warpAffine(cv, M_, (W, H), flags=cv2.INTER_AREA if z < 1.99 else cv2.INTER_CUBIC)

SHOTS = json.load(open(__file__.replace('comp.py', 'shots.json')))
FOC = {'W': (1170, 2050), 'A': (1640, 1980), 'B': (700, 1980)}
wr = None if STILL else subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}',
      '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', OUT], stdin=subprocess.PIPE)
n = 0
for sh in SHOTS:
    dur = sh['t1'] - sh['t0']; nf = round(dur * FPS)
    rs = [(Reader(sh['who'], sh['t0'], dur))]
    if 'lis' in sh: rs.append(Reader(sh['lis'], sh['l0'], dur))
    fx, fy = FOC[sh['view']]; z0, z1 = sh.get('z', [1.0, 1.04])
    for k in range(nf if not STILL else 1):
        cv = bg.copy()
        for r in sorted(rs, key=lambda r: r.p['tx']):
            fr = r.next()
            if fr is not None: paste(cv, r, fr)
        cv[TABLE:] = tbl
        e = k / max(nf - 1, 1); e = 0.5 - 0.5 * np.cos(np.pi * e)
        f = grade(view(cv, z0 + (z1 - z0) * e, fx, fy))
        if STILL: cv2.imwrite(OUT.replace('.mp4', f"-{sh['id']}.jpg"), f); break
        wr.stdin.write(f.tobytes()); n += 1
    for r in rs: r.rd.kill()
    print(sh['id'], nf, flush=True)
if wr: wr.stdin.close(); wr.wait()
print('frames', n, n / FPS)
