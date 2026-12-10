/* İl / sektör SEO sayfalarının veri modeli.
   Build sırasında (Node) data/seo/listeler.json'dan sayfa listesi çıkarılır;
   her sayfanın verisi HTML'e gömülür, tarayıcı aynı veriyle aynı sayfayı çizer. */

export type Ilce = { ad: string; adet: number }

export type Kombinasyon = {
  il: string
  il_slug: string
  sektor: string
  sektor_slug: string
  toplam: number
  sitesiz: number
  ilceler: Ilce[]
  guncelleme: string
}

export type ListeVerisi = {
  olusturma: string
  esik: number
  iller: Array<{ il: string; il_slug: string; toplam: number; sitesiz: number }>
  sektorler: Array<{ sektor: string; sektor_slug: string; toplam: number; sitesiz: number }>
  kombinasyonlar: Kombinasyon[]
}

/** Sayfadaki bir link satırı: sayfası varsa href dolu. */
export type Satir = { ad: string; slug: string; toplam: number; sitesiz: number; href?: string }

export type KombiSayfa = {
  kind: "kombi"
  k: Kombinasyon
  /** Bu sektörün Türkiye toplamı ve bu ilin 81 il içindeki sırası */
  turkiye: number
  sira: number
  ilSayisi: number
  ilHref: string
  sektorHref?: string
  ayniIl: Satir[]
  ayniSektor: Satir[]
}

export type IlSayfa = { kind: "il"; il: string; slug: string; toplam: number; sitesiz: number; sektorler: Satir[]; guncelleme: string }
export type SektorSayfa = { kind: "sektor"; sektor: string; slug: string; toplam: number; sitesiz: number; iller: Satir[]; guncelleme: string }
export type DizinSayfa = { kind: "dizin"; toplam: number; iller: Satir[]; sektorler: Satir[]; guncelleme: string }

export type SayfaVerisi = KombiSayfa | IlSayfa | SektorSayfa | DizinSayfa

export type Sayfa = { path: string; data: SayfaVerisi }

export const KOK = "/liste/"
export const ilPath = (il: string) => `${KOK}${il}/`
export const kombiPath = (il: string, sektor: string) => `${KOK}${il}/${sektor}/`
export const sektorPath = (sektor: string) => `${KOK}sektor/${sektor}/`

/** Sektör sayfası için en az bu kadar firma ve en az bir 20+ kombinasyon gerekir. */
const SEKTOR_ESIK = 100
const LINK_SAYISI = 12

/** Her ilden en az bu kadar il+sektör sayfası (o ilde 20+ firmalı kombinasyon varsa). */
const IL_BASI = 5

/**
 * Hangi il+sektör kombinasyonlarının sayfası olacağı: önce her ilin en büyük IL_BASI
 * kombinasyonu (81 il × 5 = en fazla 405), kalan yer maxSayfa'ya kadar Türkiye genelinde
 * firma sayısı en büyük olanlarla dolar. maxSayfa il kotasından küçükse kota yine korunur.
 * Sonuç büyükten küçüğe sıralıdır.
 */
function kombiSec(hepsi: Kombinasyon[], max: number): Kombinasyon[] {
  const sayac = new Map<string, number>()
  const secilen = new Set<Kombinasyon>()
  // hepsi büyükten küçüğe sıralı: her ilin ilk IL_BASI tanesi o ilin en büyükleri
  for (const k of hepsi) {
    const n = sayac.get(k.il_slug) ?? 0
    if (n < IL_BASI) {
      secilen.add(k)
      sayac.set(k.il_slug, n + 1)
    }
  }
  for (const k of hepsi) {
    if (secilen.size >= max) break
    secilen.add(k)
  }
  return hepsi.filter((k) => secilen.has(k))
}

export function buildPages(v: ListeVerisi, opts: { maxSayfa: number }): Sayfa[] {
  const ay = v.kombinasyonlar.reduce((m, k) => (k.guncelleme > m ? k.guncelleme : m), "")

  const secilen = kombiSec(v.kombinasyonlar, opts.maxSayfa)
  const kombiVar = new Set(secilen.map((k) => `${k.il_slug}/${k.sektor_slug}`))

  const ilKombi = new Map<string, Kombinasyon[]>()
  const sektorKombi = new Map<string, Kombinasyon[]>()
  for (const k of v.kombinasyonlar) {
    if (!ilKombi.has(k.il_slug)) ilKombi.set(k.il_slug, [])
    if (!sektorKombi.has(k.sektor_slug)) sektorKombi.set(k.sektor_slug, [])
    ilKombi.get(k.il_slug)!.push(k)
    sektorKombi.get(k.sektor_slug)!.push(k)
  }

  const sektorSayfasiVar = new Set(
    v.sektorler.filter((s) => s.toplam >= SEKTOR_ESIK && sektorKombi.has(s.sektor_slug)).map((s) => s.sektor_slug),
  )
  const sektorTop = new Map(v.sektorler.map((s) => [s.sektor_slug, s]))

  const sayfalar: Sayfa[] = []

  for (const k of secilen) {
    const sek = sektorKombi.get(k.sektor_slug)!
    const sira = sek.findIndex((x) => x.il_slug === k.il_slug) + 1
    const ayniIl = (ilKombi.get(k.il_slug) ?? [])
      .filter((x) => x.sektor_slug !== k.sektor_slug)
      .map((x) => ({
        ad: x.sektor,
        slug: x.sektor_slug,
        toplam: x.toplam,
        sitesiz: x.sitesiz,
        href: kombiVar.has(`${x.il_slug}/${x.sektor_slug}`) ? kombiPath(x.il_slug, x.sektor_slug) : undefined,
      }))
      .sort((a, b) => Number(!!b.href) - Number(!!a.href) || b.toplam - a.toplam)
      .slice(0, LINK_SAYISI)
    const ayniSektor = sek
      .filter((x) => x.il_slug !== k.il_slug)
      .map((x) => ({
        ad: x.il,
        slug: x.il_slug,
        toplam: x.toplam,
        sitesiz: x.sitesiz,
        href: kombiVar.has(`${x.il_slug}/${x.sektor_slug}`) ? kombiPath(x.il_slug, x.sektor_slug) : ilPath(x.il_slug),
      }))
      .slice(0, LINK_SAYISI)
    sayfalar.push({
      path: kombiPath(k.il_slug, k.sektor_slug),
      data: {
        kind: "kombi",
        k,
        turkiye: sektorTop.get(k.sektor_slug)?.toplam ?? k.toplam,
        sira,
        ilSayisi: sek.length,
        ilHref: ilPath(k.il_slug),
        sektorHref: sektorSayfasiVar.has(k.sektor_slug) ? sektorPath(k.sektor_slug) : undefined,
        ayniIl,
        ayniSektor,
      },
    })
  }

  for (const il of v.iller) {
    const sektorler = (ilKombi.get(il.il_slug) ?? []).map((x) => ({
      ad: x.sektor,
      slug: x.sektor_slug,
      toplam: x.toplam,
      sitesiz: x.sitesiz,
      href: kombiVar.has(`${x.il_slug}/${x.sektor_slug}`)
        ? kombiPath(x.il_slug, x.sektor_slug)
        : sektorSayfasiVar.has(x.sektor_slug)
          ? sektorPath(x.sektor_slug)
          : undefined,
    }))
    if (!sektorler.length) continue
    sayfalar.push({
      path: ilPath(il.il_slug),
      data: { kind: "il", il: il.il, slug: il.il_slug, toplam: il.toplam, sitesiz: il.sitesiz, sektorler, guncelleme: ay },
    })
  }

  for (const s of v.sektorler) {
    if (!sektorSayfasiVar.has(s.sektor_slug)) continue
    const iller = sektorKombi.get(s.sektor_slug)!.map((x) => ({
      ad: x.il,
      slug: x.il_slug,
      toplam: x.toplam,
      sitesiz: x.sitesiz,
      href: kombiVar.has(`${x.il_slug}/${x.sektor_slug}`) ? kombiPath(x.il_slug, x.sektor_slug) : ilPath(x.il_slug),
    }))
    sayfalar.push({
      path: sektorPath(s.sektor_slug),
      data: { kind: "sektor", sektor: s.sektor, slug: s.sektor_slug, toplam: s.toplam, sitesiz: s.sitesiz, iller, guncelleme: ay },
    })
  }

  const ilVar = new Set(sayfalar.filter((p) => p.data.kind === "il").map((p) => (p.data as IlSayfa).slug))
  sayfalar.push({
    path: KOK,
    data: {
      kind: "dizin",
      toplam: v.iller.reduce((n, i) => n + i.toplam, 0),
      iller: v.iller
        .filter((i) => ilVar.has(i.il_slug))
        .map((i) => ({ ad: i.il, slug: i.il_slug, toplam: i.toplam, sitesiz: i.sitesiz, href: ilPath(i.il_slug) })),
      sektorler: v.sektorler
        .filter((s) => sektorSayfasiVar.has(s.sektor_slug))
        .map((s) => ({ ad: s.sektor, slug: s.sektor_slug, toplam: s.toplam, sitesiz: s.sitesiz, href: sektorPath(s.sektor_slug) })),
      guncelleme: ay,
    },
  })

  return sayfalar
}
