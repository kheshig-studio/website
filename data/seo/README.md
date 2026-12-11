# SEO sayfa verisi

`/liste/` altındaki il ve sektör sayfaları bu klasördeki JSON'dan build sırasında üretilir
(`seo-sayfalari.ts`, bileşenler `src/seo/`).

## Güncelleme

```
python scripts/seo_veri_uret.py "C:/Users/ouzhn/OneDrive/Desktop/İş/googlemapsbot/veri/havuz.db"
python scripts/og_uret.py
npm run build
```

Betik veritabanını salt okunur açar. Kaç il+sektör sayfası üretileceği `vite.config.ts`
içindeki `MAX_SAYFA` ile ayarlanır: önce her ilin en büyük 5 kombinasyonu (`src/seo/model.ts`,
`IL_BASI`), kalan yer Türkiye genelinde firma sayısı en büyük olanlarla dolar.

## listeler.json

| Alan | Açıklama |
|---|---|
| `olusturma` | Dosyanın üretildiği gün |
| `esik` | Kombinasyon için en az firma sayısı (20) |
| `iller[]` | `il`, `il_slug`, `toplam`, `sitesiz`: ilin tüm sektörlerdeki toplamı |
| `sektorler[]` | `sektor`, `sektor_slug`, `toplam`, `sitesiz`: sektörün Türkiye toplamı |
| `kombinasyonlar[]` | Yalnızca `toplam >= esik` olanlar, büyükten küçüğe |

`kombinasyonlar[]` alanları:

| Alan | Açıklama |
|---|---|
| `il`, `il_slug` | İl adı ve adres parçası (`İstanbul` → `istanbul`) |
| `sektor`, `sektor_slug` | Sektör adı ve adres parçası (`İç Mimar` → `ic-mimar`) |
| `toplam` | Telefonu olan firma sayısı |
| `sitesiz` | Web sitesi olmayan ya da yalnızca Facebook/Instagram linki olan firma sayısı |
| `ilceler[]` | En çok firma olan 5 ilçe: `{ ad, adet }` |
| `guncelleme` | Bu kombinasyondaki en yeni kaydın ayı (`YYYY-MM`) |

## sektorler.json

`[{ slug, ad }]`. Sitedeki sipariş formunun sektör öneri listesine eklenir; SEO
sayfalarından `?sektor=oto-galeri` ile gelindiğinde formda doğru ad görünür.

## Kurallar

- Telefonu boş kayıtlar sayılmaz.
- Eczane, avukat, kreş, anaokulu, klinik ve medikal sektörleri dışarıda.
- Benzer arama terimleri tek sektörde birleşir (`Cafe` + `Kafe`, `Nakliyat` + `Nakliye` …),
  liste `scripts/seo_veri_uret.py` içindeki `SEKTOR_DUZELT`'te.
