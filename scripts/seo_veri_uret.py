"""
SEO sayfaları için veri üretir: SQLite veritabanından (tablo: kayit) il ve sektör
bazında sayıları çıkarır, data/seo/ altına iki JSON yazar.

Kullanım:
    python scripts/seo_veri_uret.py "C:/Users/ouzhn/OneDrive/Desktop/İş/googlemapsbot/veri/havuz.db"

Çıktılar:
    data/seo/listeler.json   build sırasında sayfaları üretmek için (ayrıntı: data/seo/README.md)
    data/seo/sektorler.json  sitedeki sektör öneri listesi için (slug + ad)
    public/veri/harita.json  Türkiye sektör haritası (/harita/) için tüm il × sektör sayıları

Kurallar:
  - Telefonu boş kayıtlar sayılmaz.
  - Web sitesi yok = site alanı boş ya da yalnızca Facebook/Instagram linki
    (Firma Listesi teslimatındaki tanımla aynı).
  - Eczane, avukat, kreş, anaokulu, klinik ve medikal sektörleri dışarıda.
  - Kombinasyonlarda yalnızca 20 ve üstü firması olanlar yazılır.
Veritabanı salt okunur açılır, değiştirilmez.
"""

import json
import re
import sqlite3
import sys
from collections import defaultdict
from datetime import date
from pathlib import Path

ESIK = 20
HARITA_MIN_IL = 60  # /harita/: en az bu kadar ilde kaydı olan sektörler gösterilir
ILCE_SAYISI = 5
HARIC = ("eczane", "avukat", "kres", "anaokulu", "klinik", "medikal")

# Veritabanındaki arama terimi → sitede görünecek sektör adı.
# Aynı işi anlatan terimler tek sektörde birleşir.
SEKTOR_DUZELT = {
    "BungaloW": "Bungalov",
    "Cafe": "Kafe",
    "Restaruant": "Restoran",
    "Restorant": "Restoran",
    "Özel Dr.": "Özel Doktor",
    "Oto Tamirci": "Oto Tamir",
    "Yedek Parçacı": "Yedek Parça",
    "Oto Lastikçi": "Oto Lastik",
    "Oto Kaporta": "Kaporta",
    "Beauty": "Güzellik Merkezi",
    "Güzellik merkezi": "Güzellik Merkezi",
    "Özel Diş": "Diş Hekimi",
    "Özel Mali Müşavir": "Mali Müşavir",
    "Nakliyat": "Nakliye",
    "Tattoo": "Dövme",
    "Night Clup": "Gece Kulübü",
    "Kebap": "Kebapçı",
    "Döner": "Dönerci",
    "Pide": "Pideci",
}

SITESIZ_RE = re.compile(r"facebook\.com|fb\.com|instagram\.com", re.I)


def slugify(s: str) -> str:
    s = s.replace("İ", "i").replace("I", "i").lower()
    for a, b in (("ı", "i"), ("ş", "s"), ("ğ", "g"), ("ü", "u"), ("ö", "o"), ("ç", "c"), ("â", "a"), ("î", "i"), ("û", "u")):
        s = s.replace(a, b)
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def sitesiz(site: str | None) -> bool:
    site = (site or "").strip()
    return not site or bool(SITESIZ_RE.search(site))


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    db = Path(sys.argv[1])
    if not db.exists():
        sys.exit(f"Veritabanı bulunamadı: {db}")
    out_dir = Path(__file__).resolve().parent.parent / "data" / "seo"
    out_dir.mkdir(parents=True, exist_ok=True)

    con = sqlite3.connect(f"file:{db.as_posix()}?mode=ro", uri=True)
    rows = con.execute(
        "SELECT il, ilce, sektor, site, gun FROM kayit "
        "WHERE telefon IS NOT NULL AND TRIM(telefon) <> '' AND TRIM(IFNULL(il,'')) <> '' AND TRIM(IFNULL(sektor,'')) <> ''"
    )

    kombi = defaultdict(lambda: {"toplam": 0, "sitesiz": 0, "ilce": defaultdict(int), "gun": ""})
    il_top = defaultdict(lambda: {"toplam": 0, "sitesiz": 0})
    sek_top = defaultdict(lambda: {"toplam": 0, "sitesiz": 0})
    atlanan = defaultdict(int)

    for il, ilce, sektor, site, gun in rows:
        il = il.strip()
        sektor = SEKTOR_DUZELT.get(sektor.strip(), sektor.strip())
        s_slug = slugify(sektor)
        if any(h in s_slug for h in HARIC):
            atlanan[sektor] += 1
            continue
        yok = sitesiz(site)
        k = kombi[(il, sektor)]
        k["toplam"] += 1
        k["sitesiz"] += yok
        if ilce and ilce.strip():
            k["ilce"][ilce.strip()] += 1
        if gun and gun > k["gun"]:
            k["gun"] = gun
        for agg in (il_top[il], sek_top[sektor]):
            agg["toplam"] += 1
            agg["sitesiz"] += yok

    kombinasyonlar = []
    for (il, sektor), k in kombi.items():
        if k["toplam"] < ESIK:
            continue
        ilceler = sorted(k["ilce"].items(), key=lambda x: (-x[1], x[0]))[:ILCE_SAYISI]
        kombinasyonlar.append({
            "il": il,
            "il_slug": slugify(il),
            "sektor": sektor,
            "sektor_slug": slugify(sektor),
            "toplam": k["toplam"],
            "sitesiz": k["sitesiz"],
            "ilceler": [{"ad": a, "adet": n} for a, n in ilceler],
            "guncelleme": k["gun"][:7],
        })
    kombinasyonlar.sort(key=lambda x: (-x["toplam"], x["il_slug"], x["sektor_slug"]))

    iller = sorted(
        ({"il": il, "il_slug": slugify(il), **v} for il, v in il_top.items()),
        key=lambda x: x["il_slug"],
    )
    sektorler = sorted(
        ({"sektor": s, "sektor_slug": slugify(s), **v} for s, v in sek_top.items()),
        key=lambda x: x["sektor_slug"],
    )

    veri = {
        "olusturma": date.today().isoformat(),
        "esik": ESIK,
        "iller": iller,
        "sektorler": sektorler,
        "kombinasyonlar": kombinasyonlar,
    }
    (out_dir / "listeler.json").write_text(json.dumps(veri, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (out_dir / "sektorler.json").write_text(
        json.dumps([{"slug": s["sektor_slug"], "ad": s["sektor"]} for s in sektorler], ensure_ascii=False, indent=0),
        encoding="utf-8",
    )

    # Türkiye sektör haritası (/harita/) için il × sektör sayıları, eşiksiz.
    # Yalnızca en az HARITA_MIN_IL ilde kaydı olan sektörler: daha azı çoğunlukla
    # birkaç ilde yapılmış kısmi taramadır, haritada "başka ilde yok" gibi görünür.
    # Tarayıcı indirir, o yüzden sıkışık: diziler ve sıra numaraları.
    kapsam: dict[str, int] = defaultdict(int)
    for (_il, sektor) in kombi:
        kapsam[sektor] += 1
    harita_sek = [x for x in sektorler if kapsam[x["sektor"]] >= HARITA_MIN_IL]
    il_sira = {x["il"]: i for i, x in enumerate(iller)}
    sek_sira = {x["sektor"]: i for i, x in enumerate(harita_sek)}
    harita_k: dict[int, list] = defaultdict(list)
    for (il, sektor), k in kombi.items():
        if sektor in sek_sira:
            harita_k[sek_sira[sektor]].append([il_sira[il], k["toplam"], k["sitesiz"]])
    harita = {
        "olusturma": date.today().isoformat(),
        "min_il": HARITA_MIN_IL,
        "iller": [[x["il_slug"], x["il"], x["toplam"], x["sitesiz"]] for x in iller],
        "sektorler": [[x["sektor_slug"], x["sektor"], x["toplam"], x["sitesiz"]] for x in harita_sek],
        "k": {str(i): sorted(v) for i, v in sorted(harita_k.items())},
    }
    harita_dir = Path(__file__).resolve().parent.parent / "public" / "veri"
    harita_dir.mkdir(parents=True, exist_ok=True)
    (harita_dir / "harita.json").write_text(json.dumps(harita, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    print(f"{len(iller)} il, {len(sektorler)} sektör, {len(kombinasyonlar)} kombinasyon (>= {ESIK} firma)")
    print(f"Harita: {len(harita_sek)} sektör (en az {HARITA_MIN_IL} ilde kaydı olan)")
    print(f"Toplam sayılan kayıt: {sum(v['toplam'] for v in il_top.values())}")
    if atlanan:
        print("Dışarıda bırakılan sektörler:", ", ".join(f"{k} ({v})" for k, v in sorted(atlanan.items())))


if __name__ == "__main__":
    main()
