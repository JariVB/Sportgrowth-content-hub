# Halve beelden (1080x675) voor de split-carrousel 'Zo werkt een start met SGM'
# Boven: Jari (take A IMG_4348, RVM-uitgeknipt) in de bureauhoek (B) van de SGM-studio. Onder: echte beelden filmdag Michelle 2/12.
# python3 halves.py <rvm.onnx> <IMG_4348.mov> <map met filmdag-clips> <uitmap>
import sys, subprocess, numpy as np, cv2, onnxruntime as ort
M, SA, FD, OUT = sys.argv[1:5]
RVM = ort.InferenceSession(M, providers=['CPUExecutionProvider']); DS = np.array([0.25], np.float32)
st = cv2.imread('/home/user/Sportgrowth-content-hub/instagram/studio/v2/studio-groot-sgm-leeg.png')
z = 2.1; big = cv2.resize(st, None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC)
bg = cv2.GaussianBlur(big[1350:1350 + 675, 6:6 + 1080], (0, 0), 3).astype(np.float32) * 0.9
TOP = [27.0, 108.75, 86.0, 92.5, 106.8, 110.0, 99.5]       # tijdstippen in IMG_4348 (in de lens kijken)
def key(t):
    w0 = 1.0; rd = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{t - w0:.2f}', '-i', SA, '-t', f'{w0 + 0.02:.2f}', '-vf', 'scale=1080:1920',
                                     '-r', '30', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
    rec = [np.zeros([1, 1, 1, 1], np.float32)] * 4; last = None
    while True:
        b = rd.stdout.read(1080 * 1920 * 3)
        if len(b) < 1080 * 1920 * 3: break
        im = np.frombuffer(b, np.uint8).reshape(1920, 1080, 3)
        src = (im[..., ::-1].astype(np.float32) / 255).transpose(2, 0, 1)[None]
        _, pha, *rec = RVM.run(None, {'src': src, 'r1i': rec[0], 'r2i': rec[1], 'r3i': rec[2], 'r4i': rec[3], 'downsample_ratio': DS})
        last = (im, np.clip((pha[0, 0] - 0.06) / 0.94, 0, 1))
    return last
S, HX, HY, TX, TY = 1.15, 690, 830, 690, 80     # schaal, hoofd (bron), doel hoofd-x en kruin-y in de helft
for i, t in enumerate(TOP):
    im, a = key(t)
    f = cv2.resize(im, None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC).astype(np.float32) * np.array([0.82, 0.85, 0.92])
    a = cv2.resize(a, None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC)[..., None]
    x0, y0 = round(TX - HX * S), round(TY - HY * S)
    f = f[-y0:-y0 + 675, -x0:-x0 + 1080]; a = a[-y0:-y0 + 675, -x0:-x0 + 1080]
    o = f * a + bg * (1 - a)
    cv2.imwrite(f'{OUT}/{i + 1}a.jpg', np.clip(o, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])
# onder: (bestand, tijd, y-midden in de 4K-bron) -> uitsnede 2160x1350 -> 1080x675
BOT = [('IMG_3867.mov', 2, 1500), ('IMG_3864.mov', 2, 1750), ('IMG_4254.mov', 3, 1650), ('IMG_3899.mov', 4, 1750),
       ('IMG_3859.mov', 2, 820), ('IMG_3900.mov', 2, 1250), ('image00001.jpeg', None, 0.52)]
for i, (n, t, yc) in enumerate(BOT):
    if t is None:
        im = cv2.imread(f'{FD}/{n}'); h, w = im.shape[:2]; ch = round(w * 675 / 1080); y = int(min(max(yc * h - ch / 2, 0), h - ch))
        im = im[y:y + ch]
    else:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', f'{FD}/{n}', '-frames:v', '1', '-vf', 'scale=2160:3840', '/tmp/claude-0/b.png'])
        im = cv2.imread('/tmp/claude-0/b.png'); y = int(min(max(yc - 675, 0), 3840 - 1350)); im = im[y:y + 1350]
    cv2.imwrite(f'{OUT}/{i + 1}b.jpg', cv2.resize(im, (1080, 675), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 95])
