import type { ReactNode } from "react"
import { Layout } from "@/site/Layout"
import { Arrow, Button, Container, Label, cx } from "@/site/ui"
import { FIRMA_LISTESI } from "@/site/firma-listesi"
import { KOK, type DizinSayfa, type IlSayfa, type KombiSayfa, type SayfaVerisi, type Satir, type SektorSayfa } from "./model"

/* İl / sektör SEO sayfaları. Bu bileşenler hem build sırasında HTML'e
   çevrilir (Google içeriği JavaScript'siz görür) hem de tarayıcıda aynı
   veriyle yeniden çizilir. Yalnızca Türkçe. */

export const SITE = "https://kheshig.studio"
const FIYAT = FIRMA_LISTESI.tiers[0]
const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]

export const sayi = (n: number) => n.toLocaleString("tr-TR")
const yuzde = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)
const kucuk = (s: string) => s.toLocaleLowerCase("tr-TR")
export function ayYil(ym: string) {
  const [y, m] = ym.split("-").map(Number)
  return y && m ? `${AYLAR[m - 1]} ${y}` : ""
}

/** Aynı veriden her zaman aynı sayıyı veren küçük karıştırıcı (örnek satırlar ve cümle seçimi için). */
function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

function siparisHref(il?: string, sektor?: string, paket = "tek") {
  const q = new URLSearchParams()
  if (il) q.set("il", il)
  if (sektor) q.set("sektor", sektor)
  q.set("paket", paket)
  return `/firma-listesi/?${q.toString()}`
}

/* ── Sayfa başlığı, açıklama ve yapılandırılmış veri ─────── */

type Kirinti = { ad: string; href: string }

function kirintilar(d: SayfaVerisi): Kirinti[] {
  const base = [
    { ad: "Ana sayfa", href: "/" },
    { ad: "Firma listeleri", href: KOK },
  ]
  if (d.kind === "dizin") return base.slice(0, 1).concat({ ad: "Firma listeleri", href: KOK })
  if (d.kind === "il") return [...base, { ad: d.il, href: `${KOK}${d.slug}/` }]
  if (d.kind === "sektor") return [...base, { ad: d.sektor, href: `${KOK}sektor/${d.slug}/` }]
  return [...base, { ad: d.k.il, href: d.ilHref }, { ad: d.k.sektor, href: `${KOK}${d.k.il_slug}/${d.k.sektor_slug}/` }]
}

function sss(d: KombiSayfa): Array<[string, string]> {
  const { k } = d
  const sek = kucuk(k.sektor)
  return [
    [
      `${k.il} ${k.sektor} listesinde hangi bilgiler var?`,
      "Her satırda firma adı, sektör, il, ilçe, açık adres, telefon, web sitesi, Google puanı, yorum sayısı ve Google Maps linki bulunur. Telefonu olmayan kayıtlar listeye girmez.",
    ],
    [
      "Liste ne kadar güncel?",
      `Bu sayfadaki sayılar ${ayYil(k.guncelleme) || "son"} taramasına dayanıyor. Veriler Google Haritalar'da herkese açık işletme bilgilerinden derlenir; tarama ilçe ilçe yapılır, tekrar eden kayıtlar ad ve adrese göre temizlenir.`,
    ],
    [
      `Sadece web sitesi olmayan ${sek} firmalarını alabilir miyim?`,
      `Evet. ${k.il} ilinde ${sayi(k.sitesiz)} ${sek} firmasının web sitesi yok ya da yalnızca sosyal medya hesabı var. Sipariş formunda "Sadece web sitesi olmayan firmalar" kutucuğunu işaretlemeniz yeterli.`,
    ],
    [
      "Ne kadar sürede teslim ediliyor?",
      `Ödemeden sonra en geç 1 gün içinde Excel dosyası olarak e-postanıza gelir. Tek il ve tek sektör ${FIYAT.price}. Satın almadan önce 20 satırlık örneği ücretsiz isteyebilirsiniz.`,
    ],
  ]
}

export function sayfaBasi(path: string, d: SayfaVerisi): { title: string; description: string; jsonLd: object[] } {
  const crumbs = kirintilar(d)
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.ad, item: SITE + c.href })),
  }
  const marka = " | Kheshig Studio"
  if (d.kind === "kombi") {
    const { k } = d
    const ilceler = k.ilceler.slice(0, 2).map((x) => x.ad).join(", ")
    return {
      title: `${k.il} ${k.sektor} Listesi: ${sayi(k.toplam)} Firma, Telefonlu Excel${marka}`,
      description: `${k.il} ilinde telefonu kayıtlı ${sayi(k.toplam)} ${kucuk(k.sektor)} firması; ${sayi(k.sitesiz)} tanesinin web sitesi yok.${ilceler ? ` En yoğun ilçeler: ${ilceler}.` : ""} Excel, 1 günde teslim, ${FIYAT.price}.`,
      jsonLd: [
        breadcrumb,
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: sss(d).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        },
      ],
    }
  }
  if (d.kind === "il") {
    return {
      title: `${d.il} Firma Listesi: ${sayi(d.toplam)} Telefonlu Firma, ${d.sektorler.length} Sektör${marka}`,
      description: `${d.il} ilinde Google Haritalar'dan derlenmiş ${sayi(d.toplam)} telefonlu firma. Sektör sektör sayılar, web sitesi olmayanlar işaretli. Excel, 1 günde teslim.`,
      jsonLd: [breadcrumb],
    }
  }
  if (d.kind === "sektor") {
    return {
      title: `${d.sektor} Listesi: Türkiye'de ${sayi(d.toplam)} Firma, Telefonlu Excel${marka}`,
      description: `Türkiye genelinde telefonu kayıtlı ${sayi(d.toplam)} ${kucuk(d.sektor)} firması, il il dağılım. ${sayi(d.sitesiz)} tanesinin web sitesi yok. Excel, 1 günde teslim.`,
      jsonLd: [breadcrumb],
    }
  }
  void path
  return {
    title: `Firma Listeleri: İl ve Sektöre Göre Telefonlu Firma Listesi${marka}`,
    description: `81 il ve ${d.sektorler.length} sektörde Google Haritalar'dan derlenmiş ${sayi(d.toplam)} telefonlu firma. İl ya da sektör seçin, sayıları görün, Excel olarak sipariş edin.`,
    jsonLd: [breadcrumb],
  }
}

/* ── Ortak parçalar ──────────────────────────────────────── */

function Kirintilar({ d }: { d: SayfaVerisi }) {
  const c = kirintilar(d)
  return (
    <nav aria-label="Sayfa yolu" className="font-mono text-[12px] tracking-[0.06em] text-ink-soft">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {c.map((x, i) => (
          <li key={x.href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {i === c.length - 1 ? <span aria-current="page">{x.ad}</span> : <a href={x.href} className="hover:text-ink hover:underline">{x.ad}</a>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

function Baslik({ d, label, title, intro }: { d: SayfaVerisi; label: string; title: string; intro: ReactNode }) {
  return (
    <header className="border-b border-line">
      <Container className="pb-12 pt-10 sm:pb-16 sm:pt-14">
        <Kirintilar d={d} />
        <Label className="mt-8 block text-brand">{label}</Label>
        <h1 className="mt-4 max-w-4xl text-[2.2rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">{title}</h1>
        <div className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">{intro}</div>
      </Container>
    </header>
  )
}

function Bolum({ label, title, children, className }: { label: string; title: string; children: ReactNode; className?: string }) {
  return (
    <Container className={cx("pt-14 sm:pt-20", className)}>
      <Label className="text-brand">{label}</Label>
      <h2 className="mt-3 text-2xl font-bold tracking-[-0.02em] sm:text-4xl">{title}</h2>
      <div className="mt-7">{children}</div>
    </Container>
  )
}

function SayiTablosu({ satirlar, ilk, bos }: { satirlar: Satir[]; ilk: string; bos?: string }) {
  if (!satirlar.length) return <p className="text-ink-soft">{bos}</p>
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-card">
      <table className="w-full min-w-[420px] border-collapse text-left text-[15px]">
        <thead>
          <tr className="border-b border-line bg-paper-deep">
            {[ilk, "Telefonlu firma", "Web sitesi yok"].map((h, i) => (
              <th key={h} scope="col" className={cx("px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft", i > 0 && "text-right")}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {satirlar.map((s) => (
            <tr key={s.slug} className="border-b border-line last:border-0">
              <td className="px-4 py-2.5">
                {s.href ? (
                  <a href={s.href} className="font-medium underline decoration-line underline-offset-4 hover:decoration-ink">
                    {s.ad}
                  </a>
                ) : (
                  s.ad
                )}
              </td>
              <td className="px-4 py-2.5 text-right tabular-nums">{sayi(s.toplam)}</td>
              <td className="px-4 py-2.5 text-right tabular-nums text-ink-soft">
                {sayi(s.sitesiz)} <span className="text-[13px]">(%{yuzde(s.sitesiz, s.toplam)})</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function LinkBulutu({ satirlar }: { satirlar: Satir[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {satirlar.map((s) => (
        <li key={s.slug}>
          {s.href ? (
            <a href={s.href} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-card px-4 text-[15px] transition-colors hover:border-ink">
              {s.ad} <span className="text-ink-soft tabular-nums">{sayi(s.toplam)}</span>
            </a>
          ) : (
            <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-dashed border-line px-4 text-[15px] text-ink-soft">
              {s.ad} <span className="tabular-nums">{sayi(s.toplam)}</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}

function SiparisKutusu({ il, sektor, baslik, metin }: { il?: string; sektor?: string; baslik: string; metin: string }) {
  return (
    <section className="flex flex-col justify-between gap-6 rounded-2xl bg-night p-7 text-on-night sm:flex-row sm:items-center sm:p-10">
      <div>
        <Label className="text-night-soft">Firma Listesi</Label>
        <h2 className="mt-3 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">{baslik}</h2>
        <p className="mt-2 max-w-xl leading-relaxed text-night-soft">{metin}</p>
      </div>
      <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
        <Button href={siparisHref(il, sektor)} variant="light">
          Bu listeyi sipariş et <Arrow />
        </Button>
        <a href={siparisHref(il, sektor, "ornek")} className="text-[15px] text-night-soft underline underline-offset-4 hover:text-on-night">
          Önce 20 satırlık ücretsiz örnek
        </a>
      </div>
    </section>
  )
}

/* ── İl + sektör sayfası ─────────────────────────────────── */

const ON_EKLER = ["Yıldız", "Anadolu", "Güneş", "Kale", "Ege", "Doğa", "Akın", "Merkez", "Özgür", "Birlik", "Deniz", "Kardelen"]

function ornekSatirlar(d: KombiSayfa) {
  const { k } = d
  const h = hash(k.il_slug + k.sektor_slug)
  const oranSitesiz = k.toplam ? k.sitesiz / k.toplam : 0.5
  return Array.from({ length: 5 }, (_, i) => {
    const r = hash(`${h}-${i}`)
    const ilce = k.ilceler.length ? k.ilceler[i % k.ilceler.length].ad : k.il
    return {
      firma: `${ON_EKLER[(h + i * 5) % ON_EKLER.length]} ${k.sektor}`,
      ilce,
      telefon: `05${(r % 6) + 30} *** ** ${String(r % 100).padStart(2, "0")}`,
      site: (r % 1000) / 1000 < oranSitesiz ? "Yok" : "Var",
      puan: (3.8 + ((r >> 8) % 13) / 10).toFixed(1).replace(".", ","),
      yorum: 5 + ((r >> 4) % 140),
    }
  })
}

function giris(d: KombiSayfa) {
  const { k } = d
  const sek = kucuk(k.sektor)
  const p = yuzde(k.sitesiz, k.toplam)
  const h = hash(k.il_slug + k.sektor_slug)
  const acilis = [
    `${k.il} genelinde Google Haritalar'da ${sek} kategorisinde telefonu kayıtlı ${sayi(k.toplam)} firma var.`,
    `Google Haritalar'da ${k.il} için ${sek} kategorisinde telefonu görünen ${sayi(k.toplam)} firma bulunuyor.`,
    `${k.il} ilinde ${sek} kategorisinde telefonla ulaşılabilen ${sayi(k.toplam)} firma listeledik.`,
  ][h % 3]
  const site =
    p >= 70
      ? `Çoğunun web sitesi yok: ${sayi(k.sitesiz)} firma (%${p}) yalnızca telefon ya da sosyal medya hesabıyla görünüyor.`
      : p <= 30
        ? `Web sitesi olmayan firma sayısı ${sayi(k.sitesiz)} (%${p}); firmaların çoğu kendi sitesini kullanıyor.`
        : `Bunların ${sayi(k.sitesiz)} tanesinin (%${p}) web sitesi yok.`
  const ilceler = k.ilceler.slice(0, 3)
  const ilce = ilceler.length
    ? `En yoğun ilçeler: ${ilceler.map((x) => `${x.ad} (${sayi(x.adet)})`).join(", ").replace(/, ([^,]*)$/, " ve $1")}.`
    : ""
  const pay = yuzde(k.toplam, d.turkiye)
  const sira = `Türkiye genelindeki ${sayi(d.turkiye)} ${sek} kaydının ${pay ? `yüzde ${pay} kadarı` : "yüzde 1'den azı"} bu ilde; ${k.il}, bu sektörde listemizdeki ${d.ilSayisi} il arasında ${d.sira}. sırada.`
  return [acilis, site, ilce, sira].filter(Boolean).join(" ")
}

function KombiSayfaBileseni({ d }: { d: KombiSayfa }) {
  const { k } = d
  const satirlar = ornekSatirlar(d)
  return (
    <>
      <Baslik d={d} label={`${k.il} · ${k.sektor}`} title={`${k.il} ${k.sektor} Listesi: ${sayi(k.toplam)} firma, telefonlu Excel`} intro={<p>{giris(d)}</p>} />

      <Bolum label="İlçeler" title={`${k.il} ${kucuk(k.sektor)} firmalarının ilçelere dağılımı`}>
        {k.ilceler.length ? (
          <div className="overflow-x-auto rounded-2xl border border-line bg-card">
            <table className="w-full min-w-[360px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-line bg-paper-deep">
                  <th scope="col" className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft">İlçe</th>
                  <th scope="col" className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft">Firma</th>
                  <th scope="col" className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft">Pay</th>
                </tr>
              </thead>
              <tbody>
                {k.ilceler.map((x) => (
                  <tr key={x.ad} className="border-b border-line last:border-0">
                    <td className="px-4 py-2.5">{x.ad}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums">{sayi(x.adet)}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-ink-soft">%{yuzde(x.adet, k.toplam)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-ink-soft">İlçe bilgisi yok.</p>
        )}
        <p className="mt-3 text-sm text-ink-soft">En çok firma olan {k.ilceler.length} ilçe gösteriliyor. Tam listede tüm ilçeler var.</p>
      </Bolum>

      <Bolum label="Örnek" title="Dosya böyle görünüyor">
        <div className="overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-line bg-paper-deep">
                {["Firma", "İlçe", "Telefon", "Web sitesi", "Puan", "Yorum"].map((h) => (
                  <th key={h} scope="col" className="whitespace-nowrap px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {satirlar.map((r, i) => (
                <tr key={i} className="border-b border-line last:border-0">
                  <td className="whitespace-nowrap px-4 py-3 font-medium">{r.firma}</td>
                  <td className="whitespace-nowrap px-4 py-3">{r.ilce}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono">{r.telefon}</td>
                  <td className={cx("whitespace-nowrap px-4 py-3", r.site === "Yok" && "font-medium text-brand")}>{r.site}</td>
                  <td className="whitespace-nowrap px-4 py-3">{r.puan}</td>
                  <td className="whitespace-nowrap px-4 py-3">{r.yorum}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-ink-soft">Firma adları temsilî, telefonlar gizli. Gerçek dosyada tüm numaralar açık; adres ve Google Maps linki de var.</p>
      </Bolum>

      <Container className="pt-14 sm:pt-20">
        <SiparisKutusu
          il={k.il_slug}
          sektor={k.sektor_slug}
          baslik={`${k.il} ${k.sektor} listesi: ${FIYAT.price}`}
          metin={`${sayi(k.toplam)} telefonlu firma, tek Excel dosyası. Ödemeden sonra en geç 1 gün içinde e-postanızda.`}
        />
      </Container>

      <Bolum label="Sık sorulan sorular" title="Merak edilenler">
        <dl className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-card">
          {sss(d).map(([q, a]) => (
            <div key={q} className="px-6 py-5">
              <dt className="font-semibold">{q}</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">{a}</dd>
            </div>
          ))}
        </dl>
      </Bolum>

      {d.ayniIl.length > 0 && (
        <Bolum label={k.il} title={`${k.il} ilindeki diğer sektörler`}>
          <LinkBulutu satirlar={d.ayniIl} />
          <p className="mt-4">
            <a href={d.ilHref} className="inline-flex items-center gap-2 text-[15px] font-medium underline-offset-4 hover:underline">
              {k.il} firma listesi: tüm sektörler <Arrow />
            </a>
          </p>
        </Bolum>
      )}

      {d.ayniSektor.length > 0 && (
        <Bolum label={k.sektor} title={`${k.sektor} listesi: diğer iller`} className="pb-20 sm:pb-28">
          <LinkBulutu satirlar={d.ayniSektor} />
          {d.sektorHref && (
            <p className="mt-4">
              <a href={d.sektorHref} className="inline-flex items-center gap-2 text-[15px] font-medium underline-offset-4 hover:underline">
                {k.sektor}: Türkiye geneli il il <Arrow />
              </a>
            </p>
          )}
        </Bolum>
      )}
    </>
  )
}

/* ── İl sayfası ──────────────────────────────────────────── */

function IlSayfaBileseni({ d }: { d: IlSayfa }) {
  const ilk = d.sektorler.slice(0, 3).map((s) => `${kucuk(s.ad)} (${sayi(s.toplam)})`).join(", ")
  return (
    <>
      <Baslik
        d={d}
        label={`${d.il} · Firma listesi`}
        title={`${d.il} Firma Listesi: ${sayi(d.toplam)} telefonlu firma, ${d.sektorler.length} sektör`}
        intro={
          <p>
            {d.il} ilinde Google Haritalar'da telefonu kayıtlı {sayi(d.toplam)} firmayı sektörlere göre saydık. Bunların {sayi(d.sitesiz)} tanesinin
            (%{yuzde(d.sitesiz, d.toplam)}) web sitesi yok. En kalabalık sektörler: {ilk}. Aşağıdaki tabloda 20 ve üstü firması olan sektörler var.
          </p>
        }
      />
      <Bolum label="Sektörler" title={`${d.il} ilinde sektörlere göre firma sayıları`}>
        <SayiTablosu satirlar={d.sektorler} ilk="Sektör" />
        <p className="mt-3 text-sm text-ink-soft">Sayılar {ayYil(d.guncelleme)} taramasına dayanıyor.</p>
      </Bolum>
      <Container className="pb-20 pt-14 sm:pb-28 sm:pt-20">
        <SiparisKutusu
          il={d.slug}
          baslik={`${d.il} için istediğiniz sektör: ${FIYAT.price}`}
          metin="Sektörü sipariş formunda seçin; telefonlu firma listesi Excel olarak 1 gün içinde e-postanıza gelir."
        />
      </Container>
    </>
  )
}

/* ── Sektör sayfası ──────────────────────────────────────── */

function SektorSayfaBileseni({ d }: { d: SektorSayfa }) {
  const sek = kucuk(d.sektor)
  const ilk = d.iller.slice(0, 3).map((s) => `${s.ad} (${sayi(s.toplam)})`).join(", ")
  return (
    <>
      <Baslik
        d={d}
        label={`${d.sektor} · Türkiye`}
        title={`${d.sektor} Listesi: Türkiye genelinde ${sayi(d.toplam)} firma`}
        intro={
          <p>
            Google Haritalar'da {sek} kategorisinde telefonu kayıtlı {sayi(d.toplam)} firma var; {sayi(d.sitesiz)} tanesinin (%{yuzde(d.sitesiz, d.toplam)}) web
            sitesi yok. En çok firma olan iller: {ilk}. Tabloda 20 ve üstü firması olan {d.iller.length} il listeleniyor.
          </p>
        }
      />
      <Bolum label="İller" title={`${d.sektor} firmalarının illere dağılımı`}>
        <SayiTablosu satirlar={d.iller} ilk="İl" />
        <p className="mt-3 text-sm text-ink-soft">Sayılar {ayYil(d.guncelleme)} taramasına dayanıyor.</p>
      </Bolum>
      <Container className="pb-20 pt-14 sm:pb-28 sm:pt-20">
        <SiparisKutusu
          sektor={d.slug}
          baslik={`İstediğiniz ilde ${sek} listesi: ${FIYAT.price}`}
          metin="İli sipariş formunda seçin; telefonlu firma listesi Excel olarak 1 gün içinde e-postanıza gelir."
        />
      </Container>
    </>
  )
}

/* ── Dizin: /liste/ ──────────────────────────────────────── */

function DizinSayfaBileseni({ d }: { d: DizinSayfa }) {
  return (
    <>
      <Baslik
        d={d}
        label="Firma listeleri"
        title="İl ve sektöre göre telefonlu firma listeleri"
        intro={
          <p>
            Google Haritalar'dan derlenmiş {sayi(d.toplam)} telefonlu firma, 81 il ve {d.sektorler.length} sektör. Bir il ya da sektör seçin; firma
            sayılarını, ilçe dağılımını ve web sitesi olmayanların oranını görün.
          </p>
        }
      />
      <Bolum label="İller" title="İle göre">
        <LinkBulutu satirlar={d.iller} />
      </Bolum>
      <Bolum label="Sektörler" title="Sektöre göre">
        <LinkBulutu satirlar={d.sektorler} />
      </Bolum>
      <Container className="pb-20 pt-14 sm:pb-28 sm:pt-20">
        <SiparisKutusu baslik={`Tek il + tek sektör: ${FIYAT.price}`} metin="İl ve sektörü sipariş formunda seçin; Excel dosyası 1 gün içinde e-postanıza gelir." />
      </Container>
    </>
  )
}

export function SeoPage({ data }: { data: SayfaVerisi }) {
  return (
    <Layout cta={false}>
      {data.kind === "kombi" && <KombiSayfaBileseni d={data} />}
      {data.kind === "il" && <IlSayfaBileseni d={data} />}
      {data.kind === "sektor" && <SektorSayfaBileseni d={data} />}
      {data.kind === "dizin" && <DizinSayfaBileseni d={data} />}
    </Layout>
  )
}
