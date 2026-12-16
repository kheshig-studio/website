import { useEffect, useMemo, useRef, useState } from "react"
import { mount } from "@/site/mount"
import { Layout } from "@/site/Layout"
import { Arrow, Container, Label, PageHeader, cx } from "@/site/ui"
import { BOS_ACIK, KARO, KARO_SATIR, KARO_SUTUN, ORAN_ESIK, RAMPA_ACIK, yaziRengi } from "@/site/harita"

/* Türkiye sektör haritası. Veri: public/veri/harita.json (scripts/seo_veri_uret.py).
   Seçim adres çubuğunda tutulur (?sektor=kuafor&olcu=oran), link paylaşılabilir. */

type Satir = [string, string, number, number] // slug, ad, toplam, sitesiz
type Veri = {
  olusturma: string
  min_il: number
  iller: Satir[]
  sektorler: Satir[]
  k: Record<string, Array<[number, number, number]>> // sektör sırası → [il sırası, toplam, sitesiz]
}
type Olcu = "sayi" | "oran"
type IlDeger = { slug: string; ad: string; toplam: number; sitesiz: number }

const ADIM = 56
const KARE = 52

const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]
function ayYil(iso: string) {
  const [y, m] = iso.split("-").map(Number)
  return `${AYLAR[(m || 1) - 1]} ${y}`
}

const sayiFmt = new Intl.NumberFormat("tr-TR")
function kisa(n: number) {
  if (n >= 100_000) return `${Math.round(n / 1000)} bin`
  if (n >= 10_000) return `${(n / 1000).toLocaleString("tr-TR", { maximumFractionDigits: 1 })} bin`
  return sayiFmt.format(n)
}
/** Oran → tam sayı yüzde; hepsi değilse %100 yazmaz (778/781 → %99). */
const yuzdeOran = (v: number) => {
  const p = Math.round(v * 100)
  return p === 100 && v < 1 ? 99 : p
}
const yuzde = (a: number, b: number) => (b ? yuzdeOran(a / b) : 0)

/** Bir ilin seçili ölçüdeki değeri; gösterilemiyorsa null (boş karo). */
function deger(d: IlDeger, olcu: Olcu): number | null {
  if (olcu === "sayi") return d.toplam > 0 ? d.toplam : null
  return d.toplam >= ORAN_ESIK ? d.sitesiz / d.toplam : null
}

/** 5 sınıf için 4 eşik (dilimler). Sayılar 2 anlamlı basamağa yuvarlanır. */
function esikler(degerler: number[], olcu: Olcu): number[] {
  const s = [...degerler].sort((a, b) => a - b)
  if (!s.length) return []
  const yuvarla = (v: number) => {
    if (olcu === "oran") return Math.round(v * 100) / 100
    if (v < 10) return Math.round(v)
    const k = 10 ** (Math.floor(Math.log10(v)) - 1)
    return Math.round(v / k) * k
  }
  const out: number[] = []
  for (const q of [0.2, 0.4, 0.6, 0.8]) {
    const v = yuvarla(s[Math.min(s.length - 1, Math.floor(q * s.length))])
    if (!out.length || v > out[out.length - 1]) out.push(v)
  }
  return out
}
const sinif = (v: number, e: number[]) => e.filter((x) => v > x).length

function degerYazi(v: number, olcu: Olcu) {
  return olcu === "oran" ? `%${yuzdeOran(v)}` : kisa(v)
}

function aralikYazilari(e: number[], olcu: Olcu): string[] {
  const f = (v: number) => (olcu === "oran" ? `%${yuzdeOran(v)}` : kisa(v))
  if (!e.length) return []
  const out = [`≤ ${f(e[0])}`]
  for (let i = 1; i < e.length; i++) out.push(`${f(e[i - 1])}–${f(e[i])}`)
  out.push(`> ${f(e[e.length - 1])}`)
  return out
}

function adresOku(v: Veri): { sek: number; olcu: Olcu } {
  const q = new URLSearchParams(window.location.search)
  const s = q.get("sektor")
  const sek = s ? v.sektorler.findIndex((x) => x[0] === s) : -1
  return { sek, olcu: q.get("olcu") === "oran" ? "oran" : "sayi" }
}

function adresYaz(v: Veri, sek: number, olcu: Olcu) {
  const q = new URLSearchParams()
  if (sek >= 0) q.set("sektor", v.sektorler[sek][0])
  if (olcu === "oran") q.set("olcu", "oran")
  const s = q.toString()
  window.history.replaceState(null, "", `${window.location.pathname}${s ? `?${s}` : ""}`)
}

function siparisLinki(il: string | null, sektor: string | null) {
  const q = new URLSearchParams()
  if (il) q.set("il", il)
  if (sektor) q.set("sektor", sektor)
  q.set("paket", "tek")
  return `/firma-listesi/?${q.toString()}#siparis`
}

/* ── PNG (Instagram 4:5) ─────────────────────────────────────── */

async function pngIndir(opts: {
  baslik: string
  alt: string
  iller: IlDeger[]
  olcu: Olcu
  esik: number[]
  ilk5: IlDeger[]
  dosya: string
}) {
  await document.fonts.ready
  const W = 1080
  const H = 1350
  const c = document.createElement("canvas")
  c.width = W
  c.height = H
  const g = c.getContext("2d")!
  const ink = "#16150f"
  const soft = "#4a463d"
  g.fillStyle = "#f3f0e8"
  g.fillRect(0, 0, W, H)

  const M = 60
  g.fillStyle = "#8a0f0b"
  g.font = '600 24px "Geist Mono Variable", monospace'
  g.fillText("KHESHIG STUDIO", M, 96)

  let fs = 76
  g.font = `700 ${fs}px "Bricolage Grotesque Variable", sans-serif`
  while (g.measureText(opts.baslik).width > W - 2 * M && fs > 40) {
    fs -= 2
    g.font = `700 ${fs}px "Bricolage Grotesque Variable", sans-serif`
  }
  g.fillStyle = ink
  g.fillText(opts.baslik, M, 96 + 30 + fs)
  g.font = '400 28px "Geist Variable", sans-serif'
  g.fillStyle = soft
  g.fillText(opts.alt, M, 96 + 30 + fs + 50)

  const adim = (W - 2 * M) / KARO_SUTUN
  const kare = adim - 4
  const y0 = 330
  for (const d of opts.iller) {
    const [col, row, , kisaAd] = KARO[d.slug]
    const x = M + col * adim
    const y = y0 + row * adim
    const v = deger(d, opts.olcu)
    const renk = v === null ? BOS_ACIK : RAMPA_ACIK[sinif(v, opts.esik)]
    g.fillStyle = renk
    g.beginPath()
    g.roundRect(x, y, kare, kare, 6)
    g.fill()
    g.fillStyle = v === null ? soft : yaziRengi(renk)
    g.textAlign = "center"
    g.font = `500 ${kisaAd.length > 8 ? 10 : 11}px "Geist Variable", sans-serif`
    g.fillText(kisaAd, x + kare / 2, y + 22)
    g.font = '700 13px "Geist Variable", sans-serif'
    g.fillText(v === null ? "–" : degerYazi(v, opts.olcu), x + kare / 2, y + 41)
    g.textAlign = "left"
  }

  // Lejant
  const ly = y0 + KARO_SATIR * adim + 34
  const araliklar = aralikYazilari(opts.esik, opts.olcu)
  let lx = M
  g.font = '400 22px "Geist Variable", sans-serif'
  araliklar.forEach((a, i) => {
    g.fillStyle = RAMPA_ACIK[i]
    g.beginPath()
    g.roundRect(lx, ly - 18, 22, 22, 4)
    g.fill()
    g.fillStyle = soft
    g.fillText(a, lx + 32, ly)
    lx += 32 + g.measureText(a).width + 34
  })

  // İlk 5
  const ty = ly + 80
  g.fillStyle = ink
  g.font = '600 26px "Geist Variable", sans-serif'
  g.fillText(opts.olcu === "oran" ? "Sitesi olmayan oranı en yüksek 5 il" : "En çok olan 5 il", M, ty)
  opts.ilk5.forEach((d, i) => {
    const y = ty + 62 + i * 56
    const v = deger(d, opts.olcu)!
    g.font = '500 24px "Geist Mono Variable", monospace'
    g.fillStyle = soft
    g.fillText(String(i + 1), M, y)
    g.font = '600 34px "Geist Variable", sans-serif'
    g.fillStyle = ink
    g.fillText(d.ad, M + 44, y)
    g.textAlign = "right"
    g.fillText(opts.olcu === "oran" ? `%${yuzdeOran(v)}` : sayiFmt.format(v), W - M, y)
    g.textAlign = "left"
    g.strokeStyle = "#d9d4c7"
    g.lineWidth = 2
    g.beginPath()
    g.moveTo(M, y + 18)
    g.lineTo(W - M, y + 18)
    g.stroke()
  })

  g.font = '500 24px "Geist Mono Variable", monospace'
  g.fillStyle = soft
  g.fillText("kheshig.studio/harita", M, H - 56)
  g.textAlign = "right"
  g.font = '400 20px "Geist Variable", sans-serif'
  g.fillText("Kaynak: Google Haritalar işletme kayıtları", W - M, H - 56)

  const a = document.createElement("a")
  a.download = opts.dosya
  a.href = c.toDataURL("image/png")
  a.click()
}

/* ── Sayfa ───────────────────────────────────────────────────── */

function Harita() {
  const [veri, setVeri] = useState<Veri | null>(null)
  const [hata, setHata] = useState(false)
  const [sek, setSek] = useState(-1)
  const [olcu, setOlcu] = useState<Olcu>("sayi")
  const [arama, setArama] = useState("")
  const [secili, setSecili] = useState<string | null>(null)
  const [hepsi, setHepsi] = useState(false)
  const [kopyalandi, setKopyalandi] = useState(false)
  const kutu = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch("/veri/harita.json")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((v: Veri) => {
        const a = adresOku(v)
        setVeri(v)
        setSek(a.sek)
        setOlcu(a.olcu)
        setArama(a.sek >= 0 ? v.sektorler[a.sek][1] : "")
      })
      .catch(() => setHata(true))
  }, [])

  useEffect(() => {
    if (veri) adresYaz(veri, sek, olcu)
  }, [veri, sek, olcu])

  const iller: IlDeger[] = useMemo(() => {
    if (!veri) return []
    if (sek < 0) return veri.iller.map(([slug, ad, toplam, sitesiz]) => ({ slug, ad, toplam, sitesiz }))
    const m = new Map((veri.k[String(sek)] ?? []).map(([i, t, s]) => [i, [t, s]]))
    return veri.iller.map(([slug, ad], i) => {
      const [toplam, sitesiz] = m.get(i) ?? [0, 0]
      return { slug, ad, toplam, sitesiz }
    })
  }, [veri, sek])

  const esik = useMemo(
    () => esikler(iller.map((d) => deger(d, olcu)).filter((v): v is number => v !== null), olcu),
    [iller, olcu],
  )

  const sirali = useMemo(
    () =>
      iller
        .filter((d) => deger(d, olcu) !== null)
        .sort((a, b) => deger(b, olcu)! - deger(a, olcu)! || b.toplam - a.toplam),
    [iller, olcu],
  )

  const populer = useMemo(
    () => (veri ? veri.sektorler.map((s, i) => [i, s[2]] as const).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([i]) => i) : []),
    [veri],
  )

  if (hata) {
    return (
      <Container className="py-24">
        <p className="text-ink-soft">Harita verisi yüklenemedi. Sayfayı yenileyip tekrar deneyin.</p>
      </Container>
    )
  }

  const sektorAd = veri && sek >= 0 ? veri.sektorler[sek][1] : null
  const sektorSlug = veri && sek >= 0 ? veri.sektorler[sek][0] : null
  const toplam = iller.reduce((n, d) => n + d.toplam, 0)
  const sitesiz = iller.reduce((n, d) => n + d.sitesiz, 0)
  const sec = iller.find((d) => d.slug === secili) ?? null
  const siraNo = (slug: string) => sirali.findIndex((d) => d.slug === slug) + 1

  const sektorSec = (ad: string) => {
    setArama(ad)
    if (!veri) return
    const i = veri.sektorler.findIndex((s) => s[1].toLocaleLowerCase("tr") === ad.trim().toLocaleLowerCase("tr"))
    if (i >= 0 || ad.trim() === "") setSek(i)
  }

  const baslik = sektorAd ? `Türkiye ${sektorAd} haritası` : "Türkiye işletme haritası"
  const altBaslik =
    olcu === "oran"
      ? `İl il web sitesi olmayan işletme oranı · ${veri ? ayYil(veri.olusturma) : ""}`
      : `İl il işletme sayısı · ${veri ? ayYil(veri.olusturma) : ""}`

  return (
    <>
      <PageHeader
        label="Ücretsiz araç"
        title="Türkiye sektör haritası"
        intro="Bir sektör seçin: hangi ilde kaç işletme olduğunu ve kaçının web sitesi olmadığını görün. Veri, Google Haritalar'daki işletme kayıtlarından ilçe ilçe toplandı."
      />

      <Container className="py-10 sm:py-14">
        {/* Seçimler: tek satır */}
        <div className="flex flex-wrap items-end gap-4">
          <label className="flex min-w-[16rem] flex-1 flex-col gap-2 sm:max-w-sm">
            <span className="text-sm font-medium text-ink-soft">Sektör</span>
            <input
              list="harita-sektorler"
              value={arama}
              onChange={(e) => sektorSec(e.target.value)}
              placeholder="Tüm sektörler (örn. Kuaför)"
              className="h-12 w-full rounded-xl border border-line bg-card px-4 text-[16px] text-ink placeholder:text-ink-soft/60 focus:border-ink focus:outline-none"
            />
            <datalist id="harita-sektorler">
              {veri?.sektorler.map((s) => <option key={s[0]} value={s[1]} />)}
            </datalist>
          </label>
          <div role="radiogroup" aria-label="Ölçü" className="flex h-12 rounded-xl border border-line bg-card p-1">
            {(
              [
                ["sayi", "Firma sayısı"],
                ["oran", "Sitesi olmayan %"],
              ] as const
            ).map(([k, ad]) => (
              <button
                key={k}
                role="radio"
                aria-checked={olcu === k}
                onClick={() => setOlcu(k)}
                className={cx(
                  "rounded-lg px-4 text-sm font-medium transition-colors",
                  olcu === k ? "bg-ink text-paper" : "text-ink-soft hover:text-ink",
                )}
              >
                {ad}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => sektorSec("")}
            className={cx(
              "rounded-full border px-3 py-1 text-sm transition-colors",
              sek < 0 ? "border-ink bg-ink text-paper" : "border-line text-ink-soft hover:border-ink hover:text-ink",
            )}
          >
            Tümü
          </button>
          {veri &&
            populer.map((i) => (
              <button
                key={i}
                onClick={() => sektorSec(veri.sektorler[i][1])}
                className={cx(
                  "rounded-full border px-3 py-1 text-sm transition-colors",
                  sek === i ? "border-ink bg-ink text-paper" : "border-line text-ink-soft hover:border-ink hover:text-ink",
                )}
              >
                {veri.sektorler[i][1]}
              </button>
            ))}
        </div>

        {/* Başlık rakamı */}
        <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
          <div>
            <Label>{sektorAd ?? "Tüm sektörler"}</Label>
            <p className="mt-2 font-display text-5xl font-bold tracking-tight">{veri ? sayiFmt.format(toplam) : "…"}</p>
            <p className="mt-1 text-ink-soft">işletme, 81 ilde</p>
          </div>
          <div>
            <Label>Web sitesi olmayan</Label>
            <p className="mt-2 font-display text-5xl font-bold tracking-tight">{veri ? `%${yuzde(sitesiz, toplam)}` : "…"}</p>
            <p className="mt-1 text-ink-soft">{veri ? `${sayiFmt.format(sitesiz)} işletme` : ""}</p>
          </div>
          <div>
            <Label>{olcu === "oran" ? "Oran en yüksek" : "En çok"}</Label>
            <p className="mt-2 font-display text-5xl font-bold tracking-tight">{sirali[0]?.ad ?? "…"}</p>
            <p className="mt-1 text-ink-soft">
              {sirali[0] ? (olcu === "oran" ? `%${yuzde(sirali[0].sitesiz, sirali[0].toplam)} sitesiz` : `${sayiFmt.format(sirali[0].toplam)} işletme`) : ""}
            </p>
          </div>
        </div>

        {/* Karo harita */}
        <div ref={kutu} className="relative mt-8 overflow-x-auto rounded-2xl border border-line bg-card p-3 sm:p-5">
          <svg
            viewBox={`0 0 ${KARO_SUTUN * ADIM - (ADIM - KARE)} ${KARO_SATIR * ADIM - (ADIM - KARE)}`}
            className="block w-full min-w-[720px]"
            role="img"
            aria-label={`${baslik}. ${altBaslik}. Tablo görünümü aşağıda.`}
          >
            {iller.map((d) => {
              const k = KARO[d.slug]
              if (!k) return null
              const [col, row, , kisaAd] = k
              const v = deger(d, olcu)
              const s = v === null ? -1 : sinif(v, esik)
              const dolgu = s < 0 ? "var(--color-h-bos)" : `var(--color-h${s})`
              const yazi = s < 0 ? "var(--color-ink-soft)" : `var(--color-ht${s})`
              return (
                <a
                  key={d.slug}
                  href={siparisLinki(d.slug, sektorSlug)}
                  aria-label={`${d.ad}: ${sayiFmt.format(d.toplam)} işletme, %${yuzde(d.sitesiz, d.toplam)} web sitesi olmayan`}
                  onMouseEnter={() => setSecili(d.slug)}
                  onFocus={() => setSecili(d.slug)}
                  onMouseLeave={() => setSecili(null)}
                  onBlur={() => setSecili(null)}
                  className="group outline-none"
                >
                  <rect
                    x={col * ADIM}
                    y={row * ADIM}
                    width={KARE}
                    height={KARE}
                    rx={6}
                    fill={dolgu}
                    className={cx(
                      "transition-[stroke] duration-100",
                      secili === d.slug ? "stroke-ink" : "stroke-transparent",
                      "group-focus-visible:stroke-ink",
                    )}
                    strokeWidth={2}
                  />
                  <text
                    x={col * ADIM + KARE / 2}
                    y={row * ADIM + 20}
                    textAnchor="middle"
                    className="pointer-events-none"
                    style={{ fill: yazi, opacity: 0.85, fontSize: kisaAd.length > 8 ? 8 : 9, fontWeight: 500 }}
                  >
                    {kisaAd}
                  </text>
                  <text
                    x={col * ADIM + KARE / 2}
                    y={row * ADIM + 38}
                    textAnchor="middle"
                    className="pointer-events-none"
                    style={{ fill: yazi, fontSize: 11, fontWeight: 700 }}
                  >
                    {v === null ? "–" : degerYazi(v, olcu)}
                  </text>
                </a>
              )
            })}
          </svg>

          {sec && (
            <div
              className="pointer-events-none absolute z-10 w-60 rounded-xl border border-line bg-paper p-4 text-sm shadow-lg"
              style={{
                left: `min(calc(${((KARO[sec.slug][0] + 1) / KARO_SUTUN) * 100}% + 8px), calc(100% - 16rem))`,
                top: `${(KARO[sec.slug][1] / KARO_SATIR) * 100}%`,
              }}
            >
              <p className="font-semibold text-ink">{sec.ad}</p>
              <p className="mt-1 text-ink">{sayiFmt.format(sec.toplam)} işletme</p>
              <p className="text-ink-soft">
                Web sitesi olmayan: {sec.toplam ? `%${yuzde(sec.sitesiz, sec.toplam)} (${sayiFmt.format(sec.sitesiz)})` : "–"}
              </p>
              {siraNo(sec.slug) > 0 && <p className="text-ink-soft">81 il içinde {siraNo(sec.slug)}.</p>}
              <p className="mt-2 text-xs text-ink-soft">Tıklayın: bu listeyi Excel olarak isteyin</p>
            </div>
          )}

          {/* Lejant */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
            {aralikYazilari(esik, olcu).map((a, i) => (
              <span key={i} className="inline-flex items-center gap-2">
                <span className="inline-block size-3.5 rounded-[4px]" style={{ background: `var(--color-h${i})` }} />
                {a}
              </span>
            ))}
            <span className="inline-flex items-center gap-2">
              <span className="inline-block size-3.5 rounded-[4px]" style={{ background: "var(--color-h-bos)" }} />
              {olcu === "oran" ? `kayıt yok ya da ${ORAN_ESIK}'den az` : "kayıt yok"}
            </span>
          </div>
        </div>

        {/* Paylaş */}
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            disabled={!veri}
            onClick={() =>
              pngIndir({
                baslik,
                alt: altBaslik,
                iller,
                olcu,
                esik,
                ilk5: sirali.slice(0, 5),
                dosya: `turkiye-${sektorSlug ?? "isletme"}-haritasi${olcu === "oran" ? "-sitesiz" : ""}.png`,
              })
            }
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-ink px-5 text-sm font-medium text-paper transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            Görsel indir (PNG)
          </button>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href).then(() => {
                setKopyalandi(true)
                setTimeout(() => setKopyalandi(false), 1800)
              })
            }}
            className="inline-flex h-11 items-center rounded-xl border border-line px-5 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            {kopyalandi ? "Kopyalandı" : "Linki kopyala"}
          </button>
        </div>

        {/* Tablo görünümü */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight">
            {olcu === "oran" ? "Sitesi olmayan oranına göre iller" : "İşletme sayısına göre iller"}
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead className="border-b border-line bg-paper-deep text-ink-soft">
                <tr>
                  <th className="px-4 py-3 font-medium">#</th>
                  <th className="px-4 py-3 font-medium">İl</th>
                  <th className="px-4 py-3 text-right font-medium">İşletme</th>
                  <th className="px-4 py-3 text-right font-medium">Sitesi olmayan</th>
                  <th className="px-4 py-3 font-medium" />
                </tr>
              </thead>
              <tbody>
                {(hepsi ? sirali : sirali.slice(0, 10)).map((d, i) => (
                  <tr key={d.slug} className="border-b border-line last:border-0">
                    <td className="px-4 py-3 font-mono text-ink-soft">{i + 1}</td>
                    <td className="px-4 py-3 font-medium">{d.ad}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{sayiFmt.format(d.toplam)}</td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      %{yuzde(d.sitesiz, d.toplam)} <span className="text-ink-soft">({sayiFmt.format(d.sitesiz)})</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <a href={siparisLinki(d.slug, sektorSlug)} className="text-brand underline-offset-4 hover:underline">
                        Listeyi iste
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {sirali.length > 10 && (
            <button onClick={() => setHepsi(!hepsi)} className="mt-3 text-sm font-medium underline underline-offset-4">
              {hepsi ? "İlk 10'u göster" : `${sirali.length} ilin hepsini göster`}
            </button>
          )}
        </div>

        {/* Satış bağlantısı */}
        <div className="mt-14 rounded-2xl bg-night p-8 text-on-night sm:p-10">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {sektorAd ? `${sektorAd} listesini Excel olarak alın` : "Bu firmaların listesini Excel olarak alın"}
          </h2>
          <p className="mt-3 max-w-2xl text-night-soft">
            Ad, telefon, adres, web sitesi, Google puanı ve Maps linki. İl ve sektör seçin; ücretsiz 20 satırlık örnekle başlayabilirsiniz.
          </p>
          <a
            href={siparisLinki(null, sektorSlug)}
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-xl bg-on-night px-6 font-medium text-night transition-opacity hover:opacity-90"
          >
            Firma Listesi'ne git <Arrow />
          </a>
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-soft">
          Kaynak: Google Haritalar'daki herkese açık işletme kayıtları, il ve ilçe bazında tarandı
          {veri ? ` (${ayYil(veri.olusturma)})` : ""}. Telefonu olmayan kayıtlar sayılmadı. Sağlık, hukuk ve okul öncesi
          eğitim sektörleri haritaya alınmadı; yalnızca birkaç ilde taranmış sektörler (en az {veri?.min_il ?? 60} ilde kaydı olmayanlar) sektör listesinde yok, "Tümü" sayılarına dahil. Sitesi olmayan oranı, {ORAN_ESIK}'den az işletmesi olan illerde gösterilmez.
        </p>
      </Container>
    </>
  )
}

mount(
  <Layout>
    <Harita />
  </Layout>,
)
