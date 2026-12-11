/* Firma Listesi sayfasının sık sorulan soruları.
   Sayfada gösterilir (src/pages/business-list.tsx) ve aynı metinden Google için
   FAQPage yapılandırılmış verisi üretilir (vite.config.ts → sssJsonLd).
   Bu dosya başka bir şey import etmemeli: vite.config.ts de okuyor. */

export type Soru = { s: string; c: string }

export const SSS_TR: Soru[] = [
  {
    s: "Satın almadan önce veriyi görebilir miyim?",
    c: "Evet. İstediğiniz il ve sektör için 20 satırlık ücretsiz örnek isteyin; örnek en geç 24 saat içinde e-postanıza gelir. Gerçek dosyayla aynı sütunlar ve aynı biçimdedir.",
  },
  {
    s: "Liste ne zaman ve nasıl teslim edilir?",
    c: "Ödemeden sonra en geç 1 gün içinde Excel dosyası olarak e-postanıza gönderilir.",
  },
  {
    s: "Veriler ne kadar güncel?",
    c: "Kayıtlar Google Haritalar'daki işletme profillerinden taranır. Her il ve sektör sayfasında son güncelleme ayı yazar. Taramadan sonra kapanmış ya da numarasını değiştirmiş işletmeler olabilir.",
  },
  {
    s: "Telefon numaraları kime ait?",
    c: "İşletmelerin Google Haritalar'da kamuya açık olarak yayımladığı numaralardır. Telefonu olmayan kayıtlar listeye girmez.",
  },
  {
    s: "Listede e-posta adresi var mı?",
    c: "Hayır. Türkiye listelerinde firma adı, sektör, il, ilçe, adres, telefon, web sitesi, Google puanı, yorum sayısı ve Google Maps linki bulunur.",
  },
  {
    s: "İstediğim sektör öneri listesinde yoksa?",
    c: "Formda sektörü kendiniz yazın. Google Haritalar'da o adla aranabilen her işletme türü için liste hazırlanabilir; önce ücretsiz örnek isteyip sonucu görebilirsiniz.",
  },
  {
    s: "Ödemeyi nasıl yapıyorum?",
    c: "Sipariş formunu doldurduktan sonra Shopier'in güvenli ödeme sayfasına yönlendirilirsiniz. Kart bilgileriniz bize gelmez.",
  },
  {
    s: "Listeyi pazarlamada kullanırken nelere dikkat etmeliyim?",
    c: "Arama ve ticari iletilerin 6563 sayılı Kanun ve KVKK'ya uygun olmasından alıcı sorumludur. Rehber bölümündeki \"Firma listesiyle arama ve mesaj\" yazısında temel kuralları özetledik.",
  },
]

export const SSS_EN: Soru[] = [
  {
    s: "Can I see the data before buying?",
    c: "Yes. Ask for a free 20-row sample for the province and sector you need; it reaches your inbox within 24 hours, with the same columns and format as the full file.",
  },
  {
    s: "When and how is the list delivered?",
    c: "As an Excel file by email, within 1 day of payment.",
  },
  {
    s: "How up to date is the data?",
    c: "Records are scanned from Google Maps business profiles. Some businesses may have closed or changed their number since the scan.",
  },
  {
    s: "Whose phone numbers are these?",
    c: "Numbers that businesses publish on their public Google Maps profiles. Records without a phone number are left out.",
  },
  {
    s: "Are email addresses included?",
    c: "Not in the Türkiye lists. For lists in other countries with optional email enrichment, see B2B lead lists.",
  },
  {
    s: "How do I pay?",
    c: "After the order form you are sent to Shopier's secure checkout (prices in Turkish lira). Your card details never reach us.",
  },
]

/** FAQPage yapılandırılmış verisi */
export function sssJsonLd(sorular: Soru[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sorular.map((q) => ({ "@type": "Question", name: q.s, acceptedAnswer: { "@type": "Answer", text: q.c } })),
  }
}
