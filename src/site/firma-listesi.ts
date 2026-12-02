/* ─────────────────────────────────────────────────────────────
   Firma Listesi sayfasının ayarları ve verisi.
   Fiyat ya da Shopier linki değişince yalnızca FIRMA_LISTESI'ni düzenle.
   SEKTORLER ileride il/sektör SEO sayfalarında da kullanılacak:
   slug'ları değiştirme, yalnızca yeni satır ekle.
   ───────────────────────────────────────────────────────────── */

export type Tier = {
  id: string
  /** Kaç sektöre kadar seçilebilir. */
  sectors: number
  /** true → il seçimi yok, tüm Türkiye. */
  nationwide?: boolean
  name: string
  nameEn: string
  price: string
  priceEn: string
  /** Shopier ürün linki. "SHOPIER_LINK_…" ile başlıyorsa henüz doldurulmamış sayılır. */
  shopier: string
}

export const FIRMA_LISTESI = {
  tiers: [
    {
      id: "tek",
      sectors: 1,
      name: "Tek il + tek sektör",
      nameEn: "One province + one sector",
      price: "750 ₺",
      priceEn: "₺750",
      shopier: "https://www.shopier.com/kheshigstudioo/53706613",
    },
    {
      id: "uc",
      sectors: 3,
      name: "Tek il + 3 sektöre kadar",
      nameEn: "One province + up to 3 sectors",
      price: "1.250 ₺",
      priceEn: "₺1,250",
      shopier: "https://www.shopier.com/kheshigstudioo/53706639",
    },
    {
      id: "turkiye",
      sectors: 1,
      nationwide: true,
      name: "Tüm Türkiye, tek sektör",
      nameEn: "All of Türkiye, one sector",
      price: "2.500 ₺",
      priceEn: "₺2,500",
      shopier: "https://www.shopier.com/kheshigstudioo/53706658",
    },
  ] satisfies Tier[],
  /** JSON-LD'deki en düşük fiyat (sayı, ₺). */
  lowPrice: 750,
  highPrice: 2500,
  deliveryDays: 1,
}

export function shopierReady(t: Tier) {
  return t.shopier.startsWith("https://")
}

/** Türkçe karakterleri dönüştürerek adres dostu slug üretir: "İç mimar" → "ic-mimar". */
export function slugify(s: string) {
  return s
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/â/g, "a")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export const ILLER = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara", "Antalya", "Ardahan", "Artvin",
  "Aydın", "Balıkesir", "Bartın", "Batman", "Bayburt", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur",
  "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne", "Elazığ", "Erzincan",
  "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari", "Hatay", "Iğdır", "Isparta", "İstanbul",
  "İzmir", "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kırıkkale", "Kırklareli", "Kırşehir",
  "Kilis", "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Mardin", "Mersin", "Muğla", "Muş",
  "Nevşehir", "Niğde", "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas",
  "Şanlıurfa", "Şırnak", "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak", "Van", "Yalova", "Yozgat",
  "Zonguldak",
].map((ad) => ({ ad, slug: slugify(ad) }))

/* Sipariş formundaki sektör önerileri. Liste kapalı değil: müşteri listede
   olmayan bir sektörü de yazabilir. Eczane, avukat, kreş, anaokulu, klinik ve
   medikal bilerek yok. */
const SEKTOR_ADLARI = [
  // yapı ve ev
  "İç mimar", "Mimarlık ofisi", "İnşaat firması", "Yapı market", "Nalbur", "Hırdavat", "Mobilyacı", "Cam balkon",
  "Elektrikçi", "Tesisatçı", "Boya badana", "Halı yıkama", "Temizlik şirketi", "Evden eve nakliyat", "Beyaz eşya servisi",
  // otomotiv
  "Oto tamir", "Oto servis", "Oto kaporta", "Oto boya", "Oto elektrik", "Oto yıkama", "Lastikçi", "Rot balans",
  "Oto yedek parça", "Oto galeri", "Araç kiralama", "Oto kurtarma", "Sürücü kursu",
  // yeme içme
  "Restoran", "Lokanta", "Kafe", "Pastane", "Fırın", "Pizzacı", "Kebapçı", "Dönerci", "Çiğ köfteci", "Kahvaltı salonu",
  "Catering",
  // perakende
  "Market", "Kasap", "Manav", "Şarküteri", "Kuruyemişçi", "Giyim mağazası", "Ayakkabı mağazası", "Kuyumcu", "Çiçekçi",
  "Petshop", "Kırtasiye", "Cep telefonu mağazası", "Optik",
  // hizmet
  "Kuaför", "Berber", "Güzellik salonu", "Terzi", "Kuru temizleme", "Fotoğrafçı", "Matbaa", "Reklam ajansı",
  "Emlak ofisi", "Muhasebeci", "Mali müşavir", "Sigorta acentesi", "Bilgisayar servisi", "Telefon tamiri",
  "Organizasyon firması", "Düğün salonu", "Spor salonu", "Veteriner", "Diyetisyen", "Psikolog", "Özel okul",
  "Dershane", "Otel", "Pansiyon", "Turizm acentesi", "Kargo şubesi", "Lojistik firması",
]

/* Veritabanındaki sektörler (scripts/seo_veri_uret.py üretir). SEO sayfalarından
   ?sektor=oto-galeri ile gelindiğinde formda doğru adın görünmesi için birleştirilir. */
import VERI_SEKTORLERI from "../../data/seo/sektorler.json"

export const SEKTORLER = (() => {
  const m = new Map<string, string>()
  for (const ad of SEKTOR_ADLARI) m.set(slugify(ad), ad)
  for (const s of VERI_SEKTORLERI as Array<{ slug: string; ad: string }>) if (!m.has(s.slug)) m.set(s.slug, s.ad)
  return [...m].map(([slug, ad]) => ({ ad, slug })).sort((a, b) => a.ad.localeCompare(b.ad, "tr"))
})()

/* Sayfadaki 5 satırlık önizleme. İsimler uydurma, telefonlar maskeli. */
export const ORNEK_SATIRLAR = [
  { firma: "Lale İç Mimarlık", sektor: "İç mimar", il: "Antalya", ilce: "Muratpaşa", telefon: "0242 *** ** 28", site: "Var", puan: "4,8", yorum: 37 },
  { firma: "Konyaaltı Dekor Tasarım", sektor: "İç mimar", il: "Antalya", ilce: "Konyaaltı", telefon: "0532 *** ** 14", site: "Yok", puan: "4,9", yorum: 12 },
  { firma: "Aras Mimarlık Atölyesi", sektor: "İç mimar", il: "Antalya", ilce: "Muratpaşa", telefon: "0242 *** ** 61", site: "Var", puan: "4,6", yorum: 58 },
  { firma: "Kepez Mobilya ve Dekorasyon", sektor: "İç mimar", il: "Antalya", ilce: "Kepez", telefon: "0505 *** ** 90", site: "Yok", puan: "4,3", yorum: 9 },
  { firma: "Aksu Proje Ofisi", sektor: "İç mimar", il: "Antalya", ilce: "Aksu", telefon: "0242 *** ** 07", site: "Var", puan: "5,0", yorum: 21 },
]
