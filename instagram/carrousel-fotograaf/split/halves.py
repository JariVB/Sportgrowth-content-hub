# Maakt de halve beelden (1080x675) voor de split-carrousel: Jari (RVM-uitgeknipt) klein in de SGM-studio
import sys, cv2, numpy as np
ST, OUT = sys.argv[1], sys.argv[2]
bg = cv2.imread('/home/user/Sportgrowth-content-hub/instagram/studio/v2/studio-groot-sgm-leeg.png').astype(np.float32)
bg = cv2.resize(bg, (1260, 2240))[400:400+675, 90:90+1080]
order = ['1.0','20.5','4.5','7.0','9.0','25.0','10.0','19.5','13.5','24.0','16.0','3.5','7.5','4.0']
S, Y = 0.62, -195
for i, t in enumerate(order):
    fg = cv2.imread(f'{ST}/a{t}.png', cv2.IMREAD_UNCHANGED).astype(np.float32)
    fg = cv2.resize(fg, None, fx=S, fy=S, interpolation=cv2.INTER_AREA)
    h, w = fg.shape[:2]; x0 = (1080 - w) // 2
    canvas = bg.copy()
    ys, ye = max(0, Y), min(675, Y + h)
    part = fg[ys - Y: ye - Y]
    a = part[..., 3:4] / 255
    canvas[ys:ye, x0:x0 + w] = part[..., :3] * a + canvas[ys:ye, x0:x0 + w] * (1 - a)
    n = i // 2 + 1; ab = 'ab'[i % 2]
    cv2.imwrite(f'{OUT}/{n}{ab}.jpg', canvas.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])
