import { useRef, useState, type FormEvent } from "react"
import { mount } from "@/site/mount"
import { Arrow, Container, Label, cx } from "@/site/ui"
import { PROOF } from "@/site/data"
import { sendForm } from "@/site/api"
import { FIRMA_LISTESI, ILLER, SEKTORLER } from "@/site/firma-listesi"
import { href, t } from "@/site/i18n"

/* Cold mail ve reklam trafiği için tek amaçlı iniş sayfası.
   Menüde yok, noindex, sitemap'te yok. Bilerek sitenin menüsü ve
   alt bandı kullanılmıyor: ziyaretçinin tek işi formu doldurmak. */

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const

function readUtm(): Array<[string, string]> {
  if (typeof window === "undefined") return []
  const q = new URLSearchParams(window.location.search)
  return UTM_KEYS.map((k) => [k, q.get(k) ?? ""] as [string, string]).filter(([, v]) => v)
}

const UTM = readUtm()
const LOW_PRICE = FIRMA_LISTESI.tiers[0]

const BENEFITS = t(
  [
    ["İlçe ilçe taranmış", "Tek aramaya göre yaklaşık 3 kat fazla kayıt."],
    ["Tekrarlar temizlenmiş", "Aynı ad ve adresteki firmalar bir kez yer alır."],
    ["1 günde teslim", "Örnek 24 saat içinde, tam liste ödemeden sonra 1 gün içinde."],
  ],
  [
    ["Scanned district by district", "About 3× more records than a single search."],
    ["Duplicates removed", "Each business appears once, by name and address."],
    ["Delivered in 1 day", "Sample within 24 hours, full list within 1 day of payment."],
  ],
)

const field =
  "w-full rounded-xl border border-line bg-paper px-4 text-[16px] text-ink placeholder:text-ink-soft/60 transition-colors focus:border-ink focus:outline-none"

function SampleForm() {
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const openedAt = useRef(Date.now())

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const il = String(f.get("il") ?? "")
    const sektor = String(f.get("sektor") ?? "").trim()
    if (!il) return setError(t("Bir il seçin.", "Choose a province."))
    if (!sektor) return setError(t("Sektör yazın.", "Enter a sector."))
    setSending(true)
    setError(null)
    const err = await sendForm({
      name: String(f.get("firma") ?? ""),
      email: String(f.get("email") ?? ""),
      topic: "Örnek talebi (cold mail)",
      lines: [
        ["Talep", "Ücretsiz 20 satırlık örnek"],
        ["İl", il],
        ["Sektör", sektor],
        ["Firma", String(f.get("firma") ?? "")],
        ...UTM,
        ["Sayfa", t("/ornek/", "/en/sample/")],
      ],
      honeypot: String(f.get("website") ?? ""),
      openedAt: openedAt.current,
    })
    setSending(false)
    if (err) setError(err)
    else setSent(true)
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start gap-3 py-6">
        <Label className="text-brand">{t("Talebiniz alındı", "Request received")}</Label>
        <p className="font-display text-3xl font-bold tracking-[-0.02em]">{t("Teşekkürler.", "Thank you.")}</p>
        <p className="text-lg leading-relaxed text-ink-soft">
          {t("Örneğiniz en geç 24 saat içinde e-postanıza gelecek.", "Your sample will reach your inbox within 24 hours.")}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          {t("Web siteniz", "Your website")}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <Label className="text-ink-soft">{t("İl *", "Province *")}</Label>
        <select name="il" required defaultValue="" className={cx(field, "min-h-12")}>
          <option value="" disabled>
            {t("İl seçin", "Choose a province")}
          </option>
          {ILLER.map((x) => (
            <option key={x.slug} value={x.ad}>
              {x.ad}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <Label className="text-ink-soft">{t("Sektör *", "Sector *")}</Label>
        <input
          name="sektor"
          type="text"
          list="sektorler"
          required
          maxLength={80}
          placeholder={t("Örn. Emlak ofisi", "E.g. Emlak ofisi")}
          className={cx(field, "min-h-12")}
        />
        <datalist id="sektorler">
          {SEKTORLER.map((s) => (
            <option key={s.slug} value={s.ad} />
          ))}
        </datalist>
      </label>

      <label className="flex flex-col gap-2">
        <Label className="text-ink-soft">{t("E-posta *", "Email *")}</Label>
        <input name="email" type="email" required autoComplete="email" maxLength={200} className={cx(field, "min-h-12")} />
      </label>

      <label className="flex flex-col gap-2">
        <Label className="text-ink-soft">{t("Firma adı (isteğe bağlı)", "Company name (optional)")}</Label>
        <input name="firma" type="text" autoComplete="organization" maxLength={100} className={cx(field, "min-h-12")} />
      </label>

      {error && (
        <p role="alert" className="rounded-xl border border-brand/30 bg-brand/10 px-4 py-3 text-[15px]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-paper transition-colors hover:bg-brand disabled:opacity-60"
      >
        {sending ? t("Gönderiliyor…", "Sending…") : t("Örneği gönder", "Send me the sample")} {!sending && <Arrow />}
      </button>
      <p className="text-sm text-ink-soft">{t("Ücretsiz. E-postanız yalnızca örneği göndermek için kullanılır.", "Free. Your email is only used to send the sample.")}</p>
    </form>
  )
}

function Sample() {
  return (
    <>
      <header className="border-b border-line">
        <Container className="flex min-h-16 items-center">
          <a href={href("home")} className="flex items-center gap-2.5">
            <img src="/mark.png" alt="" width={40} height={30} className="h-[26px] w-auto" />
            <span className="font-display text-[18px] font-bold tracking-[-0.02em]">
              Kheshig<span className="font-medium text-ink-soft"> Studio</span>
            </span>
          </a>
        </Container>
      </header>

      <main id="icerik">
        <Container className="max-w-xl py-12 sm:py-16">
          <Label className="text-brand">{t("Firma Listesi", "Business Leads")}</Label>
          <h1 className="mt-4 text-[2.2rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            {t("Arayacağınız firmalar hazır: 20 satırlık örneği ücretsiz alın", "The businesses you'll call, ready: get a free 20-row sample")}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            {t(
              "Google Haritalar'dan, istediğiniz il ve sektörde, telefonu aktif firmalar Excel'de. Web sitesi olmayanlar ayrıca işaretli.",
              "From Google Maps, in the Turkish province and sector you choose: businesses with an active phone number, in Excel. Those without a website are flagged.",
            )}
          </p>

          <ul className="mt-8 flex flex-col gap-4">
            {BENEFITS.map(([title, text]) => (
              <li key={title} className="flex gap-3">
                <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-brand" />
                <span className="leading-snug">
                  <span className="font-semibold">{title}.</span> <span className="text-ink-soft">{text}</span>
                </span>
              </li>
            ))}
          </ul>

          <section className="mt-10 rounded-2xl border border-line bg-card p-6 sm:p-8">
            <SampleForm />
          </section>

          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-ink-soft">
            <span>
              <span className="font-semibold text-ink">★ {PROOF.bionlukRating}</span>{" "}
              {t(`Bionluk'ta ${PROOF.bionlukOrders} tamamlanan sipariş`, `${PROOF.bionlukOrders} completed orders on Bionluk`)}
            </span>
            <span aria-hidden>·</span>
            <a href={href("cases")} className="underline underline-offset-4 hover:text-ink">
              {t("Örnek işler", "Case studies")}
            </a>
          </p>
        </Container>
      </main>

      <footer className="border-t border-line">
        <Container className="flex max-w-xl flex-wrap items-center justify-between gap-3 py-6 text-[15px] text-ink-soft">
          <span>
            {t(`Fiyatlar ${LOW_PRICE.price}'den`, `Prices from ${LOW_PRICE.priceEn}`)} ·{" "}
            <a href={href("leads")} className="underline underline-offset-4 hover:text-ink">
              {t("Firma Listesi", "Business Leads")}
            </a>
          </span>
          <span className="font-mono text-xs">kheshig.studio</span>
        </Container>
      </footer>
    </>
  )
}

mount(<Sample />)
