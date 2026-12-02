/* ─────────────────────────────────────────────────────────────
   Örnek işler (vaka çalışmaları). Yeni vaka eklemek için CASES'e
   bir kayıt ekle; ana sayfa şeridi, /ornek-isler/ ve ilgili ürün
   sayfası kendiliğinden güncellenir.
   Kural: müşteri adı ya da kullanıcı adı yazılmaz; yalnızca gerçek sayılar.
   ───────────────────────────────────────────────────────────── */

import type { Route } from "./i18n"

export type CaseStat = { value: string; valueEn?: string; label: string; labelEn: string }

export type CaseStudy = {
  slug: string
  title: string
  titleEn: string
  /** Sektör etiketi */
  sector: string
  sectorEn: string
  problem: string
  problemEn: string
  solution: string
  solutionEn: string
  stats: CaseStat[]
  /** İlgili ürün sayfası: [rota, #çapa]. Boşsa kartta link yok. */
  link?: { route: Route; hash?: string; label: string; labelEn: string }
  /** Bu vakanın gösterileceği ürün sayfaları */
  relatedTo?: Array<"leads">
  /** Ana sayfa şeridinde gösterilsin mi (ilk 3 tanesi) */
  home?: boolean
}

export const CASES: CaseStudy[] = [
  {
    slug: "antalya-ic-mimarlar",
    title: "Antalya iç mimarlık firmaları",
    titleEn: "Interior design firms in Antalya",
    sector: "Veri · Firma listesi",
    sectorEn: "Data · Business list",
    problem: "Bionluk üzerinden gelen sipariş: Antalya'daki iç mimarlık firmalarının telefonlu listesi isteniyordu.",
    problemEn: "An order through Bionluk: a list of interior design firms in Antalya, with phone numbers.",
    solution: "Antalya'nın ilçeleri tek tek tarandı, tekrarlar temizlendi ve web sitesi olan firmalar ayrı sütunda işaretlendi.",
    solutionEn: "Every district of Antalya was scanned, duplicates were removed and firms with a website were flagged in their own column.",
    stats: [
      { value: "216", label: "telefonlu firma", labelEn: "firms with phone" },
      { value: "90", label: "web siteli", labelEn: "with a website" },
      { value: "1 gün", valueEn: "1 day", label: "teslim", labelEn: "delivery" },
    ],
    link: { route: "leads", label: "Firma Listesi", labelEn: "Business Leads" },
    relatedTo: ["leads"],
    home: true,
  },
  {
    slug: "trabzon-sitesiz-isletmeler",
    title: "Trabzon'da web sitesi olmayan işletmeler",
    titleEn: "Businesses without a website in Trabzon",
    sector: "Veri · Firma listesi",
    sectorEn: "Data · Business list",
    problem: "Trabzon genelinde web sitesi olmayan, telefonla ulaşılabilecek işletmelerin listesi isteniyordu.",
    problemEn: "A list of businesses in Trabzon province without a website that can be reached by phone.",
    solution: "Trabzon'daki işletmeler tarandı; web sitesi olmayan ve telefonu olanlar sektöre ve Google puanına göre sıralı tek bir Excel'de teslim edildi.",
    solutionEn: "Businesses across Trabzon were scanned; those with a phone but no website were delivered in one Excel file, sorted by sector and Google rating.",
    stats: [
      { value: "6.746", valueEn: "6,746", label: "telefonlu işletme", labelEn: "businesses with phone" },
      { value: "Excel", label: "sektöre ve puana göre sıralı", labelEn: "sorted by sector and rating" },
    ],
    link: { route: "leads", label: "Firma Listesi", labelEn: "Business Leads" },
    relatedTo: ["leads"],
    home: true,
  },
  {
    slug: "indirim-kanali-botu",
    title: "Çoklu pazar yeri indirim kanalı botu",
    titleEn: "Multi-marketplace deals channel bot",
    sector: "Otomasyon · Telegram botu",
    sectorEn: "Automation · Telegram bot",
    problem: "Bir Telegram indirim kanalı için birden fazla pazar yerindeki indirimlerin otomatik paylaşılması isteniyordu.",
    problemEn: "A Telegram deals channel needed discounts from several marketplaces posted automatically.",
    solution: "Bot, Hepsiburada, N11, Trendyol ve Amazon kategorilerini tarıyor; indirime giren ürünleri görsel ve fiyatla kanala paylaşıyor. Ayarlar Telegram komutlarıyla yönetiliyor.",
    solutionEn: "The bot scans categories on Hepsiburada, N11, Trendyol and Amazon and posts discounted products to the channel with image and price. Settings are managed with Telegram commands.",
    stats: [
      { value: "4", label: "pazar yeri", labelEn: "marketplaces" },
      { value: "Telegram", label: "paylaşım ve ayarlar", labelEn: "posting and settings" },
    ],
    home: true,
  },
  {
    slug: "trendyol-takip-botu",
    title: "Trendyol fiyat ve satıcı takip botu",
    titleEn: "Trendyol price and seller tracking bot",
    sector: "Otomasyon · Telegram botu",
    sectorEn: "Automation · Telegram bot",
    problem: "Takipteki ürünlerde fiyat ve buybox satıcısı değişikliklerinin anında bildirilmesi isteniyordu.",
    problemEn: "Price and buybox seller changes on tracked products needed to be reported right away.",
    solution: "Takipteki ürünlerde fiyat ya da buybox satıcısı değişince Telegram'dan bildirim geliyor.",
    solutionEn: "Whenever the price or the buybox seller changes on a tracked product, a Telegram notification arrives.",
    stats: [
      { value: "Fiyat", valueEn: "Price", label: "değişim bildirimi", labelEn: "change alerts" },
      { value: "Buybox", label: "satıcı takibi", labelEn: "seller tracking" },
    ],
    link: { route: "products", hash: "tytakip", label: "TyTakipBot", labelEn: "TyTakipBot" },
  },
]
