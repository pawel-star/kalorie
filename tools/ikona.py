"""Rysuje ikonę aplikacji (zielone tło, biały pierścień postępu) bez dodatkowych bibliotek.
Uruchomienie z folderu repo: python3 tools/ikona.py"""
import math, struct, zlib

BG = (47, 107, 79)
TOR = (92, 142, 118)
BIALY = (255, 255, 255)

def piksel(x, y):
    # x, y w zakresie -1..1; zwraca kolor
    r = math.hypot(x, y)
    if 0.40 <= r <= 0.58:
        kat = (math.degrees(math.atan2(x, -y)) + 360) % 360  # 0 na górze, zgodnie z zegarem
        return BIALY if kat <= 252 else TOR
    for kx, ky in ((0.0, -0.49), (0.49 * math.sin(math.radians(252)), -0.49 * math.cos(math.radians(252)))):
        if math.hypot(x - kx, y - ky) <= 0.09:
            return BIALY
    if r <= 0.13:
        return BIALY
    return BG

def png(n, plik, ss=3):
    wiersze = bytearray()
    for j in range(n):
        wiersze.append(0)
        for i in range(n):
            acc = [0, 0, 0]
            for a in range(ss):
                for b in range(ss):
                    x = ((i + (a + 0.5) / ss) / n) * 2 - 1
                    y = ((j + (b + 0.5) / ss) / n) * 2 - 1
                    c = piksel(x, y)
                    acc[0] += c[0]; acc[1] += c[1]; acc[2] += c[2]
            wiersze.extend(v // (ss * ss) for v in acc)
    def blok(typ, dane):
        return struct.pack(">I", len(dane)) + typ + dane + struct.pack(">I", zlib.crc32(typ + dane) & 0xffffffff)
    with open(plik, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + blok(b"IHDR", struct.pack(">IIBBBBB", n, n, 8, 2, 0, 0, 0))
                + blok(b"IDAT", zlib.compress(bytes(wiersze), 9)) + blok(b"IEND", b""))

for rozmiar, nazwa in ((512, "icon-512.png"), (192, "icon-192.png"), (180, "apple-touch-icon.png")):
    png(rozmiar, nazwa)
    print(nazwa)
