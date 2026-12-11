import { useEffect, useRef, useState, type FormEvent } from "react"
import { mount } from "@/site/mount"
import { Layout } from "@/site/Layout"
import { Arrow, Button, Container, Label, PageHeader, cx } from "@/site/ui"
import { EMAIL, LINKS, PROOF } from "@/site/data"
import { SSS_EN, SSS_TR } from "@/site/sss"
import { CASES } from "@/site/cases"
import { CaseCard } from "@/site/cards"
import { sendForm } from "@/site/api"
import { FIRMA_LISTESI, ILLER, ORNEK_SATIRLAR, SEKTORLER, shopierReady, type Tier } from "@/site/firma-listesi"
import { href, isEn, t } from "@/site/i18n"

const TIERS: Tier[] = FIRMA_LISTESI.tiers
const SAMPLE = "ornek" as const
type Choice = Tier["id"] | typeof SAMPLE

const COLUMNS = t(
  [
    ["Firma", "İşletmenin Google Haritalar'daki adı"],
    ["Sektör", "Google'daki kategori"],
    ["İl", ""],
    ["İlçe", "İlçe ilçe tarandığı için her kayıtta dolu"],
    ["Adres", "Açık adres"],
    ["Telefon", "Telefonu olmayan kayıt listeye girmez"],
    ["Web sitesi", "Yoksa ayrı sütunda \"Yok\" olarak işaretli"],
    ["Google puanı", ""],
    ["Yorum sayısı", ""],
    ["Google Maps linki", "Firmanın harita sayfası"],
  ],
  [
    ["Business", "Name as listed on Google Maps"],
    ["Sector", "Google category"],
    ["Province", ""],
    ["District", "Always filled, the scan runs district by district"],
    ["Address", "Full address"],
    ["Phone", "Records without a phone are left out"],
    ["Website", "Marked \"None\" in its own column when missing"],
    ["Google rating", ""],
    ["Review count", ""],
    ["Google Maps link", "The business's map page"],
  ],
)

const FACTS = t(
  [
    ["81 il · 189 sektör", "İstediğiniz il ve sektör, Excel dosyası olarak."],
    ["~3 kat kayıt", "İlçe ilçe tarandığı için tek aramaya göre yaklaşık 3 kat fazla firma."],
    ["Tekrarsız", "Aynı ad ve adresteki kayıtlar temizlenmiş."],
    ["Sitesizler işaretli", "Web sitesi olmayan firmalar ayrı sütunda; isterseniz yalnızca onlar."],
  ],
  [
    ["81 provinces · 189 sectors", "Any Turkish province and sector, as an Excel file."],
    ["~3× the records", "Scanned district by district: about 3× more businesses than a single search."],
    ["No duplicates", "Records with the same name and address are removed."],
    ["No-website flag", "Businesses without a website are marked; you can ask for only those."],
  ],
)

function tierName(x: Tier) {
  return isEn ? x.nameEn : x.name
}
function tierPrice(x: Tier) {
  return isEn ? x.priceEn : x.price
}

/** ?sektor=ic-mimar → "İç mimar" (listede yoksa tireleri boşluğa çevir). */
function sectorFromSlug(slug: string) {
  return SEKTORLER.find((s) => s.slug === slug)?.ad ?? slug.replace(/-/g, " ")
}

function readParams() {
  if (typeof window === "undefined") return { il: "", sektor: "", paket: "" as Choice | "" }
  const q = new URLSearchParams(window.location.search)
  const il = ILLER.find((x) => x.slug === q.get("il"))?.ad ?? ""
  const sektor = q.get("sektor") ? sectorFromSlug(q.get("sektor")!) : ""
  const p = q.get("paket") ?? ""
  const paket = (TIERS.some((x) => x.id === p) || p === SAMPLE ? p : "") as Choice | ""
  return { il, sektor, paket }
}

/** Sayfa bir kez çizilir; adres parametreleri açılışta okunur. */
const INITIAL = readParams()

/* ── Fiyat kartları ─────────────────────────────────────── */

function Pricing({ onPick }: { onPick: (c: Choice) => void }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {TIERS.map((x, i) => (
        <article
          key={x.id}
          className={cx(
            "flex flex-col rounded-2xl border p-7 sm:p-8",
            i === 0 ? "border-ink bg-card" : "border-line bg-card",
          )}
        >
          <Label className="text-ink-soft">
            {x.nationwide ? t("81 il", "81 provinces") : t("Tek il", "One province")} ·{" "}
            {x.sectors === 1 ? t("1 sektör", "1 sector") : t(`${x.sectors} sektöre kadar`, `up to ${x.sectors} sectors`)}
          </Label>
          <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em]">{tierName(x)}</h3>
          <p className="mt-6 font-display text-4xl font-bold tracking-[-0.03em]">{tierPrice(x)}</p>
          <p className="mt-2 text-[15px] text-ink-soft">
            {t("Tek seferlik · Excel · 1 günde teslim", "One-time · Excel · delivered within 1 day")}
          </p>
          <a
            href="#siparis"
            onClick={() => onPick(x.id)}
            className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-paper transition-colors hover:bg-brand"
          >
            {t("Satın al", "Buy")} <Arrow />
            <span className="sr-only"> — {tierName(x)}</span>
          </a>
        </article>
      ))}
    </div>
  )
}

/* ── Sipariş / örnek formu ─────────────────────────────── */

const field =
  "w-full rounded-xl border border-night-line bg-night px-4 text-[16px] text-on-night placeholder:text-night-soft/70 transition-colors focus:border-on-night focus:outline-none disabled:opacity-50"

type Sent = { choice: Choice; tier?: Tier }

function OrderForm({ choice, setChoice, initial }: { choice: Choice; setChoice: (c: Choice) => void; initial: ReturnType<typeof readParams> }) {
  const [il, setIl] = useState(initial.il)
  const [sectors, setSectors] = useState<string[]>([initial.sektor, "", ""])
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState<Sent | null>(null)
  const openedAt = useRef(Date.now())

  const tier = TIERS.find((x) => x.id === choice)
  const isSample = choice === SAMPLE
  const nationwide = !!tier?.nationwide
  const sectorCount = tier?.sectors ?? 1

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const chosen = sectors.slice(0, sectorCount).map((s) => s.trim()).filter(Boolean)
    if (!chosen.length) {
      setError(t("En az bir sektör yazın.", "Enter at least one sector."))
      return
    }
    if (!nationwide && !il) {
      setError(t("Bir il seçin.", "Choose a province."))
      return
    }
    setSending(true)
    setError(null)
    const err = await sendForm({
      email: String(f.get("email") ?? ""),
      topic: isSample ? "Firma Listesi örnek talebi" : "Firma Listesi siparişi",
      lines: [
        ["Talep", isSample ? "Ücretsiz 20 satırlık örnek" : `${tier!.name} (${tier!.price})`],
        ["İl", nationwide ? "Tüm Türkiye" : il],
        ["Sektör", chosen.join(", ")],
        ["Sadece web sitesi olmayanlar", f.get("sitesiz") ? "Evet" : "Hayır"],
        ["Not", String(f.get("not") ?? "")],
        ["Dil", isEn ? "İngilizce site" : "Türkçe site"],
      ],
      honeypot: String(f.get("website") ?? ""),
      openedAt: openedAt.current,
    })
    setSending(false)
    if (err) setError(err)
    else {
      setSent({ choice, tier })
      // Form kısalınca sayfa aşağıda kalmasın
      setTimeout(() => document.getElementById("siparis")?.scrollIntoView({ block: "start" }), 0)
    }
  }

  if (sent) {
    const ready = sent.tier && shopierReady(sent.tier)
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-4">
        <Label className="text-night-soft">{t("Talebiniz alındı", "Request received")}</Label>
        {sent.choice === SAMPLE ? (
          <>
            <p className="font-display text-3xl font-bold tracking-[-0.02em]">{t("Örneğiniz hazırlanıyor.", "Your sample is on its way.")}</p>
            <p className="max-w-md leading-relaxed text-night-soft">
              {t(
                "20 satırlık örnek en geç 24 saat içinde e-postanıza gelecek.",
                "The 20-row sample will reach your inbox within 24 hours.",
              )}
            </p>
          </>
        ) : (
          <>
            <p className="font-display text-3xl font-bold tracking-[-0.02em]">{t("Siparişiniz kaydedildi.", "Your order is saved.")}</p>
            <p className="max-w-md leading-relaxed text-night-soft">
              {ready
                ? t(
                    "Ödemeyi Shopier'in güvenli sayfasında tamamlayın. Ödemeden sonra liste en geç 1 gün içinde e-postanıza gelir.",
                    "Complete the payment on Shopier's secure page. After payment the list reaches your inbox within 1 day.",
                  )
                : t(
                    "Ödeme bağlantısını e-postanıza göndereceğim. Ödemeden sonra liste en geç 1 gün içinde gelir.",
                    "I'll email you the payment link. After payment the list arrives within 1 day.",
                  )}
            </p>
            {ready && (
              <Button href={sent.tier!.shopier} variant="light" external>
                {t("Ödemeye geç", "Go to payment")} · {tierPrice(sent.tier!)} <Arrow />
              </Button>
            )}
          </>
        )}
        <button
          type="button"
          onClick={() => {
            openedAt.current = Date.now()
            setSent(null)
          }}
          className="mt-2 text-[15px] text-night-soft underline underline-offset-4 hover:text-on-night"
        >
          {t("Yeni talep oluştur", "Make another request")}
        </button>
      </div>
    )
  }

  const options: Array<[Choice, string]> = [
    ...TIERS.map((x) => [x.id, `${tierName(x)} · ${tierPrice(x)}`] as [Choice, string]),
    [SAMPLE, t("Ücretsiz 20 satırlık örnek", "Free 20-row sample")],
  ]

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          {t("Web siteniz", "Your website")}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset>
        <legend className="mb-3">
          <Label className="text-night-soft">{t("Ne istiyorsunuz?", "What would you like?")}</Label>
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {options.map(([id, text]) => (
            <label key={id} className="cursor-pointer">
              <input
                type="radio"
                name="paket"
                value={id}
                checked={choice === id}
                onChange={() => setChoice(id)}
                className="peer sr-only"
              />
              <span className="flex min-h-12 items-center rounded-xl border border-night-line px-4 text-[15px] text-night-soft transition-colors peer-checked:border-on-night peer-checked:bg-on-night peer-checked:text-night peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-on-night hover:text-on-night">
                {text}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2">
        <Label className="text-night-soft">{t("İl *", "Province *")}</Label>
        <select
          name="il"
          value={nationwide ? "" : il}
          onChange={(e) => setIl(e.target.value)}
          disabled={nationwide}
          className={cx(field, "min-h-12")}
        >
          <option value="">{nationwide ? t("Tüm Türkiye", "All of Türkiye") : t("İl seçin", "Choose a province")}</option>
          {ILLER.map((x) => (
            <option key={x.slug} value={x.ad}>
              {x.ad}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-col gap-2">
        <Label className="text-night-soft">
          {sectorCount > 1 ? t(`Sektörler * (en fazla ${sectorCount})`, `Sectors * (up to ${sectorCount})`) : t("Sektör *", "Sector *")}
        </Label>
        <div className={cx("grid gap-2", sectorCount > 1 && "sm:grid-cols-3")}>
          {Array.from({ length: sectorCount }, (_, i) => (
            <input
              key={i}
              name={`sektor${i + 1}`}
              type="text"
              list="sektorler"
              maxLength={80}
              value={sectors[i]}
              onChange={(e) => setSectors((s) => s.map((v, j) => (j === i ? e.target.value : v)))}
              placeholder={i === 0 ? t("Örn. İç mimar", "E.g. İç mimar (interior designer)") : t("İsteğe bağlı", "Optional")}
              aria-label={t(`Sektör ${i + 1}`, `Sector ${i + 1}`)}
              className={cx(field, "min-h-12")}
            />
          ))}
        </div>
        <datalist id="sektorler">
          {SEKTORLER.map((s) => (
            <option key={s.slug} value={s.ad} />
          ))}
        </datalist>
        <span className="text-sm text-night-soft">
          {t("Listede yoksa kendiniz yazın.", "Not in the list? Type it in Turkish or English.")}
        </span>
      </div>

      <label className="flex cursor-pointer items-start gap-3">
        <input type="checkbox" name="sitesiz" className="mt-1 size-4 accent-[#f3f0e8]" />
        <span className="leading-snug">{t("Sadece web sitesi olmayan firmalar", "Only businesses without a website")}</span>
      </label>

      <label className="flex flex-col gap-2">
        <Label className="text-night-soft">{t("E-posta *", "Email *")}</Label>
        <input name="email" type="email" required autoComplete="email" maxLength={200} className={cx(field, "min-h-12")} />
      </label>

      <label className="flex flex-col gap-2">
        <Label className="text-night-soft">{t("Not", "Notes")}</Label>
        <textarea
          name="not"
          rows={3}
          maxLength={2000}
          placeholder={t("Örn. sadece merkez ilçeler, puanı 4 üstü…", "E.g. central districts only, rating above 4…")}
          className={cx(field, "resize-y py-3 leading-relaxed")}
        />
      </label>

      {error && (
        <p role="alert" className="rounded-xl border border-[#e2a19c]/40 bg-[#8a0f0b]/25 px-4 py-3 text-[15px] text-on-night">
          {error} {t("İsterseniz ", "You can also email ")}
          <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">
            {EMAIL}
          </a>
          {t(" adresine yazın.", ".")}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-on-night px-6 text-[15px] font-medium text-night transition-colors hover:bg-white disabled:opacity-60"
        >
          {sending
            ? t("Gönderiliyor…", "Sending…")
            : isSample
              ? t("Örneği iste", "Request sample")
              : t("Siparişi oluştur", "Place order")}{" "}
          {!sending && <Arrow />}
        </button>
        <span className="text-sm text-night-soft">
          {isSample
            ? t("Ücretsiz, ödeme yok.", "Free, no payment.")
            : t("Sonraki adımda Shopier ile ödeme.", "Payment via Shopier in the next step.")}
        </span>
      </div>
    </form>
  )
}

/* ── Sayfa ─────────────────────────────────────────────── */

function BusinessList() {
  const initial = INITIAL
  const [choice, setChoice] = useState<Choice>(initial.paket || "tek")

  // SEO sayfasından ?il=…&sektor=… ile gelindiyse doğrudan forma in.
  useEffect(() => {
    if (initial.il || initial.sektor || initial.paket) {
      const id = setTimeout(
        () => document.getElementById("siparis")?.scrollIntoView({ block: "start", behavior: "instant" as ScrollBehavior }),
        50,
      )
      return () => clearTimeout(id)
    }
  }, [initial])

  return (
    <Layout cta={false}>
      <PageHeader
        label={t("Firma Listesi", "Business Leads")}
        title={t("Telefonlu firma listesi, Excel'de.", "Turkish business lists with phone numbers, in Excel.")}
        intro={t(
          "Google Haritalar'dan derlenmiş; 81 il ve 189 sektör. İlçe ilçe tarandığı için tek aramaya göre yaklaşık 3 kat fazla kayıt. Tekrarlar ad ve adrese göre temizlenmiş, web sitesi olmayan firmalar ayrı sütunda işaretli.",
          "Compiled from Google Maps across 81 provinces and 189 sectors. Scanned district by district, so about 3× more records than a single search. Duplicates removed by name and address; businesses without a website are flagged in their own column.",
        )}
      />
      <Container className="flex flex-wrap gap-3 pt-8">
        <Button href="#fiyatlar">
          {t("Fiyatlar", "Prices")} <Arrow />
        </Button>
        <a
          href="#siparis"
          onClick={() => setChoice(SAMPLE)}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/25 px-6 text-[15px] font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
        >
          {t("20 satırlık ücretsiz örnek", "Free 20-row sample")}
        </a>
      </Container>

      {/* ── öne çıkanlar ─────────────────────── */}
      <Container className="pt-14">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map(([title, text]) => (
            <div key={title} className="bg-card p-6 sm:p-7">
              <h2 className="text-xl font-bold tracking-[-0.02em]">{title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* ── örnek ────────────────────────────── */}
      <Container className="pt-20 sm:pt-24">
        <Label className="text-brand">{t("Örnek", "Preview")}</Label>
        <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">{t("Dosya böyle görünüyor.", "What the file looks like.")}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          {t(
            "Firma adları temsilî, telefonların ortası gizli. Gerçek dosyada tüm numaralar açık ve Google Maps linkleri tıklanabilir.",
            "Business names are illustrative and phone numbers are partly hidden. The real file has full numbers and clickable Google Maps links.",
          )}
        </p>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="w-full min-w-[760px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-line bg-paper-deep">
                {(isEn
                  ? ["Business", "Sector", "Province", "District", "Phone", "Website", "Rating", "Reviews"]
                  : ["Firma", "Sektör", "İl", "İlçe", "Telefon", "Web sitesi", "Puan", "Yorum"]
                ).map((h) => (
                  <th key={h} scope="col" className="whitespace-nowrap px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-soft">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ORNEK_SATIRLAR.map((r) => (
                <tr key={r.firma} className="border-b border-line last:border-0">
                  <td className="whitespace-nowrap px-4 py-3 font-medium">{r.firma}</td>
                  <td className="whitespace-nowrap px-4 py-3">{r.sektor}</td>
                  <td className="whitespace-nowrap px-4 py-3">{r.il}</td>
                  <td className="whitespace-nowrap px-4 py-3">{r.ilce}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono">{r.telefon}</td>
                  <td className={cx("whitespace-nowrap px-4 py-3", r.site === "Yok" && "font-medium text-brand")}>
                    {isEn ? (r.site === "Yok" ? "None" : "Yes") : r.site}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">{isEn ? r.puan.replace(",", ".") : r.puan}</td>
                  <td className="whitespace-nowrap px-4 py-3">{r.yorum}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>

      {/* ── sütunlar ─────────────────────────── */}
      <Container className="pt-20 sm:pt-24">
        <Label className="text-brand">{t("Sütunlar", "Columns")}</Label>
        <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">{t("Her satırda 10 bilgi.", "10 fields in every row.")}</h2>
        <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {COLUMNS.map(([name, note]) => (
            <div key={name} className="flex flex-col gap-1 bg-card px-6 py-4">
              <dt className="font-medium">{name}</dt>
              {note && <dd className="text-[15px] text-ink-soft">{note}</dd>}
            </div>
          ))}
        </dl>
      </Container>

      {/* ── fiyatlar ─────────────────────────── */}
      <Container className="pt-20 sm:pt-24">
        <div id="fiyatlar" className="scroll-mt-24">
          <Label className="text-brand">{t("Fiyatlar", "Prices")}</Label>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">{t("Tek seferlik ödeme.", "One-time payment.")}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {t(
              "Paketi seçin, il ve sektörü yazın, ardından Shopier ile ödeyin. Liste en geç 1 gün içinde e-postanıza gelir.",
              "Pick a package, enter the province and sector, then pay via Shopier (prices in Turkish lira). The list reaches your inbox within 1 day.",
            )}
          </p>
        </div>
        <div className="mt-10">
          <Pricing onPick={setChoice} />
        </div>
      </Container>

      {/* ── sipariş ──────────────────────────── */}
      <Container className="pb-16 pt-20 sm:pb-20 sm:pt-24">
        <div id="siparis" className="grid scroll-mt-24 grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <section className="relative rounded-2xl bg-night p-6 text-on-night sm:p-10">
            <Label className="text-night-soft">{t("Sipariş ve örnek", "Order or sample")}</Label>
            <h2 className="mb-8 mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              {t("Hangi listeyi istiyorsunuz?", "Which list do you need?")}
            </h2>
            <OrderForm choice={choice} setChoice={setChoice} initial={initial} />
          </section>
          <aside className="flex flex-col gap-5">
            <section className="rounded-2xl border border-line bg-card p-7 sm:p-9">
              <Label className="text-ink-soft">{t("Nasıl işliyor", "How it works")}</Label>
              <ol className="mt-6 flex flex-col gap-4">
                {t(
                  [
                    "Formu doldurun: paket, il, sektör, e-posta.",
                    "Shopier'in güvenli sayfasında ödeyin.",
                    "Excel dosyası en geç 1 gün içinde e-postanıza gelir.",
                  ],
                  [
                    "Fill in the form: package, province, sector, email.",
                    "Pay on Shopier's secure checkout.",
                    "The Excel file reaches your inbox within 1 day.",
                  ],
                ).map((s, i) => (
                  <li key={s} className="flex gap-4 leading-snug">
                    <span className="font-mono text-sm text-brand">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </section>
            <section className="rounded-2xl border border-line bg-card p-7 text-[15px] leading-relaxed text-ink-soft sm:p-9">
              <Label className="text-ink-soft">{t("Kullanım", "Use")}</Label>
              <p className="mt-4">
                {t(
                  "Veriler kamuya açık işletme bilgilerinden derlenmiştir. Listeyle yapılan arama ve ticari iletilerin 6563 sayılı Kanun ve KVKK'ya uygunluğundan alıcı sorumludur.",
                  "Data is compiled from publicly listed business information. Buyers are responsible for using it in line with Turkish e-commerce law (No. 6563) and data protection law (KVKK).",
                )}
              </p>
            </section>
          </aside>
        </div>
      </Container>

      {/* ── güven + sss ───────────────────────── */}
      <Container className="pb-16 sm:pb-20">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          <a href={LINKS.bionluk} target="_blank" rel="noreferrer noopener" className="bg-card p-6 transition-colors hover:bg-paper-deep sm:p-7">
            <p className="font-display text-3xl font-bold tracking-[-0.02em]">★ {PROOF.bionlukRating}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              {t(`Bionluk'ta ${PROOF.bionlukOrders} tamamlanmış sipariş`, `${PROOF.bionlukOrders} completed orders on Bionluk`)} <Arrow />
            </p>
          </a>
          <div className="bg-card p-6 sm:p-7">
            <p className="font-display text-3xl font-bold tracking-[-0.02em]">{t("20 satır", "20 rows")}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              {t("Ücretsiz örnek: satın almadan önce veriyi görün.", "Free sample: see the data before you buy.")}
            </p>
          </div>
          <div className="bg-card p-6 sm:p-7">
            <p className="font-display text-3xl font-bold tracking-[-0.02em]">{t("Yazılı", "In writing")}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              {t("Tüm iletişim form ve e-postayla; ne istediğiniz kayıtlı kalır.", "All communication by form and email, so your request stays on record.")}
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div>
            <Label className="text-brand">{t("Sık sorulanlar", "FAQ")}</Label>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">{t("Merak edilenler.", "Questions.")}</h2>
            {!isEn && (
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                Daha fazlası için{" "}
                <a href="/rehber/" className="text-ink underline underline-offset-4">
                  rehber yazılarına
                </a>{" "}
                bakın.
              </p>
            )}
          </div>
          <div className="divide-y divide-line rounded-2xl border border-line bg-card">
            {(isEn ? SSS_EN : SSS_TR).map((q) => (
              <details key={q.s} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                  {q.s}
                  <span aria-hidden className="mt-0.5 text-ink-soft transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{q.c}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>

      {/* ── örnek işler ──────────────────────── */}
      <Container className="border-t border-line pb-20 pt-16 sm:pb-28 sm:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="text-brand">{t("Örnek işler", "Case studies")}</Label>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">{t("Teslim edilmiş listeler.", "Lists already delivered.")}</h2>
          </div>
          <a href={href("cases")} className="inline-flex items-center gap-2 text-[15px] font-medium underline-offset-4 hover:underline">
            {t("Tüm örnek işler", "All case studies")} <Arrow />
          </a>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CASES.filter((c) => c.relatedTo?.includes("leads"))
            .slice(0, 2)
            .map((c) => (
              <CaseCard key={c.slug} c={{ ...c, link: undefined }} />
            ))}
        </div>
      </Container>
    </Layout>
  )
}

mount(<BusinessList />)
