#!/usr/bin/env python3
"""
Unduh foto spesies dari Wikipedia / Wikimedia Commons ke folder assets/img,
lalu tulis js/fotos.js (daftar foto lokal) dan assets/img/CREDITS.md (kredit foto).

Cara pakai (dari folder utama proyek, butuh internet dan Python 3):
    python tools/ambil-foto.py            # Windows boleh: py tools/ambil-foto.py
    python tools/ambil-foto.py --paksa    # unduh ulang walau berkasnya sudah ada

Hanya memakai pustaka bawaan Python, tidak perlu pip install.
Judul artikel Wikipedia untuk tiap spesies ada di tools/daftar-foto.json.
"""
import html
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'assets', 'img')
API = os.environ.get('WIKI_API', 'https://en.wikipedia.org/w/api.php')
UA = 'ZooniverseTugasKuliah/1.0 (proyek mahasiswa UTY; Python urllib)'
JUMLAH = 4  # foto per spesies: 1 foto utama + sampai 3 foto galeri
PAKSA = '--paksa' in sys.argv
BAD = re.compile(r'map|range|distribution|status|icon|logo|flag|diagram|symbol|stamp|coin|skull|'
                 r'skeleton|iucn|commons|wiki|edit|question|ambox|gnome|chart|graph|portal|silhouette', re.I)


def ambil(url, biner=False):
    """GET dengan 3 kali percobaan. Wikimedia mewajibkan User-Agent."""
    err = None
    for i in range(3):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=40) as r:
                data = r.read()
            return data if biner else json.loads(data.decode('utf8'))
        except Exception as e:  # noqa: BLE001
            err = e
            time.sleep(1.5 * (i + 1))
    raise err


def api(**p):
    q = {'format': 'json', 'action': 'query', 'redirects': 1}
    q.update(p)
    return ambil(API + '?' + urllib.parse.urlencode(q))


def meta(m, k):
    """Ambil teks polos dari extmetadata (Artist, LicenseShortName)."""
    return re.sub(r'<[^>]+>', '', html.unescape(m.get(k, {}).get('value', ''))).strip()


def cari(judul_list):
    """Kembalikan daftar (url, nama_berkas, pembuat, lisensi), foto utama dulu."""
    for judul in judul_list:
        hasil = []
        try:
            j = api(prop='pageimages', piprop='thumbnail|name', pithumbsize=1280, titles=judul)
            p = next(iter(j['query']['pages'].values()))
            if 'thumbnail' in p:
                nama = 'File:' + p['pageimage']
                info = api(prop='imageinfo', iiprop='extmetadata', titles=nama)
                ip = next(iter(info['query']['pages'].values()))
                m = (ip.get('imageinfo') or [{}])[0].get('extmetadata', {})
                hasil.append((p['thumbnail']['source'], nama, meta(m, 'Artist'), meta(m, 'LicenseShortName')))
            g = api(generator='images', gimlimit=40, prop='imageinfo', iiprop='url|mime|extmetadata',
                    iiurlwidth=960, titles=judul)
            for pg in g.get('query', {}).get('pages', {}).values():
                ii = (pg.get('imageinfo') or [{}])[0]
                if not ii or not re.search(r'jpeg|png', ii.get('mime', '')) or BAD.search(pg['title']):
                    continue
                if any(h[1] == pg['title'] for h in hasil):
                    continue
                m = ii.get('extmetadata', {})
                hasil.append((ii.get('thumburl') or ii['url'], pg['title'], meta(m, 'Artist'), meta(m, 'LicenseShortName')))
        except Exception as e:  # noqa: BLE001
            print('   gagal untuk judul "%s": %s' % (judul, e))
        if hasil:
            return hasil[:JUMLAH]
    return []


def main():
    with open(os.path.join(ROOT, 'tools', 'daftar-foto.json'), encoding='utf8') as f:
        daftar = json.load(f)
    os.makedirs(IMG, exist_ok=True)
    foto, kredit, kosong = {}, [], []
    for n, (kunci, judul) in enumerate(daftar.items(), 1):
        print('[%d/%d] %s' % (n, len(daftar), kunci))
        jalur = []
        for i, (url, nama, pembuat, lisensi) in enumerate(cari(judul), 1):
            ext = '.png' if url.lower().split('?')[0].endswith('.png') else '.jpg'
            nb = '%s-%d%s' % (kunci, i, ext)
            path = os.path.join(IMG, nb)
            if PAKSA or not os.path.exists(path):
                try:
                    with open(path, 'wb') as f:
                        f.write(ambil(url, True))
                    time.sleep(0.4)  # sopan ke server Wikimedia
                except Exception as e:  # noqa: BLE001
                    print('   gagal unduh %s: %s' % (url, e))
                    continue
            jalur.append('assets/img/' + nb)
            kredit.append('- %s: %s, oleh %s, lisensi %s. https://commons.wikimedia.org/wiki/%s' % (
                nb, nama.replace('File:', ''), pembuat or 'tidak diketahui', lisensi or 'lihat halaman berkas',
                urllib.parse.quote(nama.replace(' ', '_'))))
        if jalur:
            foto[kunci] = jalur
        else:
            kosong.append(kunci)
            print('   (tidak ada foto)')
    with open(os.path.join(ROOT, 'js', 'fotos.js'), 'w', encoding='utf8') as f:
        f.write('/* Dibuat otomatis oleh tools/ambil-foto.py. Jangan diedit manual. */\n')
        f.write('const FOTO=' + json.dumps(foto, indent=1, ensure_ascii=False) + ';\n')
    with open(os.path.join(IMG, 'CREDITS.md'), 'w', encoding='utf8') as f:
        f.write('# Kredit foto\n\nFoto berasal dari Wikipedia dan Wikimedia Commons. '
                'Tiap foto memakai lisensi masing-masing, cek tautan di bawah sebelum dipakai di luar tugas ini.\n\n')
        f.write('\n'.join(kredit) + '\n')
    print('\nSelesai: %d dari %d kunci punya foto.' % (len(foto), len(daftar)))
    if kosong:
        print('Belum ada foto untuk:', ', '.join(kosong), '(situs akan memakai kotak berlabel atau memuat online)')


if __name__ == '__main__':
    main()
