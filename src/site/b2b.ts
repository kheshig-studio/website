/* /en/b2b-lead-lists/ sayfasının değiştirilebilir değerleri.
   Fiyatlar ve ödeme notu buradan düzenlenir; sayfa kodu bunlara dokunmaz. */

export const B2B = {
  /** Fiyat bloğunun ana satırı */
  priceFrom: "$49",
  priceUnit: "per country–industry list",
  /** E-posta zenginleştirme ek ücreti (1.000 kişi başına) */
  emailPer1000: "$19",
  /** Ücretsiz örnek satır sayısı */
  sampleRows: 20,
  /** Teslim süresi (iş günü) */
  deliveryDays: "2–3 business days",
  /**
   * Ödeme yöntemi seçilince değiştirilecek satır.
   * Sitede online ödeme yok (Shopier yalnızca TL); teklifle birlikte e-postayla bildirilir.
   */
  PAYMENT_NOTE: "No online checkout: after your request we email a quote with payment instructions.",
} as const

export const B2B_COLUMNS: Array<[string, string]> = [
  ["Company name", "As listed on Google Maps"],
  ["Category", "Google Maps category"],
  ["Country", ""],
  ["City / region", "Scanned district by district for wider coverage"],
  ["Address", "Full street address"],
  ["Phone", "As published by the business"],
  ["Website", "Empty when the business has none"],
  ["Rating", "Google rating"],
  ["Review count", ""],
  ["Google Maps link", "The business's map page"],
  ["Email (optional)", "Crawled from the company website; see below"],
]

export const B2B_USE_CASES: Array<[string, string]> = [
  ["Shipping & logistics brokers", "Freight forwarders, ship agents, chartering desks and port services in the ports you work with."],
  ["Export / import trading", "Wholesalers, distributors and manufacturers in a target market before a trade fair or a sales trip."],
  ["Local-service agencies", "Restaurants, clinics, salons or contractors in a city, with a flag for businesses that have no website."],
  ["SaaS outbound teams", "A clean, deduplicated account list for one vertical and region, ready to import into your CRM."],
]
