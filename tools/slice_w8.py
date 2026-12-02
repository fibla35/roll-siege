"""Hojas de los clanes (formas nuevas y goma/acero) y péndulo de bola."""
import json, os
_d = os.path.dirname(os.path.abspath(__file__))
src = open(_d + '/slice.py').read(); exec(src[:src.index('# ---------- armadillos ----------')])

def colsheet(name, upload, rows, per, scale=0.75):
    """Cada fila se parte por las columnas vacías; si salen más de `per` trozos se unen los huecos más estrechos."""
    rgba = key(Image.open(U + upload)); H, W = rgba.shape[:2]; rects = []
    for r in range(rows):
        y0, y1 = int(H * r / rows), int(H * (r + 1) / rows)
        m = rgba[y0:y1, :, 3] > 40; col = m.sum(0) > 2
        runs, x = [], 0
        while x < W:
            if col[x]:
                s = x
                while x < W and col[x]: x += 1
                runs.append([s, x])
            x += 1
        runs = [q for q in runs if q[1] - q[0] > 4]
        while len(runs) > per:
            gi = min(range(len(runs) - 1), key=lambda i: runs[i + 1][0] - runs[i][1]); runs[gi] = [runs[gi][0], runs[gi + 1][1]]; del runs[gi + 1]
        cs = m.sum(0)
        while len(runs) < per:  # piezas que se tocan: se parte el trozo más ancho por su columna más vacía
            gi = max(range(len(runs)), key=lambda i: runs[i][1] - runs[i][0]); a0, b0 = runs[gi]; w0 = b0 - a0
            cut = a0 + int(w0 * 0.2) + int(np.argmin(cs[a0 + int(w0 * 0.2):b0 - int(w0 * 0.2)]))
            runs[gi:gi + 1] = [[a0, cut], [cut, b0]]
        assert len(runs) == per, (name, r, len(runs))
        for a, b in runs:
            ys = np.where(m[:, a:b].sum(1) > 3)[0]
            runs_y = np.split(ys, np.where(np.diff(ys) > 1)[0] + 1); ys = max(runs_y, key=len)  # sin trozos de la fila vecina
            xs = np.where(m[ys.min():ys.max() + 1, a:b].sum(0) > 0)[0]
            rects.append([a + int(xs.min()), y0 + int(ys.min()), int(xs.max() - xs.min() + 1), int(ys.max() - ys.min() + 1)])
    im = Image.fromarray(rgba, 'RGBA').resize((int(W * scale), int(H * scale)), Image.LANCZOS)
    im.save(os.path.join(OUT, name + '.webp'), 'WEBP', quality=88, method=6)
    ATLAS[name] = [[int(v * scale) for v in q] for q in rects]

# segunda tanda (02-12-2026): todas las hojas de clan rehechas; la del Nilo ya trae el cuarto de círculo bien
C = {'japon': ('c8d09a40', 'aa50e7fe'), 'oeste': ('4614462d', '46b3bf2d'), 'vikingo': ('06e7ddee', '5d522899'),
     'nilo': ('7bbeca33', 'de1eabd9'), 'pirata': ('8f3b828c', '5e9e0b56'), 'azteca': ('d7669bfd', '2ed1e36a')}
for k, (f, g) in C.items():
    colsheet('blk_new_' + k, f + '-image.png', 4, 8)
    colsheet('blk_' + k + '3', g + '-image.png', 4, 8)
# péndulo: 3 fases con el mismo recorte (el poste no se mueve)
colsheet('pendulum', 'd55deac2-image.png', 1, 3, scale=0.6)
R = ATLAS['pendulum']; y0 = min(q[1] for q in R); y1 = max(q[1] + q[3] for q in R)
W = Image.open(os.path.join(OUT, 'pendulum.webp')).size[0]
ATLAS['pendulum'] = [[W * i // 3 + 4, y0, W // 3 - 8, y1 - y0] for i in range(3)]  # cada fase, su tercio entero: el poste queda en el mismo sitio
A = json.load(open(os.path.join(OUT, 'atlas.json'))); A.update(ATLAS)
json.dump(A, open(os.path.join(OUT, 'atlas.json'), 'w'))
print({k: len(v) for k, v in ATLAS.items()})
