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
            ys = np.where(m[:, a:b].any(1))[0]; rects.append([a, y0 + int(ys.min()), b - a, int(ys.max() - ys.min() + 1)])
    im = Image.fromarray(rgba, 'RGBA').resize((int(W * scale), int(H * scale)), Image.LANCZOS)
    im.save(os.path.join(OUT, name + '.webp'), 'WEBP', quality=88, method=6)
    ATLAS[name] = [[int(v * scale) for v in q] for q in rects]

C = {'japon': ('45f83370', '8d22df76'), 'oeste': ('6972ae35', 'd1c395a8'), 'vikingo': ('30511882', 'e19cb0d0'),
     'nilo': ('c8a81442', '8eb6ad00'), 'pirata': ('27573fa0', 'd38a3997'), 'azteca': ('3c8de665', '0ece8df5')}
for k, (f, g) in C.items():
    colsheet('blk_new_' + k, f + '-image.png', 4, 8)
    colsheet('blk_' + k + '3', g + '-image.png', 4, 8)
# péndulo: 3 fases con el mismo recorte (el poste no se mueve)
colsheet('pendulum', 'df1e0517-image.png', 1, 3, scale=0.6)
R = ATLAS['pendulum']; x0 = min(q[0] for q in R); y0 = min(q[1] for q in R); y1 = max(q[1] + q[3] for q in R)
im = Image.open(os.path.join(OUT, 'pendulum.webp')); W = im.size[0]
# cada fase ocupa un tercio: se recorta igual dentro de su tercio, alineado por el poste (borde derecho)
rr = [max(q[0] + q[2] - W * i // 3 for i, q in enumerate(R))] ; ll = min(q[0] - W * i // 3 for i, q in enumerate(R))
ATLAS['pendulum'] = [[W * i // 3 + ll, y0, rr[0] - ll, y1 - y0] for i in range(3)]
A = json.load(open(os.path.join(OUT, 'atlas.json'))); A.update(ATLAS)
json.dump(A, open(os.path.join(OUT, 'atlas.json'), 'w'))
print({k: len(v) for k, v in ATLAS.items()})
