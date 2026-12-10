# Zuivere vectorversie van het SGM-logo en het rugwoordmerk voor de drukker.
# Alles is omgezet in vlakken: geen lettertypes, geen lijnen (strokes), geen verlopen in de drukversies.
# python3 maak-logo.py  → svg/*.svg  (daarna: node export.js → pdf/ en png/)
import os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = TTFont('/home/user/Sportgrowth-content-hub/website/site/fonts/rajdhani-700.woff2')
GS, CMAP = FONT.getGlyphSet(), FONT.getBestCmap()
OUT = os.path.join(HERE, 'svg'); os.makedirs(OUT, exist_ok=True)

def glyph_bounds(ch):
    bp = BoundsPen(GS); GS[CMAP[ord(ch)]].draw(bp); return bp.bounds  # xmin, ymin, xmax, ymax

def glyph_path(ch, x, base_y, cap_h):
    """Glyph als pad: linkerkant op x, basislijn op base_y, hoofdletterhoogte cap_h."""
    xmin, ymin, xmax, ymax = glyph_bounds(ch)
    s = cap_h / (ymax - ymin)
    pen = SVGPathPen(GS)
    tp = TransformPen(pen, (s, 0, 0, -s, x - xmin * s, base_y + ymin * s))
    GS[CMAP[ord(ch)]].draw(tp)
    return pen.getCommands(), (xmax - xmin) * s

def word_paths(text, x, base_y, cap_h, tracking=0.0):
    d, cx = [], x
    for ch in text:
        if ch == ' ':
            cx += cap_h * 0.35; continue
        p, w = glyph_path(ch, cx, base_y, cap_h)
        d.append(p); cx += w + tracking
    return ' '.join(d), cx - tracking - x

def ring(cx, cy, r_out, r_in):
    c = lambda r: (f'M{cx - r:.3f},{cy:.3f}a{r:.3f},{r:.3f} 0 1,0 {2 * r:.3f},0'
                   f'a{r:.3f},{r:.3f} 0 1,0 {-2 * r:.3f},0Z')
    return c(r_out) + c(r_in)

def capsule(x1, y1, x2, y2, w):
    import math
    dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy); nx, ny = -dy / L * w / 2, dx / L * w / 2
    r = w / 2
    return (f'M{x1 + nx:.3f},{y1 + ny:.3f}L{x2 + nx:.3f},{y2 + ny:.3f}'
            f'A{r:.3f},{r:.3f} 0 0,0 {x2 - nx:.3f},{y2 - ny:.3f}'
            f'L{x1 - nx:.3f},{y1 - ny:.3f}A{r:.3f},{r:.3f} 0 0,0 {x1 + nx:.3f},{y1 + ny:.3f}Z')

# ---- Embleem (verhoudingen gemeten op het originele logo) ----
CAP = 16.4
S_d, S_w = glyph_path('S', 0, 0, CAP); G_d, G_w = glyph_path('G', 0, 0, CAP)
S_d, _ = glyph_path('S', 28.9 - S_w / 2, 58.2, CAP)
G_d, _ = glyph_path('G', 71.5 - G_w / 2, 58.2, CAP)
RING = ring(50, 50, 46, 42.2)
SLASH = capsule(55.0, 34.0, 45.2, 66.4, 2.6)

KLEUR = {'ring': '#00B4FF', 'slash': '#00B4FF', 'S': '#B8BCC4', 'G': '#1A6FB8'}

def emblem_svg(colors, size_mm=80, gradient=False):
    defs = ''
    rf, sf = colors['ring'], colors['slash']
    if gradient:
        defs = ('<defs><linearGradient id="r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A78FF"/>'
                '<stop offset="1" stop-color="#00D4FF"/></linearGradient>'
                '<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A7CFE"/>'
                '<stop offset="1" stop-color="#00CAFF"/></linearGradient></defs>')
        rf, sf = 'url(#r)', 'url(#s)'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="{size_mm}mm" height="{size_mm}mm">{defs}'
            f'<path fill="{rf}" fill-rule="evenodd" d="{RING}"/><path fill="{sf}" d="{SLASH}"/>'
            f'<path fill="{colors["S"]}" d="{S_d}"/><path fill="{colors["G"]}" d="{G_d}"/></svg>')

files = {
    'embleem-kleur-verloop.svg': emblem_svg(KLEUR, gradient=True),  # digitaal / DTF
    'embleem-kleur-vlak.svg': emblem_svg(KLEUR),                    # zeefdruk / transfer (3 kleuren)
    'embleem-wit.svg': emblem_svg({k: '#FFFFFF' for k in KLEUR}),  # 1 kleur, borduren
    'embleem-zwart.svg': emblem_svg({k: '#0D1B3E' for k in KLEUR}),
}

# ---- Rugwoordmerk 200 mm: SPORTGROWTH (wit) + MEDIA (cyaan), beide Rajdhani ----
W = 200.0
top_d, top_w = word_paths('SPORTGROWTH', 0, 0, 30, tracking=1.6)
scale = W / top_w
top_d, top_w = word_paths('SPORTGROWTH', 0, 30 * scale, 30 * scale, tracking=1.6 * scale)
m_cap = 30 * scale * 0.42
m_d, m_w = word_paths('MEDIA', 0, 0, m_cap, tracking=m_cap * 0.9)
m_d, m_w = word_paths('MEDIA', (W - m_w) / 2, 30 * scale + 6 + m_cap, m_cap, tracking=m_cap * 0.9)
H = 30 * scale + 6 + m_cap
def rug(c_top, c_media):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -1 {W:.2f} {H + 2:.2f}" width="{W:.0f}mm" height="{H + 2:.1f}mm">'
            f'<path fill="{c_top}" d="{top_d}"/><path fill="{c_media}" d="{m_d}"/></svg>')
files['rug-woordmerk-kleur.svg'] = rug('#FFFFFF', '#00D4FF')
files['rug-woordmerk-wit.svg'] = rug('#FFFFFF', '#FFFFFF')

for n, s in files.items():
    open(os.path.join(OUT, n), 'w').write(s)
print('ok', list(files), f'rug {W:.0f}x{H:.1f} mm')
