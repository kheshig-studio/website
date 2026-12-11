"""
Ücretsiz 20 satırlık örnek taleplerini otomatik hazırlar ve gönderir.

Sitedeki örnek formları (Firma Listesi ve /ornek/ cold mail sayfası) lisans sunucusuna
düşer. Bu betik bekleyen talepleri sunucudan alır, firma veritabanından istenen il ve
sektörün 20 satırını Excel'e çıkarır ve sunucuya gönderttirir (mail Resend ile gider,
sana gizli kopya düşer).

Kullanım:
    python scripts/ornek_gonder.py              # yalnızca hazırlar ve listeler, göndermez
    python scripts/ornek_gonder.py --gonder     # hazırlar ve gönderir
    python scripts/ornek_gonder.py --atla 42 --not "B2B, elle"   # bir talebi elle bakılacak diye kapatır

Anahtar: KHESHIG_SAMPLE_TOKEN ortam değişkeni (yoksa sorar). Sunucuda aynı değer
`wrangler secret put SAMPLE_TOKEN` ile tanımlı olmalı.
Yerelde deneme için: KHESHIG_API=http://localhost:8787

Kurallar:
  - Yalnızca telefonu olan kayıtlar; "Sadece web sitesi olmayanlar" seçildiyse sitesizler.
  - Satırlar ilçelere dağıtılır (hepsi tek ilçeden gelmesin), en çok yorum alanlar önce.
  - Eşleşen kayıt 5'ten azsa veya sektör anlaşılamazsa talep gönderilmez, "elle bak" diye listelenir.
  - Veritabanı salt okunur açılır.
"""

from __future__ import annotations

import argparse
import base64
import getpass
import json
import os
import random
import re
import sqlite3
import sys
import urllib.error
import urllib.request
from collections import defaultdict
from datetime import datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from seo_veri_uret import HARIC, SEKTOR_DUZELT, sitesiz, slugify  # noqa: E402

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

VARSAYILAN_DB = "C:/Users/ouzhn/OneDrive/Desktop/İş/googlemapsbot/veri/havuz.db"
VARSAYILAN_CIKTI = "C:/Users/ouzhn/OneDrive/Desktop/İş/googlemapsbot/teslimat/ornekler"
SATIR = 20
EN_AZ = 5

SUTUNLAR_TR = ["Firma", "Sektör", "İl", "İlçe", "Adres", "Telefon", "Web sitesi", "Google puanı", "Yorum sayısı", "Google Maps linki"]
SUTUNLAR_EN = ["Business", "Category", "Province", "District", "Address", "Phone", "Website", "Google rating", "Reviews", "Google Maps link"]


# ── sunucu ───────────────────────────────────────────────

class Api:
    def __init__(self, base: str, token: str):
        self.base = base.rstrip("/")
        self.token = token

    def _istek(self, method: str, path: str, veri: dict | None = None) -> dict:
        req = urllib.request.Request(
            self.base + path,
            method=method,
            data=json.dumps(veri).encode() if veri is not None else None,
            headers={
                "authorization": f"Bearer {self.token}",
                "content-type": "application/json",
                "user-agent": "kheshig-ornek/1.0",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            govde = e.read().decode(errors="replace")[:300]
            raise SystemExit(f"Sunucu hatası {e.code} ({path}): {govde}")

    def bekleyenler(self) -> list[dict]:
        return self._istek("GET", "/v1/samples")["samples"]

    def gonder(self, id_: int, veri: dict) -> None:
        self._istek("POST", f"/v1/samples/{id_}/send", veri)

    def atla(self, id_: int, not_: str) -> None:
        self._istek("POST", f"/v1/samples/{id_}/skip", {"note": not_})


# ── talep metni ──────────────────────────────────────────

def alanlar(govde: str) -> dict[str, str]:
    """'Etiket: değer' satırlarını sözlüğe çevirir."""
    d: dict[str, str] = {}
    for satir in govde.splitlines():
        if ":" in satir:
            k, v = satir.split(":", 1)
            d[k.strip()] = v.strip()
    return d


# ── veritabanı ───────────────────────────────────────────

class Havuz:
    def __init__(self, yol: str):
        if not Path(yol).exists():
            raise SystemExit(f"Veritabanı bulunamadı: {yol}")
        self.con = sqlite3.connect(f"file:{Path(yol).as_posix()}?mode=ro", uri=True)
        # il slug → veritabanındaki yazılış; sektör slug → ham arama terimleri
        self.iller: dict[str, str] = {}
        for (il,) in self.con.execute("SELECT DISTINCT il FROM kayit WHERE TRIM(IFNULL(il,'')) <> ''"):
            self.iller.setdefault(slugify(il.strip()), il)
        self.sektorler: dict[str, set[str]] = defaultdict(set)
        self.sektor_adi: dict[str, str] = {}
        for (s,) in self.con.execute("SELECT DISTINCT sektor FROM kayit WHERE TRIM(IFNULL(sektor,'')) <> ''"):
            ad = SEKTOR_DUZELT.get(s.strip(), s.strip())
            sl = slugify(ad)
            if any(h in sl for h in HARIC):
                continue
            self.sektorler[sl].add(s)
            self.sektor_adi[sl] = ad

    def il_bul(self, metin: str) -> str | None:
        return self.iller.get(slugify(metin))

    def sektor_bul(self, metin: str) -> str | None:
        """Yazılan sektörü bir sektör slug'ına eşler; birden fazla aday varsa None."""
        sl = slugify(SEKTOR_DUZELT.get(metin.strip(), metin.strip()))
        if not sl:
            return None
        if sl in self.sektorler:
            return sl
        # "ic mimar" ↔ "ic-mimarlik" gibi: tekil-çoğul ve ek farkları
        adaylar = [k for k in self.sektorler if k.startswith(sl) or sl.startswith(k)]
        return adaylar[0] if len(adaylar) == 1 else None

    def kayitlar(self, il: str | None, sektor_sl: str, sadece_sitesiz: bool) -> list[tuple]:
        hamlar = sorted(self.sektorler[sektor_sl])
        yer = ",".join("?" * len(hamlar))
        sql = (
            "SELECT ad, kategori, il, ilce, adres, telefon, site, puan, yorum, url FROM kayit "
            f"WHERE sektor IN ({yer}) AND telefon IS NOT NULL AND TRIM(telefon) <> ''"
        )
        args: list = list(hamlar)
        if il:
            sql += " AND il = ?"
            args.append(il)
        rows = self.con.execute(sql, args).fetchall()
        if sadece_sitesiz:
            rows = [r for r in rows if sitesiz(r[6])]
        return rows


def _sayi(v) -> float:
    """Veritabanında puan '4,3', yorum '47.0' gibi yazılı; okunamazsa 0."""
    try:
        return float(str(v or "").strip().replace(",", ".") or 0)
    except ValueError:
        return 0.0


def _yorum(v) -> int | None:
    n = _sayi(v)
    return int(n) if n else None


def sec(rows: list[tuple], adet: int, tohum: int) -> list[tuple]:
    """İlçelere sırayla dağıtarak seçer; her ilçede en çok yorum alan önce."""
    gruplar: dict[str, list[tuple]] = defaultdict(list)
    for r in rows:
        gruplar[(r[3] or "").strip()].append(r)
    for g in gruplar.values():
        g.sort(key=lambda r: (-_sayi(r[8]), -_sayi(r[7])))
    sira = list(gruplar)
    random.Random(tohum).shuffle(sira)
    secilen: list[tuple] = []
    while len(secilen) < adet and any(gruplar.values()):
        for ilce in sira:
            if gruplar[ilce] and len(secilen) < adet:
                secilen.append(gruplar[ilce].pop(0))
    return secilen


def telefon(v: str) -> str:
    ham = re.sub(r"\D", "", v or "")
    if ham.startswith("90") and len(ham) == 12:
        ham = "0" + ham[2:]
    if len(ham) == 10:
        ham = "0" + ham
    if len(ham) == 11:
        return f"{ham[:4]} {ham[4:7]} {ham[7:9]} {ham[9:]}"
    return (v or "").strip()


def excel(rows: list[tuple], yol: Path, baslik: str, en: bool) -> None:
    from openpyxl import Workbook
    from openpyxl.styles import Alignment, Font

    wb = Workbook()
    ws = wb.active
    ws.title = "Sample" if en else "Örnek"
    ws["A1"] = baslik
    ws["A1"].font = Font(bold=True, size=13)
    ws["A2"] = ("Source: Google Maps business profiles · kheshig.studio" if en
                else "Kaynak: Google Haritalar işletme profilleri · kheshig.studio")
    ws["A2"].font = Font(size=9, color="666666")
    ws.append([])
    ws.append(SUTUNLAR_EN if en else SUTUNLAR_TR)
    for c in ws[4]:
        c.font = Font(bold=True)
        c.alignment = Alignment(horizontal="left")
    yok = "None" if en else "Yok"
    for ad, kategori, il, ilce, adres, tel, site, puan, yorum, url in rows:
        ws.append([
            ad, kategori, il, ilce, adres, telefon(tel),
            yok if sitesiz(site) else site, puan, _yorum(yorum), url,
        ])
        if url:
            ws.cell(row=ws.max_row, column=10).hyperlink = url
    for col, w in zip("ABCDEFGHIJ", (38, 22, 12, 16, 50, 16, 30, 12, 12, 40)):
        ws.column_dimensions[col].width = w
    ws.freeze_panes = "A5"
    yol.parent.mkdir(parents=True, exist_ok=True)
    wb.save(yol)


# ── ana akış ─────────────────────────────────────────────

def hazirla(t: dict, havuz: Havuz, cikti: Path) -> dict:
    """Bir talep için Excel'i yazar; gönderilecek veriyi ya da 'elle' sebebini döner."""
    f = alanlar(t["body"])
    en = "İngilizce site" in t["body"] or "/en/" in t["body"]
    il_metin = f.get("İl", "")
    tum_turkiye = il_metin == "Tüm Türkiye"
    il = None if tum_turkiye else havuz.il_bul(il_metin)
    if not tum_turkiye and not il:
        return {"elle": f"il anlaşılamadı: {il_metin!r}"}
    sektor_metin = f.get("Sektör", "").split(",")[0].strip()
    sl = havuz.sektor_bul(sektor_metin)
    if not sl:
        return {"elle": f"sektör anlaşılamadı: {sektor_metin!r}"}
    sitesizler = f.get("Sadece web sitesi olmayanlar", "") == "Evet"
    rows = havuz.kayitlar(il, sl, sitesizler)
    if len(rows) < EN_AZ:
        return {"elle": f"yalnızca {len(rows)} kayıt var ({il_metin} / {havuz.sektor_adi[sl]})"}

    secilen = sec(rows, SATIR, t["id"])
    il_adi = "Türkiye" if tum_turkiye else il
    sektor_adi = havuz.sektor_adi[sl]
    dosya = f"{slugify(il_adi)}-{sl}-{'sample' if en else 'ornek'}.xlsx"
    yol = cikti / f"{t['id']}-{dosya}"
    baslik = (f"{il_adi} {sektor_adi}: free {len(secilen)}-row sample" if en
              else f"{il_adi} {sektor_adi}: ücretsiz {len(secilen)} satırlık örnek")
    excel(secilen, yol, baslik, en)
    return {
        "yol": yol,
        "veri": {
            "filename": dosya,
            "content": base64.b64encode(yol.read_bytes()).decode(),
            "rows": len(secilen),
            "total": len(rows),
            "il": il_adi,
            "sektor": sektor_adi,
            "il_slug": "" if tum_turkiye else slugify(il_adi),
            "sektor_slug": sl,
        },
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="Ücretsiz örnek taleplerini hazırlar ve gönderir.")
    ap.add_argument("--gonder", action="store_true", help="hazırlananları müşteriye gönder")
    ap.add_argument("--atla", type=int, metavar="ID", help="bu talebi elle bakılacak diye kapat")
    ap.add_argument("--not", dest="not_", default="elle", help="--atla ile kaydedilecek not")
    ap.add_argument("--db", default=VARSAYILAN_DB)
    ap.add_argument("--cikti", type=Path, default=Path(VARSAYILAN_CIKTI))
    a = ap.parse_args()

    token = os.environ.get("KHESHIG_SAMPLE_TOKEN") or getpass.getpass("SAMPLE_TOKEN: ")
    api = Api(os.environ.get("KHESHIG_API", "https://api.kheshig.studio"), token)

    if a.atla:
        api.atla(a.atla, a.not_)
        print(f"#{a.atla} kapatıldı ({a.not_}).")
        return

    talepler = api.bekleyenler()
    if not talepler:
        print("Bekleyen örnek talebi yok.")
        return
    havuz = Havuz(a.db)
    gonderilen = 0
    for t in talepler:
        zaman = datetime.fromtimestamp(t["created_at"] / 1000).strftime("%d.%m %H:%M")
        bas = f"#{t['id']} {zaman} {t['email']}"
        s = hazirla(t, havuz, a.cikti)
        if "elle" in s:
            print(f"  ELLE BAK  {bas}: {s['elle']}")
            continue
        v = s["veri"]
        bilgi = f"{v['il']} / {v['sektor']}: {v['rows']} satır (toplam {v['total']})"
        if a.gonder:
            try:
                api.gonder(t["id"], v)
            except SystemExit as e:  # bir mail gitmezse diğerlerine devam
                print(f"  HATA      {bas}: {e}")
                continue
            gonderilen += 1
            print(f"  GÖNDERİLDİ {bas}: {bilgi}")
        else:
            print(f"  HAZIR     {bas}: {bilgi} → {s['yol']}")
    if not a.gonder:
        print("\nGöndermek için: python scripts/ornek_gonder.py --gonder")
    else:
        print(f"\n{gonderilen} örnek gönderildi.")


if __name__ == "__main__":
    main()
