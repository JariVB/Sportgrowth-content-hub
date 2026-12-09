# Studio zonder laptop, microfoon en tas op het bureau (armen van Jari liggen daar in de reels).
import cv2, numpy as np
im = cv2.imread('studio-groot-sgm.png'); o = im.copy(); TOP = 1328
def plak(dst, src_x, x0, x1, y0, y1):
    """Kopieer een strook leeg bureau (zelfde rijen, houtnerf loopt horizontaal) en laat de randen naadloos overlopen."""
    patch = im[y0:y1, src_x:src_x + (x1 - x0)].copy()
    mask = np.full(patch.shape[:2], 255, np.uint8)
    return cv2.seamlessClone(patch, dst, mask, ((x0 + x1) // 2, (y0 + y1) // 2), cv2.NORMAL_CLONE)
# boven het blad eerst: stoel en vloer
o[1150:TOP-2, 372:430] = im[1150:TOP-2, 440:498]          # stoel achter de microfoon
m0 = np.zeros(im.shape[:2], np.uint8); m0[1255:TOP-1, 795:920] = 255; o = cv2.inpaint(o, m0, 15, cv2.INPAINT_NS)  # vloer achter de tas
m = np.zeros(im.shape[:2], np.uint8)
m[1230:TOP-1, 0:305] = 255; m[1150:TOP-1, 300:372] = 255  # scherm laptop, microfoon
o = cv2.inpaint(o, m, 15, cv2.INPAINT_NS)
# bureaublad (bron: leeg blad tussen x 440 en 790)
o = plak(o, 450, 2, 330, TOP-2, 1492)
o = plak(o, 450, 320, 470, TOP-2, 1492)
o = plak(o, 600, 795, 925, TOP-2, 1400)
cv2.imwrite('studio-groot-sgm-leeg.png', o)
