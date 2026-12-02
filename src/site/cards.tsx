import { Arrow, Label, cx } from "./ui"
import { GAME_STATUS_EN, localGame, localProduct, productHref, type Game, type Product } from "./data"
import { href, isEn, t } from "./i18n"
import type { CaseStudy } from "./cases"

/* ── Örnek iş kartı ─────────────────────────────────────── */

export function CaseCard({ c }: { c: CaseStudy }) {
  const link = c.link ? href(c.link.route, c.link.hash) : null
  return (
    <article id={c.slug} className="flex scroll-mt-24 flex-col rounded-2xl border border-line bg-card p-6 sm:p-8">
      <Label className="text-ink-soft">{t(c.sector, c.sectorEn)}</Label>
      <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">{t(c.title, c.titleEn)}</h3>
      <dl className="mt-6 flex flex-wrap gap-x-7 gap-y-5 border-y border-line py-5">
        {c.stats.map((s) => (
          <div key={s.label} className="flex max-w-[11rem] flex-col gap-1">
            <dt className="order-2 text-sm leading-snug text-ink-soft">{t(s.label, s.labelEn)}</dt>
            <dd className="order-1 whitespace-nowrap font-display text-2xl font-bold leading-tight tracking-[-0.02em]">{t(s.value, s.valueEn ?? s.value)}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex flex-col gap-4 text-[15px] leading-relaxed">
        <p>
          <span className="font-semibold">{t("İstenen: ", "The brief: ")}</span>
          <span className="text-ink-soft">{t(c.problem, c.problemEn)}</span>
        </p>
        <p>
          <span className="font-semibold">{t("Yapılan: ", "What was done: ")}</span>
          <span className="text-ink-soft">{t(c.solution, c.solutionEn)}</span>
        </p>
      </div>
      {link && c.link && (
        <a
          href={link}
          className="mt-auto inline-flex items-center gap-2 self-start pt-7 text-[15px] font-medium underline-offset-4 hover:underline"
        >
          {t(c.link.label, c.link.labelEn)} <Arrow />
        </a>
      )}
    </article>
  )
}

export function ProductCard({ p: raw, free }: { p: Product; free?: boolean }) {
  const p = localProduct(raw, isEn)
  // Yalnızca başka siteye giden linkler yeni sekmede açılır (sitedeki araçlar aynı sekmede).
  const link = productHref(p, isEn)
  const external = link.startsWith("http")
  return (
    <article
      id={p.slug}
      className="group flex scroll-mt-24 flex-col rounded-2xl border border-line bg-card p-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(22,21,15,0.35)] sm:p-8"
    >
      <div className="flex items-center justify-between gap-3">
        <Label className="text-ink-soft">{p.kind}</Label>
        {p.license && (
          <Label className="rounded-full border border-line px-2.5 py-1 text-ink-soft">
            {p.license}
          </Label>
        )}
      </div>
      {p.image && (
        <div className="-mx-2 mt-5 overflow-hidden rounded-xl border border-line bg-night sm:-mx-3">
          <img
            src={p.image.src}
            alt={p.image.alt}
            width={p.image.width}
            height={p.image.height}
            loading="lazy"
            className="block h-auto w-full"
          />
        </div>
      )}
      <h3 className="mt-6 text-3xl font-bold tracking-[-0.02em]">{p.name}</h3>
      <p className="mt-2 text-lg font-medium leading-snug">{p.tagline}</p>
      <p className="mt-4 leading-relaxed text-ink-soft">{p.description}</p>
      <ul className="mt-6 flex flex-col gap-2 border-t border-line pt-5">
        {p.features.map((f) => (
          <li key={f} className="flex gap-3 text-[15px] leading-snug">
            <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand" />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
        <span className="font-display text-2xl font-bold tracking-[-0.02em]">
          {free ? t("Ücretsiz", "Free") : (p.price ?? t("Fiyat için yazın", "Ask for price"))}
        </span>
        <a
          href={link}
          {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-paper transition-colors hover:bg-brand"
        >
          {p.cta ?? t("Satın al", "Buy")} <Arrow />
          <span className="sr-only"> — {p.name}</span>
        </a>
      </div>
    </article>
  )
}

const STATUS_STYLE: Record<Game["status"], string> = {
  Oynanabilir: "bg-ink text-paper",
  "Play'de yayında": "border border-ink/30 text-ink",
  "Yapım aşamasında": "border border-dashed border-ink/40 text-ink-soft",
}

export function GameCard({ g: raw }: { g: Game }) {
  const g = localGame(raw, isEn)
  return (
    <article
      id={g.slug}
      className="grid scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-card md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
    >
      <div className="relative flex min-h-64 items-center justify-center bg-paper-deep p-8">
        {g.image ? (
          <img
            src={g.image.src}
            alt={g.image.alt}
            width={g.image.width}
            height={g.image.height}
            loading="lazy"
            className="h-auto max-h-80 w-auto max-w-full rounded-lg shadow-[0_20px_40px_-20px_rgba(22,21,15,0.5)]"
          />
        ) : (
          <div aria-hidden className="flex flex-col items-center gap-3 text-center">
            <span className="font-display text-6xl font-bold tracking-[-0.04em] text-ink/15">
              {g.name}
            </span>
            <Label className="text-ink-soft">{g.play ? t("Tarayıcıda", "In browser") : t("Yakında", "Coming soon")}</Label>
          </div>
        )}
      </div>
      <div className="flex flex-col p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <Label className="text-ink-soft">{g.platform}</Label>
          <Label className={cx("rounded-full px-2.5 py-1", STATUS_STYLE[g.status])}>
            {t(g.status, GAME_STATUS_EN[g.status])}
          </Label>
        </div>
        <h3 className="mt-5 text-3xl font-bold tracking-[-0.02em] sm:text-4xl">{g.name}</h3>
        <p className="mt-4 leading-relaxed text-ink-soft">{g.description}</p>
        {(g.play || g.store) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            {g.play && (
              <a
                href={g.play}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-paper transition-colors hover:bg-brand"
              >
                {t("Tarayıcıda oyna", "Play in browser")} <Arrow />
              </a>
            )}
            {g.store && (
              <a
                href={g.store.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 px-5 text-[15px] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                {g.store.label} <Arrow />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
