"""Icono de la app: el arte del cañón y el armadillo a sangre (sin las esquinas verdes) con el logo ROLL SIEGE abajo."""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = Image.open(os.path.join(R, 'store/icono_512_original.png')).convert('RGB')
art = src.crop((52, 52, 460, 460))                       # fuera las esquinas redondeadas con verde
a = np.array(art).astype(int); g = (a[:, :, 1] > 180) & (a[:, :, 0] < 110) & (a[:, :, 2] < 110)
assert g.sum() < 30, g.sum()
logo = Image.open(os.path.join(R, 'www/img/ui/logo.webp')).convert('RGBA')
logo = logo.crop(logo.getbbox())

def compose(S, logo_w, logo_cy, full=True):
    """full: icono completo (arte + logo). Si no, solo el logo sobre transparente (primer plano adaptable)."""
    base = art.resize((S, S), Image.LANCZOS).convert('RGBA') if full else Image.new('RGBA', (S, S), (0, 0, 0, 0))
    if full:  # degradado oscuro abajo para que el nombre resalte
        grad = Image.new('L', (1, S)); grad.putdata([int(max(0, (y / S - 0.5) / 0.5) ** 1.6 * 190) for y in range(S)])
        sh = Image.new('RGBA', (S, S), (35, 15, 5, 255)); sh.putalpha(grad.resize((S, S))); base = Image.alpha_composite(base, sh)
    lw = int(S * logo_w); lh = int(lw * logo.size[1] / logo.size[0]); L = logo.resize((lw, lh), Image.LANCZOS)
    glow = Image.new('RGBA', (S, S), (0, 0, 0, 0)); x, y = (S - lw) // 2, int(S * logo_cy - lh / 2)
    shadow = Image.new('RGBA', L.size, (0, 0, 0, 200)); shadow.putalpha(L.split()[3].point(lambda v: int(v * 0.75)))
    glow.paste(shadow, (x, y + max(2, S // 90)), shadow); glow = glow.filter(ImageFilter.GaussianBlur(max(1, S // 120)))
    base = Image.alpha_composite(base, glow); base.alpha_composite(L, (x, y))
    return base

res = os.path.join(R, 'android/app/src/main/res')
for d, s in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
    ic = compose(s * 4, 0.86, 0.80).resize((s, s), Image.LANCZOS)         # icono antiguo, cuadrado
    ic.convert('RGB').save(f'{res}/mipmap-{d}/ic_launcher.png')
    m = Image.new('L', (s * 4, s * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, s * 4 - 1, s * 4 - 1), fill=255)
    rd = compose(s * 4, 0.74, 0.74); rd.putalpha(m); rd.resize((s, s), Image.LANCZOS).save(f'{res}/mipmap-{d}/ic_launcher_round.png')
    f = int(s * 108 / 48)                                                # adaptable: fondo = arte, primer plano = logo dentro de la zona segura
    # el móvil solo enseña el centro (72 de 108 dp): el arte va al 72 % y el borde se rellena con el mismo arte difuminado
    F = f * 2; bg = art.resize((F, F), Image.LANCZOS).filter(ImageFilter.GaussianBlur(F // 30)).convert('RGBA')
    k = int(F * 0.72); inner = compose(k, 0.86, 0.80); inner = Image.new('RGBA', (k, k)); inner.paste(art.resize((k, k), Image.LANCZOS), (0, 0))
    bg.alpha_composite(inner, ((F - k) // 2, (F - k) // 2))
    grad = Image.new('L', (1, F)); grad.putdata([int(max(0, min(1, (y / F - 0.52) / 0.3)) ** 1.5 * 185) for y in range(F)])
    sh = Image.new('RGBA', (F, F), (35, 15, 5, 255)); sh.putalpha(grad.resize((F, F))); bg = Image.alpha_composite(bg, sh)
    bg.resize((f, f), Image.LANCZOS).convert('RGB').save(f'{res}/mipmap-{d}/ic_launcher_background.png')
    compose(F, 0.5, 0.685, full=False).resize((f, f), Image.LANCZOS).save(f'{res}/mipmap-{d}/ic_launcher_foreground.png')
# Google Play: 512 a sangre (Play redondea las esquinas)
compose(1024, 0.86, 0.80).resize((512, 512), Image.LANCZOS).convert('RGB').save(os.path.join(R, 'store/icono_512.png'))
compose(1024, 0.86, 0.80).resize((512, 512), Image.LANCZOS).convert('RGB').save(os.path.join(R, 'www/img/icon.png'))
print('ok')
