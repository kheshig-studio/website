import { useRef, useState, type FormEvent } from "react"
import { mount } from "@/site/mount"
import { Layout } from "@/site/Layout"
import { Arrow, Button, Container, Label, PageHeader, cx } from "@/site/ui"
import { EMAIL } from "@/site/data"
import { sendForm } from "@/site/api"
import { B2B, B2B_COLUMNS, B2B_USE_CASES } from "@/site/b2b"

/* Yalnızca İngilizce sayfa: /en/b2b-lead-lists/ */

const STEPS = [
  "Tell us the countries, regions, industries and how many companies you need.",
  `We send a free ${B2B.sampleRows}-row sample so you can check the data.`,
  `You get the full list in Excel or CSV, usually within ${B2B.deliveryDays}.`,
]

const field =
  "w-full rounded-xl border border-night-line bg-night px-4 text-[16px] text-on-night placeholder:text-night-soft/70 transition-colors focus:border-on-night focus:outline-none"

function RequestForm() {
  const [emails, setEmails] = useState<"yes" | "no">("no")
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const openedAt = useRef(Date.now())

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const get = (k: string) => String(f.get(k) ?? "")
    setSending(true)
    setError(null)
    const err = await sendForm({
      email: get("email"),
      topic: "B2B lead list request",
      lines: [
        ["Countries / regions", get("countries").split(/\r?\n/).map((s) => s.trim()).filter(Boolean).join("; ")],
        ["Industries", get("industries")],
        ["Target count", get("count")],
        ["Emails needed", emails === "yes" ? "Yes" : "No"],
        ["Notes", get("notes")],
      ],
      honeypot: get("website"),
      openedAt: openedAt.current,
    })
    setSending(false)
    if (err) setError(err)
    else {
      setSent(true)
      setTimeout(() => document.getElementById("request")?.scrollIntoView({ block: "start" }), 0)
    }
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-4">
        <Label className="text-night-soft">Request received</Label>
        <p className="font-display text-3xl font-bold tracking-[-0.02em]">Thanks, your request is in.</p>
        <p className="max-w-md leading-relaxed text-night-soft">
          You'll get a free {B2B.sampleRows}-row sample and a quote by email, usually within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            openedAt.current = Date.now()
            setSent(false)
          }}
          className="mt-2 text-[15px] text-night-soft underline underline-offset-4 hover:text-on-night"
        >
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Your website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <Label className="text-night-soft">Countries / regions *</Label>
        <textarea
          name="countries"
          required
          rows={3}
          maxLength={1000}
          placeholder={"One per line, e.g.\nGreece: Piraeus, Thessaloniki\nPoland"}
          className={cx(field, "resize-y py-3 leading-relaxed")}
        />
      </label>

      <label className="flex flex-col gap-2">
        <Label className="text-night-soft">Industries *</Label>
        <input
          name="industries"
          required
          maxLength={300}
          placeholder="E.g. freight forwarders, ship agents"
          className={cx(field, "min-h-12")}
        />
      </label>

      <label className="flex flex-col gap-2">
        <Label className="text-night-soft">Target count</Label>
        <input name="count" maxLength={60} placeholder="E.g. 500 companies, or as many as possible" className={cx(field, "min-h-12")} />
      </label>

      <fieldset>
        <legend className="mb-3">
          <Label className="text-night-soft">Do you need email addresses?</Label>
        </legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              ["no", "No, phone and website are enough"],
              ["yes", `Yes, add emails (+${B2B.emailPer1000} / 1,000)`],
            ] as const
          ).map(([id, text]) => (
            <label key={id} className="cursor-pointer">
              <input
                type="radio"
                name="emails"
                value={id}
                checked={emails === id}
                onChange={() => setEmails(id)}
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
        <Label className="text-night-soft">Your email *</Label>
        <input name="email" type="email" required autoComplete="email" maxLength={200} className={cx(field, "min-h-12")} />
      </label>

      <label className="flex flex-col gap-2">
        <Label className="text-night-soft">Notes</Label>
        <textarea
          name="notes"
          rows={3}
          maxLength={2000}
          placeholder="E.g. only companies with a website, minimum rating 4, CSV preferred…"
          className={cx(field, "resize-y py-3 leading-relaxed")}
        />
      </label>

      {error && (
        <p role="alert" className="rounded-xl border border-[#e2a19c]/40 bg-[#8a0f0b]/25 px-4 py-3 text-[15px] text-on-night">
          {error} You can also email{" "}
          <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">
            {EMAIL}
          </a>
          .
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-on-night px-6 text-[15px] font-medium text-night transition-colors hover:bg-white disabled:opacity-60"
        >
          {sending ? "Sending…" : "Request a free sample"} {!sending && <Arrow />}
        </button>
        <span className="text-sm text-night-soft">Free sample first, no payment now.</span>
      </div>
    </form>
  )
}

function B2BLeadLists() {
  return (
    <Layout cta={false}>
      <PageHeader
        label="B2B lead lists"
        title="B2B lead lists from Google Maps: any country, any industry."
        intro="Company lists built from Google Maps for the countries and industries you choose. Scanned district by district for wider coverage, deduplicated, and delivered in Excel or CSV. Emails crawled from company websites on request."
      />
      <Container className="flex flex-wrap gap-3 pt-8">
        <Button href="#request">
          Request a free sample <Arrow />
        </Button>
        <Button href="#pricing" variant="ghost">
          Pricing
        </Button>
      </Container>

      {/* ── what you get ─────────────────────── */}
      <Container className="pt-20 sm:pt-24">
        <Label className="text-brand">What you get</Label>
        <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">One row per company.</h2>
        <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {B2B_COLUMNS.map(([name, note]) => (
            <div key={name} className="flex flex-col gap-1 bg-card px-6 py-4">
              <dt className="font-medium">{name}</dt>
              {note && <dd className="text-[15px] text-ink-soft">{note}</dd>}
            </div>
          ))}
        </dl>
        <div className="mt-5 rounded-2xl border border-line bg-card p-6 text-[15px] leading-relaxed text-ink-soft sm:p-7">
          <h3 className="text-lg font-bold tracking-[-0.01em] text-ink">About the email column</h3>
          <p className="mt-2">
            When a company publishes a department address such as sales@, chartering@ or operations@, we prefer it. Otherwise
            you get the generic address (info@, contact@), flagged in a separate column so you can filter it.
          </p>
        </div>
      </Container>

      {/* ── use cases ────────────────────────── */}
      <Container className="pt-20 sm:pt-24">
        <Label className="text-brand">Who uses it</Label>
        <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-5xl">Typical lists.</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {B2B_USE_CASES.map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-line bg-card p-6 sm:p-7">
              <h3 className="text-xl font-bold tracking-[-0.02em]">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
            </article>
          ))}
        </div>
      </Container>

      {/* ── pricing ──────────────────────────── */}
      <Container className="pt-20 sm:pt-24">
        <div id="pricing" className="scroll-mt-24 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section className="rounded-2xl border border-ink bg-card p-7 sm:p-9">
            <Label className="text-ink-soft">Pricing</Label>
            <p className="mt-6 font-display text-5xl font-bold tracking-[-0.03em]">
              <span className="text-2xl font-medium text-ink-soft">From </span>
              {B2B.priceFrom}
            </p>
            <p className="mt-2 text-[15px] text-ink-soft">{B2B.priceUnit}</p>
            <p className="mt-6 leading-relaxed">
              Email enrichment: <strong>+{B2B.emailPer1000}</strong> per 1,000 contacts.
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
              Large regions or several industries are quoted after the free sample.
            </p>
            <p className="mt-6 border-t border-line pt-5 text-[15px] leading-relaxed text-ink-soft">{B2B.PAYMENT_NOTE}</p>
          </section>
          <section className="rounded-2xl border border-line bg-card p-7 sm:p-9">
            <Label className="text-ink-soft">How it works</Label>
            <ol className="mt-6 flex flex-col gap-4">
              {STEPS.map((s, i) => (
                <li key={s} className="flex gap-4 leading-snug">
                  <span className="font-mono text-sm text-brand">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </Container>

      {/* ── request ──────────────────────────── */}
      <Container className="pb-20 pt-20 sm:pb-28 sm:pt-24">
        <div id="request" className="grid scroll-mt-24 grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <section className="relative rounded-2xl bg-night p-6 text-on-night sm:p-10">
            <Label className="text-night-soft">Request</Label>
            <h2 className="mb-8 mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Which list do you need?</h2>
            <RequestForm />
          </section>
          <aside className="flex flex-col gap-5">
            <section className="rounded-2xl border border-line bg-card p-7 text-[15px] leading-relaxed text-ink-soft sm:p-9">
              <Label className="text-ink-soft">Contact</Label>
              <p className="mt-4">
                All communication is in writing, through this form or by email at{" "}
                <a href={`mailto:${EMAIL}`} className="text-ink underline underline-offset-4">
                  {EMAIL}
                </a>
                .
              </p>
            </section>
            <section className="rounded-2xl border border-line bg-card p-7 text-[15px] leading-relaxed text-ink-soft sm:p-9">
              <Label className="text-ink-soft">Compliance</Label>
              <p className="mt-4">
                Data is collected from publicly listed business information. Buyers are responsible for using it in line with
                local email and telemarketing laws, for example GDPR and CAN-SPAM, including honouring opt-out requests.
              </p>
            </section>
          </aside>
        </div>
      </Container>
    </Layout>
  )
}

mount(<B2BLeadLists />)
