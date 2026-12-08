"""Prepara las fotos del catálogo para subirlas desde el panel (uso local, de una sola vez).

Recorta el blanco sobrante, centra en un lienzo cuadrado blanco (máx. 1000 px, sin ampliar)
y exporta a WebP calidad 85. Lee el CSV para saber qué fotos usar; no toca los originales.
Requiere Pillow instalado en el equipo (no es dependencia del proyecto).

Uso: python procesar_fotos.py <carpeta_datos> <carpeta_salida>
"""
import csv
import os
import re
import shutil
import sys
import unicodedata

from PIL import Image, ImageChops

MAX_SIDE = 1000
MARGIN = 0.05  # aire alrededor del producto, en proporción al lado
WHITE_THRESHOLD = 245  # píxeles más claros que esto cuentan como fondo
MAX_BYTES = 3 * 1024 * 1024  # límite del backend


def ascii_key(text):
    return unicodedata.normalize('NFKD', text).encode('ascii', 'ignore').decode().lower()


def match_key(filename):
    """Nombre sin extensión, sin tildes, sin mayúsculas y sin espacios en los bordes."""
    return ascii_key(os.path.splitext(filename.strip())[0]).strip()


def slug(filename):
    return re.sub(r'[^a-z0-9]+', '-', match_key(filename)).strip('-')


def on_white(im):
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        bg = Image.new('RGB', im.size, 'white')
        bg.paste(im, mask=im.getchannel('A'))
        return bg
    return im.convert('RGB')


def content_box(im):
    """Caja del contenido no blanco, o None si la imagen es toda blanca."""
    gray = ImageChops.invert(im.convert('L'))  # fondo blanco -> 0
    mask = gray.point(lambda v: 255 if v > 255 - WHITE_THRESHOLD else 0)
    return mask.getbbox()


def process(src, dst):
    original = Image.open(src)
    fmt, size_before = original.format, original.size
    im = on_white(original)
    box = content_box(im) or (0, 0, im.width, im.height)
    trimmed = box != (0, 0, im.width, im.height)
    # Ya es WebP cuadrada, sin nada que recortar y dentro del máximo: se copia sin recomprimir.
    if fmt == 'WEBP' and not trimmed and im.width == im.height <= MAX_SIDE:
        shutil.copyfile(src, dst)
        return fmt, size_before, im.size, 'copiada'
    im = im.crop(box)
    side = max(im.size)
    side = round(side * (1 + 2 * MARGIN))
    canvas = Image.new('RGB', (side, side), 'white')
    canvas.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    if side > MAX_SIDE:
        canvas = canvas.resize((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
    canvas.save(dst, 'WEBP', quality=85, method=6)
    return fmt, size_before, canvas.size, 'recortada' if trimmed else 'centrada'


def main(data_dir, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    files = {match_key(f): f for f in os.listdir(data_dir)
             if os.path.splitext(f.strip())[1].lower() in ('.jpg', '.jpeg', '.png', '.webp', '.avif')}
    with open(os.path.join(data_dir, 'productos_para_cargar.csv'), encoding='utf-8-sig', newline='') as fh:
        rows = list(csv.DictReader(fh))
    used, problems = {}, []
    print('original | antes | después | resolución | modo')
    for row in rows:
        wanted = row['archivo_foto'].strip()
        if not wanted:
            continue
        name = files.get(match_key(wanted))
        if not name:
            problems.append(f'sin archivo: {wanted}')
            continue
        if name in used:
            problems.append(f'foto repetida: {name}')
            continue
        dst_name = slug(name) + '.webp'
        used[name] = dst_name
        src, dst = os.path.join(data_dir, name), os.path.join(out_dir, dst_name)
        fmt, size_before, size_after, mode = process(src, dst)
        b0, b1 = os.path.getsize(src), os.path.getsize(dst)
        assert b1 <= MAX_BYTES, f'{dst_name} pesa más de 3 MB'
        small = '  < 600 px' if size_after[0] < 600 else ''
        print(f'{name} ({fmt} {size_before[0]}x{size_before[1]}) | {b0 / 1024:.0f} KB | {b1 / 1024:.0f} KB | '
              f'{size_after[0]}x{size_after[1]}{small} | {mode} -> {dst_name}')
    for p in problems:
        print('PROBLEMA:', p)
    return 1 if problems else 0


def _self_check():
    assert match_key('Gin Gordon_s .jpg') == 'gin gordon_s'
    assert match_key('Pisco Portón 750 ml.png') == match_key('pisco porton 750 ml.webp')
    assert slug('Vino Tinto Tabernero Borgoña tinto (Perú).webp') == 'vino-tinto-tabernero-borgona-tinto-peru'
    im = Image.new('RGB', (100, 50), 'white')
    im.paste((0, 0, 0), (10, 10, 30, 40))
    assert content_box(im) == (10, 10, 30, 40)


if __name__ == '__main__':
    _self_check()
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    sys.exit(main(sys.argv[1], sys.argv[2]))
