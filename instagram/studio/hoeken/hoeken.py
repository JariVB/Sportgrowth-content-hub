# Vier standpunten in dezelfde SGM-studio (1080x1350). Gebruik: python3 hoeken.py <rgba-uitsnede van Jari> <uitmap>
# A centraal (neon + prints) · B bureauhoek (scherm, latten, lamp) · C zetelhoek (zetel, plant, hoodie) · D dichtbij (achtergrond onscherp)
import sys, cv2, numpy as np
FG, OUT = sys.argv[1], sys.argv[2]
st = cv2.imread('/home/user/Sportgrowth-content-hub/instagram/studio/v2/studio-groot-sgm-leeg.png').astype(np.float32)
fg = cv2.imread(FG, cv2.IMREAD_UNCHANGED).astype(np.float32)[:1500]  # tot op de borst, zonder tafel
W, H = 1080, 1350
# (zoom achtergrond, x-midden achtergrond, y-boven achtergrond, blur, schaal Jari, x Jari-midden, y Jari)
V = {
 'A-centraal':  (1.30, 560, 420, 0, 0.95, 540, None),
 'B-bureauhoek':(2.10, 260, 1100, 3, 0.95, 680, None),
 'C-zetelhoek': (2.00, 860, 1050, 3, 0.95, 400, None),
 'D-dichtbij':  (1.70, 600, 650, 9, 1.20, 540, None),
}
for name, (z, cx, top, blur, s, jx, jy) in V.items():
    bg = cv2.resize(st, None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC)
    x0 = int(min(max(cx * z - W / 2, 0), bg.shape[1] - W)); y0 = int(min(top, bg.shape[0] - H))
    bg = bg[y0:y0 + H, x0:x0 + W].copy()
    if blur: bg = cv2.GaussianBlur(bg, (0, 0), blur)
    f = cv2.resize(fg, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    h, w = f.shape[:2]; fx0 = int(jx - w / 2); jy = H - h  # onderrand van de uitsnede valt buiten beeld
    ys, ye = max(0, jy), min(H, jy + h); xs, xe = max(0, fx0), min(W, fx0 + w)
    p = f[ys - jy:ye - jy, xs - fx0:xe - fx0]; a = p[..., 3:4] / 255
    bg[ys:ye, xs:xe] = p[..., :3] * a + bg[ys:ye, xs:xe] * (1 - a)
    cv2.imwrite(f'{OUT}/{name}.jpg', bg.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 92])
