#!/usr/bin/env python3
"""
Unduh foto spesies dari Wikipedia / Wikimedia Commons ke folder assets/img,
lalu tulis js/fotos.js (daftar foto lokal) dan assets/img/CREDITS.md (kredit foto).

Cara pakai (dari folder utama proyek, butuh internet dan Python 3):
    python tools/ambil-foto.py            # lanjutkan unduh spesies yang belum ada
    python tools/ambil-foto.py --paksa    # unduh ulang semua foto dari awal

Hanya memakai pustaka bawaan Python, tidak perlu pip install.
"""
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'assets', 'img')
CACHE_PATH = os.path.join(ROOT, 'tools', '.cache-foto.json')
CREDITS_PATH = os.path.join(IMG, 'CREDITS.md')

API_EN = os.environ.get('WIKI_API', 'https://en.wikipedia.org/w/api.php')
API_ID = 'https://id.wikipedia.org/w/api.php'
API_COMMONS = 'https://commons.wikimedia.org/w/api.php'
UA = 'ZooniverseTugasKuliah/1.2 (proyek mahasiswa UTY; Python urllib)'

JUMLAH = 4          # maksimal foto per spesies (1 utama + sampai 3 galeri)
MIN_LEBAR = 320     # abaikan gambar terlalu kecil / ikon
MIN_TINGGI = 220
PAKSA = '--paksa' in sys.argv

# Nama berkas yang bukan foto satwa/tumbuhan asli
BAD = re.compile(
    r'map|range|distribution|status|icon|logo|flag|diagram|symbol|stamp|postage|prangko|perangko|coin|'
    r'banknote|skull|skeleton|iucn|red_list|commons|wiki|edit|question|ambox|gnome|chart|graph|portal|'
    r'silhouette|drawing|illustration|plate|painting|lithograph|engraving|sketch|cartoon|poster|statue|'
    r'sculpture|mural|figurine|fossil|specimen|museum|taxiderm|tattoo|phylogen|cladogram|coat_of_arms|'
    r'emblem|collage|montage',
    re.I,
)


def muat_cache():
    """Muat metadata foto yang sudah pernah diunduh agar tidak memanggil API berulang."""
    if os.path.exists(CACHE_PATH):
        try:
            with open(CACHE_PATH, encoding='utf8') as f:
                return json.load(f)
        except Exception:  # noqa: BLE001
            pass

    cache = {}
    if os.path.exists(CREDITS_PATH):
        with open(CREDITS_PATH, encoding='utf8') as f:
            for baris in f:
                baris = baris.strip()
                m = re.match(r'^- (([a-z0-9-]+)-\d+\.(?:jpg|png)):', baris)
                if m:
                    nama_file, kunci = m.group(1), m.group(2)
                    if os.path.exists(os.path.join(IMG, nama_file)):
                        cache.setdefault(kunci, []).append({'file': nama_file, 'kredit': baris})
    return cache


def simpan_cache(cache):
    with open(CACHE_PATH, 'w', encoding='utf8') as f:
        json.dump(cache, f, indent=2, ensure_ascii=False)


def ambil(url, biner=False):
    """GET dengan retry otomatis dan penanganan khusus HTTP 429 (Too Many Requests)."""
    err = None
    for i in range(4):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=40) as r:
                data = r.read()
            return data if biner else json.loads(data.decode('utf8'))
        except urllib.error.HTTPError as e:
            err = e
            if e.code == 429:
                retry_after = e.headers.get('Retry-After')
                jeda = int(retry_after) if (retry_after and retry_after.isdigit()) else (6 * (i + 1))
                print(f'   [rate limit 429] menunggu {jeda} detik...')
                time.sleep(jeda)
            else:
                time.sleep(2.0 * (i + 1))
        except Exception as e:  # noqa: BLE001
            err = e
            time.sleep(2.0 * (i + 1))
    raise err


def api(endpoint, **p):
    time.sleep(1.0)  # jeda sopan agar tidak terkena batas rate limit Wikimedia
    q = {'format': 'json', 'action': 'query', 'redirects': 1}
    q.update(p)
    return ambil(endpoint + '?' + urllib.parse.urlencode(q))


def meta(m, k):
    """Ambil teks polos dari extmetadata (Artist, LicenseShortName)."""
    return re.sub(r'<[^>]+>', '', html.unescape(m.get(k, {}).get('value', ''))).strip()


def skor(nama, kunci_latin):
    """Prioritaskan foto yang memuat nama ilmiah dan berformat JPG."""
    n = nama.lower()
    return sum(2 for w in kunci_latin if w in n) + (1 if re.search(r'\.jpe?g$', n) else 0)


def cari_di_wiki(endpoint, judul_list, kunci_latin):
    """Cari foto dari gambar utama dan galeri artikel Wikipedia."""
    for judul in judul_list:
        hasil = []
        try:
            j = api(endpoint, prop='pageimages', piprop='thumbnail|name', pithumbsize=1280, titles=judul)
            p = next(iter(j['query']['pages'].values()))
            if 'thumbnail' in p and not BAD.search(p.get('pageimage', '')):
                nama = 'File:' + p['pageimage']
                info = api(endpoint, prop='imageinfo', iiprop='extmetadata|size', titles=nama)
                ip = next(iter(info['query']['pages'].values()))
                ii_utama = (ip.get('imageinfo') or [{}])[0]
                if ii_utama.get('width', MIN_LEBAR) >= MIN_LEBAR and ii_utama.get('height', MIN_TINGGI) >= MIN_TINGGI:
                    m = ii_utama.get('extmetadata', {})
                    hasil.append((p['thumbnail']['source'], nama, meta(m, 'Artist'), meta(m, 'LicenseShortName')))

            g = api(
                endpoint,
                generator='images',
                gimlimit=50,
                prop='imageinfo',
                iiprop='url|mime|size|extmetadata',
                iiurlwidth=960,
                titles=judul,
            )
            halaman = sorted(
                g.get('query', {}).get('pages', {}).values(),
                key=lambda pg: -skor(pg['title'], kunci_latin),
            )
            for pg in halaman:
                ii = (pg.get('imageinfo') or [{}])[0]
                if not ii or not re.search(r'jpeg|png', ii.get('mime', '')) or BAD.search(pg['title']):
                    continue
                if ii.get('width', 0) < MIN_LEBAR or ii.get('height', 0) < MIN_TINGGI:
                    continue
                if any(h[1] == pg['title'] for h in hasil):
                    continue
                m = ii.get('extmetadata', {})
                hasil.append((ii.get('thumburl') or ii['url'], pg['title'], meta(m, 'Artist'), meta(m, 'LicenseShortName')))
        except Exception as e:  # noqa: BLE001
            print(f'   gagal untuk judul "{judul}": {e}')

        if hasil:
            return hasil[:JUMLAH]
    return []


def cari_di_commons(judul_list, kunci_latin):
    """Fallback terakhir: cari berkas foto langsung di Wikimedia Commons."""
    hasil = []
    for judul in judul_list:
        try:
            g = api(
                API_COMMONS,
                generator='search',
                gsrsearch=f'filetype:bitmap {judul}',
                gsrnamespace=6,
                gsrlimit=20,
                prop='imageinfo',
                iiprop='url|mime|size|extmetadata',
                iiurlwidth=960,
            )
            halaman = sorted(
                g.get('query', {}).get('pages', {}).values(),
                key=lambda pg: -skor(pg['title'], kunci_latin),
            )
            for pg in halaman:
                ii = (pg.get('imageinfo') or [{}])[0]
                if not ii or not re.search(r'jpeg|png', ii.get('mime', '')) or BAD.search(pg['title']):
                    continue
                if ii.get('width', 0) < MIN_LEBAR or ii.get('height', 0) < MIN_TINGGI:
                    continue
                if kunci_latin and not any(w in pg['title'].lower() for w in kunci_latin):
                    continue
                if any(h[1] == pg['title'] for h in hasil):
                    continue
                m = ii.get('extmetadata', {})
                hasil.append((ii.get('thumburl') or ii['url'], pg['title'], meta(m, 'Artist'), meta(m, 'LicenseShortName')))
        except Exception as e:  # noqa: BLE001
            print(f'   gagal cari Commons untuk "{judul}": {e}')

        if hasil:
            return hasil[:JUMLAH]
    return []


def cari(judul_list, kunci_latin=()):
    """Cari berjenjang: Wikipedia Inggris -> Wikipedia Indonesia -> Wikimedia Commons."""
    return (
        cari_di_wiki(API_EN, judul_list, kunci_latin)
        or cari_di_wiki(API_ID, judul_list, kunci_latin)
        or cari_di_commons(judul_list, kunci_latin)
    )


def main():
    with open(os.path.join(ROOT, 'tools', 'daftar-foto.json'), encoding='utf8') as f:
        daftar = json.load(f)

    os.makedirs(IMG, exist_ok=True)
    cache = {} if PAKSA else muat_cache()
    foto, kredit, kosong = {}, [], []
    total = len(daftar)

    for n, (kunci, judul) in enumerate(daftar.items(), 1):
        entri_cache = cache.get(kunci, [])
        if (
            not PAKSA
            and entri_cache
            and all(os.path.exists(os.path.join(IMG, item['file'])) for item in entri_cache)
        ):
            print(f'[{n}/{total}] {kunci} -> dilewati (sudah ada {len(entri_cache)} foto)')
            foto[kunci] = ['assets/img/' + item['file'] for item in entri_cache]
            kredit.extend(item['kredit'] for item in entri_cache)
            continue

        print(f'[{n}/{total}] {kunci} -> mengunduh...')
        jalur, entri_baru = [], []
        latin = [w.lower() for j in judul for w in j.replace("'", ' ').split() if len(w) > 3]

        for i, (url, nama, pembuat, lisensi) in enumerate(cari(judul, latin), 1):
            ext = '.png' if url.lower().split('?')[0].endswith('.png') else '.jpg'
            nb = f'{kunci}-{i}{ext}'
            path = os.path.join(IMG, nb)
            try:
                with open(path, 'wb') as f:
                    f.write(ambil(url, True))
                time.sleep(0.8)
            except Exception as e:  # noqa: BLE001
                print(f'   gagal unduh {url}: {e}')
                continue

            baris_kredit = (
                f"- {nb}: {nama.replace('File:', '')}, oleh {pembuat or 'tidak diketahui'}, "
                f"lisensi {lisensi or 'lihat halaman berkas'}. "
                f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(nama.replace(' ', '_'))}"
            )
            jalur.append('assets/img/' + nb)
            kredit.append(baris_kredit)
            entri_baru.append({'file': nb, 'kredit': baris_kredit})

        if jalur:
            foto[kunci] = jalur
            cache[kunci] = entri_baru
            simpan_cache(cache)
        else:
            kosong.append(kunci)
            print('   (tidak ada foto ditemukan)')

    with open(os.path.join(ROOT, 'js', 'fotos.js'), 'w', encoding='utf8') as f:
        f.write('/* Dibuat otomatis oleh tools/ambil-foto.py. Jangan diedit manual. */\n')
        f.write('const FOTO=' + json.dumps(foto, indent=1, ensure_ascii=False) + ';\n')

    with open(CREDITS_PATH, 'w', encoding='utf8') as f:
        f.write(
            '# Kredit foto\n\nFoto berasal dari Wikipedia dan Wikimedia Commons. '
            'Tiap foto memakai lisensi masing-masing, cek tautan di bawah sebelum dipakai di luar tugas ini.\n\n'
        )
        f.write('\n'.join(kredit) + '\n')

    print(f'\nSelesai: {len(foto)} dari {total} kunci punya foto.')
    if kosong:
        print('Belum ada foto untuk:', ', '.join(kosong), '(situs akan memakai kotak berlabel atau memuat online)')


if __name__ == '__main__':
    main()