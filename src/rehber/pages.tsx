import { Layout } from "@/site/Layout"
import { Arrow, Button, Container, Label, PageHeader } from "@/site/ui"
import { YAZILAR, type Yazi } from "./yazilar"

/* /rehber/ dizini ve yazı sayfaları. Hem build sırasında HTML'e çevrilir hem
   tarayıcıda aynı veriyle yeniden çizilir. */

export const SITE = "https://kheshig.studio"
export const REHBER = "/rehber/"
export type RehberVerisi = { slug: string }
export type RehberSayfa = { path: string; data: RehberVerisi }

const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]
function tarih(t: string) {
  const [y, m, d] = t.split("-").map(Number)
  return `${d} ${AYLAR[m - 1]} ${y}`
}
const yaziPath = (y: Yazi) => `${REHBER}${y.slug}/`

export function buildRehber(): RehberSayfa[] {
  return [{ path: REHBER, data: { slug: "" } }, ...YAZILAR.map((y) => ({ path: yaziPath(y), data: { slug: y.slug } }))]
}

export function rehberBasi(d: RehberVerisi) {
  const y = YAZILAR.find((x) => x.slug === d.slug)
  if (!y) {
    return {
      title: "Rehber: firma listesi, müşteri bulma ve ticari ileti kuralları — Kheshig Studio",
      description:
        "Google Haritalar'dan firma listesi çıkarma, web sitesi olmayan işletmeleri bulma ve firma listesiyle arama yaparken KVKK ve 6563'e göre dikkat edilecekler.",
      jsonLd: [] as object[],
    }
  }
  const url = SITE + yaziPath(y)
  return {
    title: `${y.baslik} — Kheshig Studio`,
    description: y.aciklama,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: y.baslik,
        description: y.aciklama,
        datePublished: y.tarih,
        dateModified: y.tarih,
        inLanguage: "tr",
        mainEntityOfPage: url,
        author: { "@type": "Organization", name: "Kheshig Studio", url: SITE + "/" },
        publisher: { "@type": "Organization", name: "Kheshig Studio", url: SITE + "/" },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana sayfa", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Rehber", item: SITE + REHBER },
          { "@type": "ListItem", position: 3, name: y.baslik, item: url },
        ],
      },
    ],
  }
}

function Dizin() {
  return (
    <Layout>
      <PageHeader
        label="Rehber"
        title="Müşteri bulmak için kısa rehberler."
        intro="Google Haritalar'dan firma listesi çıkarma, web sitesi olmayan işletmeleri bulma ve listeyle arama yaparken uyulması gereken kurallar."
      />
      <Container className="pb-20 pt-12 sm:pb-28">
        <ul className="grid gap-5 md:grid-cols-3">
          {YAZILAR.map((y) => (
            <li key={y.slug}>
              <a
                href={yaziPath(y)}
                className="flex h-full flex-col rounded-2xl border border-line bg-card p-7 transition-colors hover:border-ink"
              >
                <Label className="text-ink-soft">{tarih(y.tarih)}</Label>
                <h2 className="mt-4 text-xl font-bold leading-snug tracking-[-0.02em]">{y.baslik}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{y.ozet}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-medium">
                  Oku <Arrow />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Layout>
  )
}

function YaziSayfasi({ y }: { y: Yazi }) {
  const digerleri = YAZILAR.filter((x) => x.slug !== y.slug)
  return (
    <Layout cta={false}>
      <Container className="pt-10 sm:pt-14">
        <nav aria-label="Konum" className="flex flex-wrap gap-2 text-[14px] text-ink-soft">
          <a href="/" className="hover:text-ink">
            Ana sayfa
          </a>
          <span aria-hidden>/</span>
          <a href={REHBER} className="hover:text-ink">
            Rehber
          </a>
        </nav>
      </Container>
      <article className="pb-16">
        <Container className="pt-8">
          <div className="max-w-3xl">
            <Label className="text-brand">Rehber · {tarih(y.tarih)}</Label>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-6xl">{y.baslik}</h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft sm:text-xl">{y.ozet}</p>
          </div>
        </Container>
        <Container className="pt-10">
          <div className="rehber-govde max-w-3xl">{y.govde}</div>
        </Container>
      </article>

      <Container className="pb-16">
        <section className="max-w-3xl rounded-2xl bg-night p-7 text-on-night sm:p-10">
          <Label className="text-night-soft">Firma Listesi</Label>
          <h2 className="mt-4 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">İstediğiniz il ve sektör, Excel'de.</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-night-soft">
            İlçe ilçe taranmış, tekrarları temizlenmiş, telefonlu firma listesi. 20 satırlık örnek ücretsiz.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/firma-listesi/?paket=ornek#siparis" variant="light">
              Ücretsiz örnek iste <Arrow />
            </Button>
            <a
              href="/liste/"
              className="inline-flex min-h-12 items-center rounded-full border border-night-line px-6 text-[15px] font-medium transition-colors hover:border-on-night"
            >
              İl ve sektörlere bak
            </a>
          </div>
        </section>
      </Container>

      <Container className="border-t border-line pb-20 pt-14 sm:pb-28">
        <Label className="text-brand">Diğer yazılar</Label>
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {digerleri.map((x) => (
            <li key={x.slug}>
              <a href={yaziPath(x)} className="flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-colors hover:border-ink">
                <h3 className="text-lg font-bold leading-snug tracking-[-0.01em]">{x.baslik}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{x.ozet}</p>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Layout>
  )
}

export function RehberPage({ data }: { data: RehberVerisi }) {
  const y = YAZILAR.find((x) => x.slug === data.slug)
  return y ? <YaziSayfasi y={y} /> : <Dizin />
}
