"""Icono de la app sin nombre (RS183): el armadillo saliendo del cañón, a sangre.
Android adaptable: el fondo lleva el dibujo entero (el móvil solo enseña el centro 72/108) y el primer plano va vacío."""
import os
from PIL import Image, ImageDraw, ImageFilter
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
art = Image.open(os.path.join(R, 'store/icono_sin_nombre_original.png')).convert('RGB')
res = os.path.join(R, 'android/app/src/main/res')
for d, s in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
    art.resize((s, s), Image.LANCZOS).save(f'{res}/mipmap-{d}/ic_launcher.png')
    m = Image.new('L', (s * 4, s * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, s * 4 - 1, s * 4 - 1), fill=255)
    rd = art.resize((s * 4, s * 4), Image.LANCZOS).convert('RGBA'); rd.putalpha(m); rd.resize((s, s), Image.LANCZOS).save(f'{res}/mipmap-{d}/ic_launcher_round.png')
    f = int(s * 108 / 48); F = f * 2
    bg = art.resize((F, F), Image.LANCZOS).filter(ImageFilter.GaussianBlur(F // 25))
    k = int(F * 0.70); bg.paste(art.resize((k, k), Image.LANCZOS), ((F - k) // 2, (F - k) // 2))
    bg.resize((f, f), Image.LANCZOS).save(f'{res}/mipmap-{d}/ic_launcher_background.png')
    Image.new('RGBA', (f, f), (0, 0, 0, 0)).save(f'{res}/mipmap-{d}/ic_launcher_foreground.png')
art.resize((512, 512), Image.LANCZOS).save(os.path.join(R, 'store/icono_512.png'))
art.resize((512, 512), Image.LANCZOS).save(os.path.join(R, 'www/img/icon.png'))
print('ok')
