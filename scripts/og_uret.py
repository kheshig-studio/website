"""
/liste/ sayfaları için paylaşım görselleri (og:image) üretir.

Bir SEO sayfası WhatsApp, LinkedIn ya da X'te paylaşıldığında o sayfanın il, sektör
ve firma sayısını gösteren 1200×630 bir kart çıkar. Görseli olmayan sayfa sitenin
genel görselini kullanır, yani bu betik çalıştırılmasa da site bozulmaz.

Kullanım (seo_veri_uret.py'den sonra):
    python scripts/og_uret.py

Çıktı: public/og/liste/<il>.jpg ve public/og/liste/<il>/<sektor>.jpg
Hangi il+sektör kartlarının üretileceği src/seo/model.ts'teki seçimle aynıdır:
her ilden en büyük IL_BASI kombinasyon, kalan yer MAX_SAYFA'ya kadar en büyükler.
O iki değer değişirse buradakileri de güncelle.
"""

from __future__ import annotations

import json
import shutil
from collections import defaultdict
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

try:
    import sys
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

KOK = Path(__file__).resolve().parent.parent
VERI = KOK / "data" / "seo" / "listeler.json"
CIKTI = KOK / "public" / "og" / "liste"
FONT_DIR = KOK / "node_modules" / "@fontsource-variable" / "bricolage-grotesque" / "files"

IL_BASI = 5      # src/seo/model.ts
MAX_SAYFA = 500  # vite.config.ts

W, H = 1200, 630
PAPER = (243, 240, 232)
CARD = (251, 250, 246)
INK = (22, 21, 15)
SOFT = (74, 70, 61)
LINE = (217, 212, 199)
BRAND = (138, 15, 11)


# ── yazı tipi: fontsource dosyaları alfabe alt kümelerine bölünmüş ──

class Yazi:
    """Latin ve Latin Extended dosyalarını harf harf seçerek tek yazı tipi gibi çizer."""

    def __init__(self, boyut: int, kalinlik: int):
        self.fontlar = {}
        for alt in ("latin", "latin-ext"):
            f = ImageFont.truetype(str(FONT_DIR / f"bricolage-grotesque-{alt}-wght-normal.woff2"), boyut)
            f.set_variation_by_axes([kalinlik])
            self.fontlar[alt] = f

    def _alt(self, ch: str) -> str:
        o = ord(ch)
        # fontsource'un latin alt kümesi: U+0000-00FF, ı, noktalama (U+2000-206F), €
        return "latin" if o <= 0xFF or o == 0x131 or 0x2000 <= o <= 0x206F or o == 0x20AC else "latin-ext"

    def _parcalar(self, metin: str):
        parca, alt = "", None
        for ch in metin:
            a = self._alt(ch)
            if alt is not None and a != alt:
                yield parca, self.fontlar[alt]
                parca = ""
            parca += ch
            alt = a
        if parca:
            yield parca, self.fontlar[alt]

    def genislik(self, metin: str) -> float:
        return sum(f.getlength(p) for p, f in self._parcalar(metin))

    def ciz(self, d: ImageDraw.ImageDraw, xy: tuple[float, float], metin: str, renk) -> None:
        x, y = xy
        for p, f in self._parcalar(metin):
            d.text((x, y), p, font=f, fill=renk, anchor="ls")
            x += f.getlength(p)


def sigdir(metin: str, max_gen: int, boyutlar: list[int], kalinlik: int) -> Yazi:
    for b in boyutlar:
        y = Yazi(b, kalinlik)
        if y.genislik(metin) <= max_gen:
            return y
    return Yazi(boyutlar[-1], kalinlik)


sayi = lambda n: f"{n:,}".replace(",", ".")


def kart(yol: Path, ust: str, baslik: str, alt_baslik: str | None, buyuk: str, buyuk_ek: str, satirlar: list[str]) -> None:
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)
    pad = 72
    # üst satır
    Yazi(24, 700).ciz(d, (pad, pad + 20), "Kheshig Studio", INK)
    etiket = Yazi(22, 600)
    etiket.ciz(d, (W - pad - etiket.genislik(ust), pad + 20), ust, BRAND)
    d.line([(pad, pad + 44), (W - pad, pad + 44)], fill=LINE, width=2)

    # başlık (il / sektör)
    max_gen = W - 2 * pad
    y = 250 if alt_baslik else 310  # tek satırsa üst çizgiyle kutunun ortasına
    b1 = sigdir(baslik, max_gen, [92, 84, 76, 68, 60] if alt_baslik else [120, 108, 96, 84, 72], 800)
    b1.ciz(d, (pad, y), baslik, INK)
    if alt_baslik:
        y += 96
        b2 = sigdir(alt_baslik, max_gen, [92, 84, 76, 68, 60, 52], 800)
        b2.ciz(d, (pad, y), alt_baslik, INK)

    # sayı kutusu
    kutu_y = 418
    d.rounded_rectangle([(pad, kutu_y), (W - pad, H - pad)], radius=22, fill=CARD, outline=LINE, width=2)
    by = H - pad - 44
    s = Yazi(64, 800)
    s.ciz(d, (pad + 36, by), buyuk, INK)
    ek = Yazi(28, 500)
    ek.ciz(d, (pad + 36 + s.genislik(buyuk) + 16, by), buyuk_ek, SOFT)
    sag = Yazi(24, 500)
    for i, t in enumerate(satirlar[:2]):
        sag.ciz(d, (W - pad - 36 - sag.genislik(t), by - 34 + i * 34), t, SOFT)

    yol.parent.mkdir(parents=True, exist_ok=True)
    img.save(yol, "JPEG", quality=84, optimize=True, progressive=True)


def secim(kombi: list[dict]) -> list[dict]:
    sayac: dict[str, int] = defaultdict(int)
    secilen: list[dict] = []
    gorulen: set[int] = set()
    for i, k in enumerate(kombi):
        if sayac[k["il_slug"]] < IL_BASI:
            sayac[k["il_slug"]] += 1
            secilen.append(k)
            gorulen.add(i)
    for i, k in enumerate(kombi):
        if len(secilen) >= MAX_SAYFA:
            break
        if i not in gorulen:
            secilen.append(k)
            gorulen.add(i)
    return secilen


def main() -> None:
    v = json.loads(VERI.read_text(encoding="utf-8"))
    if CIKTI.exists():
        shutil.rmtree(CIKTI)  # eski veriden kalan kartlar silinsin
    kombi = v["kombinasyonlar"]
    il_sektor = defaultdict(int)
    for k in kombi:
        il_sektor[k["il_slug"]] += 1

    n = 0
    for k in secim(kombi):
        yuzde = round(k["sitesiz"] / k["toplam"] * 100) if k["toplam"] else 0
        kart(
            CIKTI / k["il_slug"] / f"{k['sektor_slug']}.jpg",
            "Firma listesi",
            k["il"],
            k["sektor"],
            sayi(k["toplam"]),
            "firma",
            ["Telefonlu, Excel", f"Web sitesi olmayan: %{yuzde}"],
        )
        n += 1
    for il in v["iller"]:
        if not il_sektor[il["il_slug"]]:
            continue
        kart(
            CIKTI / f"{il['il_slug']}.jpg",
            "Firma listesi",
            il["il"],
            None,
            sayi(il["toplam"]),
            "firma",
            [f"{il_sektor[il['il_slug']]} sektör", "Telefonlu, Excel"],
        )
        n += 1
    # Ücretsiz araçların kartları (/harita/, /whatsapp/)
    harita_sektor = len(json.loads((KOK / "public" / "veri" / "harita.json").read_text(encoding="utf-8"))["sektorler"])
    top = sum(il["toplam"] for il in v["iller"])
    sitesiz = sum(il["sitesiz"] for il in v["iller"])
    kart(
        CIKTI.parent / "harita.jpg",
        "Ücretsiz araç",
        "Türkiye",
        "sektör haritası",
        sayi(top),
        "işletme",
        [f"{harita_sektor} sektör, 81 il", f"Web sitesi olmayan: %{round(sitesiz / top * 100)}"],
    )
    kart(
        CIKTI.parent / "whatsapp.jpg",
        "Ücretsiz araç",
        "Excel'den",
        "WhatsApp mesajı",
        "Tek tık",
        "her satıra",
        ["Dosya tarayıcıda kalır", ".xlsx ve .csv"],
    )

    boyut = sum(p.stat().st_size for p in CIKTI.rglob("*.jpg"))
    print(f"{n} görsel, {boyut / 1024 / 1024:.1f} MB: {CIKTI}")


if __name__ == "__main__":
    main()
