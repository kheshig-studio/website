import { useEffect, useMemo, useState } from "react"
import { mount } from "@/site/mount"
import { Layout } from "@/site/Layout"
import { Arrow, Container, Label, PageHeader, cx } from "@/site/ui"
import { csvYaz, dosyaOku, type Tablo } from "@/site/tablo-oku"

/* Excel → WhatsApp: listedeki her satır için hazır mesajlı wa.me linki.
   Dosya tarayıcıda okunur, hiçbir yere gönderilmez. "Açıldı" işaretleri
   yalnızca bu tarayıcının localStorage'ında tutulur. */

const ACILDI_ANAHTAR = "wa-acildi"
const SABLON_ANAHTAR = "wa-sablon"

type Tel = { no: string; cep: boolean; yazi: string }

/** Türkiye numaralarını 90XXXXXXXXXX biçimine çevirir; yurt dışı numaraları olduğu gibi bırakır. */
function telCoz(ham: string): Tel | null {
  let d = ham.replace(/\D/g, "")
  if (d.startsWith("00")) d = d.slice(2)
  let yerel: string | null = null
  if (d.length === 12 && d.startsWith("90")) yerel = d.slice(2)
  else if (d.length === 11 && d.startsWith("0")) yerel = d.slice(1)
  else if (d.length === 10 && !d.startsWith("0")) yerel = d
  if (yerel) {
    const yazi = `0${yerel.slice(0, 3)} ${yerel.slice(3, 6)} ${yerel.slice(6, 8)} ${yerel.slice(8)}`
    return { no: `90${yerel}`, cep: yerel.startsWith("5"), yazi }
  }
  if (d.length >= 11 && d.length <= 15 && !ham.trim().startsWith("0")) return { no: d, cep: true, yazi: `+${d}` }
  return null
}

const TEL_BASLIK = /tel|phone|gsm|cep|mobil|numara/i
const AD_BASLIK = /firma|işletme|isletme|unvan|ünvan|company|business|^ad$|^adı$|^isim$|^name$/i

function baslikSatiri(t: Tablo): number {
  for (let i = 0; i < Math.min(10, t.length); i++) if (t[i].some((h) => TEL_BASLIK.test(h))) return i
  return 0
}

function sablonDoldur(sablon: string, basliklar: string[], satir: string[]) {
  return sablon.replace(/\{([^{}]+)\}/g, (tam, ad: string) => {
    const i = basliklar.findIndex((b) => b.trim().toLocaleLowerCase("tr") === ad.trim().toLocaleLowerCase("tr"))
    return i < 0 ? tam : (satir[i] ?? "").trim()
  })
}

function acildiOku(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(ACILDI_ANAHTAR) ?? "[]") as string[])
  } catch {
    return new Set()
  }
}

const field =
  "w-full rounded-xl border border-line bg-card px-4 text-[16px] text-ink placeholder:text-ink-soft/60 focus:border-ink focus:outline-none"

function Arac() {
  const [dosyaAdi, setDosyaAdi] = useState("")
  const [tablo, setTablo] = useState<Tablo | null>(null)
  const [hata, setHata] = useState("")
  const [basSatir, setBasSatir] = useState(0)
  const [telSut, setTelSut] = useState(0)
  const [adSut, setAdSut] = useState(0)
  const [sadeceCep, setSadeceCep] = useState(false)
  const [sablon, setSablon] = useState("")
  const [acildi, setAcildi] = useState<Set<string>>(() => new Set())
  const [goster, setGoster] = useState(200)
  const [surukle, setSurukle] = useState(false)

  useEffect(() => {
    setAcildi(acildiOku())
  }, [])

  useEffect(() => {
    if (sablon) localStorage.setItem(SABLON_ANAHTAR, sablon)
  }, [sablon])

  const yukle = async (f: File | undefined) => {
    if (!f) return
    setHata("")
    try {
      const t = (await dosyaOku(f)).filter((r) => r.some((h) => h.trim()))
      if (!t.length) throw new Error("Dosyada satır bulunamadı.")
      const bs = baslikSatiri(t)
      const b = t[bs]
      let ts = b.findIndex((h) => TEL_BASLIK.test(h))
      if (ts < 0) {
        // Başlık yoksa: en çok telefon benzeri değer içeren sütun
        const say = b.map((_, i) => t.slice(bs, bs + 50).filter((r) => telCoz(r[i] ?? "")).length)
        ts = say.indexOf(Math.max(...say))
      }
      const as = Math.max(0, b.findIndex((h, i) => i !== ts && AD_BASLIK.test(h.trim())))
      setTablo(t)
      setDosyaAdi(f.name)
      setBasSatir(bs)
      setTelSut(ts)
      setAdSut(as)
      setGoster(200)
      const kayitli = localStorage.getItem(SABLON_ANAHTAR)
      setSablon(kayitli || `Merhaba {${b[as] || "Firma"}},\n\n`)
    } catch (e) {
      setTablo(null)
      setHata(e instanceof Error ? e.message : "Dosya okunamadı.")
    }
  }

  const basliklar = tablo ? tablo[basSatir].map((h, i) => h.trim() || `Sütun ${i + 1}`) : []

  const satirlar = useMemo(() => {
    if (!tablo) return []
    const gorulen = new Set<string>()
    const out: Array<{ ad: string; tel: Tel; satir: string[]; tekrar: boolean }> = []
    for (const r of tablo.slice(basSatir + 1)) {
      const tel = telCoz(r[telSut] ?? "")
      if (!tel) continue
      if (sadeceCep && !tel.cep) continue
      const tekrar = gorulen.has(tel.no)
      gorulen.add(tel.no)
      out.push({ ad: (r[adSut] ?? "").trim(), tel, satir: r, tekrar })
    }
    return out
  }, [tablo, basSatir, telSut, adSut, sadeceCep])

  const telsiz = tablo ? tablo.slice(basSatir + 1).filter((r) => !telCoz(r[telSut] ?? "")).length : 0
  const cepSay = satirlar.filter((s) => s.tel.cep).length
  const benzersiz = satirlar.filter((s) => !s.tekrar)
  const acilanSay = benzersiz.filter((s) => acildi.has(s.tel.no)).length

  const link = (s: (typeof satirlar)[number]) =>
    `https://wa.me/${s.tel.no}?text=${encodeURIComponent(sablonDoldur(sablon, basliklar, s.satir).trim())}`

  const isaretle = (no: string) => {
    setAcildi((eski) => {
      const yeni = new Set(eski)
      yeni.add(no)
      localStorage.setItem(ACILDI_ANAHTAR, JSON.stringify([...yeni]))
      return yeni
    })
  }

  const siradaki = benzersiz.find((s) => !acildi.has(s.tel.no))

  const indir = () => {
    if (!tablo) return
    const out: Tablo = [[...basliklar, "WhatsApp linki"]]
    for (const s of benzersiz) out.push([...basliklar.map((_, i) => s.satir[i] ?? ""), link(s)])
    const a = document.createElement("a")
    a.href = URL.createObjectURL(new Blob([csvYaz(out)], { type: "text/csv;charset=utf-8" }))
    a.download = dosyaAdi.replace(/\.(xlsx|csv|txt)$/i, "") + "-whatsapp.csv"
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const ilkOrnek = benzersiz[0]

  return (
    <>
      <PageHeader
        label="Ücretsiz araç"
        title="Excel'den WhatsApp mesajı"
        intro="Müşteri ya da firma listenizi yükleyin; her satır için kendi adıyla hazırlanmış mesajı tek tıkla WhatsApp'ta açın. Dosyanız bilgisayarınızdan çıkmaz, her şey tarayıcıda çalışır."
      />
      <Container className="py-10 sm:py-14">
        {/* 1. Dosya */}
        <section>
          <Label>1 · Liste</Label>
          <label
            onDragOver={(e) => {
              e.preventDefault()
              setSurukle(true)
            }}
            onDragLeave={() => setSurukle(false)}
            onDrop={(e) => {
              e.preventDefault()
              setSurukle(false)
              yukle(e.dataTransfer.files[0])
            }}
            className={cx(
              "mt-3 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors",
              surukle ? "border-ink bg-paper-deep" : "border-line bg-card hover:border-ink",
            )}
          >
            <input type="file" accept=".xlsx,.csv,.txt" className="sr-only" onChange={(e) => yukle(e.target.files?.[0])} />
            <span className="text-lg font-medium">{dosyaAdi || "Excel ya da CSV dosyasını buraya bırakın"}</span>
            <span className="mt-1 text-sm text-ink-soft">
              {tablo
                ? `${satirlar.length} numara bulundu${cepSay !== satirlar.length ? ` (${cepSay} cep)` : ""}${telsiz ? ` · ${telsiz} satırda numara yok` : ""} · değiştirmek için tıklayın`
                : "ya da tıklayıp seçin · .xlsx, .csv"}
            </span>
          </label>
          {hata && (
            <p role="alert" className="mt-3 text-sm font-medium text-brand">
              {hata}
            </p>
          )}
        </section>

        {tablo && (
          <>
            {/* 2. Sütunlar */}
            <section className="mt-10">
              <Label>2 · Sütunlar</Label>
              <div className="mt-3 flex flex-wrap items-end gap-4">
                <label className="flex min-w-[12rem] flex-col gap-2">
                  <span className="text-sm text-ink-soft">Telefon sütunu</span>
                  <select value={telSut} onChange={(e) => setTelSut(Number(e.target.value))} className={cx(field, "h-12")}>
                    {basliklar.map((b, i) => (
                      <option key={i} value={i}>
                        {b}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex min-w-[12rem] flex-col gap-2">
                  <span className="text-sm text-ink-soft">Ad sütunu</span>
                  <select value={adSut} onChange={(e) => setAdSut(Number(e.target.value))} className={cx(field, "h-12")}>
                    {basliklar.map((b, i) => (
                      <option key={i} value={i}>
                        {b}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex h-12 items-center gap-2 text-sm">
                  <input type="checkbox" checked={sadeceCep} onChange={(e) => setSadeceCep(e.target.checked)} className="size-4 accent-ink" />
                  Yalnızca cep telefonları (05…)
                </label>
              </div>
            </section>

            {/* 3. Mesaj */}
            <section className="mt-10 grid gap-6 lg:grid-cols-2">
              <div>
                <Label>3 · Mesaj</Label>
                <textarea
                  value={sablon}
                  onChange={(e) => setSablon(e.target.value)}
                  rows={7}
                  className={cx(field, "mt-3 py-3 leading-relaxed")}
                />
                <p className="mt-2 text-sm text-ink-soft">Sütun eklemek için tıklayın; her satırda o satırın değeriyle değişir:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {basliklar.map((b, i) => (
                    <button
                      key={i}
                      onClick={() => setSablon((s) => `${s}{${b}}`)}
                      className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink-soft transition-colors hover:border-ink hover:text-ink"
                    >
                      {`{${b}}`}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label>Önizleme{ilkOrnek ? ` · ${ilkOrnek.ad || ilkOrnek.tel.yazi}` : ""}</Label>
                <div className="mt-3 min-h-[11rem] whitespace-pre-wrap rounded-2xl rounded-tl-sm bg-[#d9fdd3] p-4 text-[15px] leading-relaxed text-[#111b21]">
                  {ilkOrnek ? sablonDoldur(sablon, basliklar, ilkOrnek.satir).trim() || "…" : "Listede numara yok."}
                </div>
              </div>
            </section>

            {/* 4. Gönder */}
            <section className="mt-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <Label>4 · Gönder</Label>
                  <p className="mt-2 text-ink-soft">
                    {acilanSay} / {benzersiz.length} açıldı
                    {satirlar.length !== benzersiz.length && ` · ${satirlar.length - benzersiz.length} tekrar eden numara atlandı`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {siradaki && (
                    <a
                      href={link(siradaki)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => isaretle(siradaki.tel.no)}
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#1f7a4d] px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
                    >
                      Sıradakini aç: {siradaki.ad || siradaki.tel.yazi}
                    </a>
                  )}
                  <button
                    onClick={indir}
                    className="inline-flex h-11 items-center rounded-xl border border-line px-5 text-sm font-medium transition-colors hover:border-ink"
                  >
                    Linkli listeyi indir (CSV)
                  </button>
                  {acilanSay > 0 && (
                    <button
                      onClick={() => {
                        localStorage.removeItem(ACILDI_ANAHTAR)
                        setAcildi(new Set())
                      }}
                      className="inline-flex h-11 items-center rounded-xl px-3 text-sm text-ink-soft underline-offset-4 hover:underline"
                    >
                      İşaretleri sıfırla
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[36rem] text-left text-sm">
                  <thead className="border-b border-line bg-paper-deep text-ink-soft">
                    <tr>
                      <th className="px-4 py-3 font-medium">#</th>
                      <th className="px-4 py-3 font-medium">{basliklar[adSut]}</th>
                      <th className="px-4 py-3 font-medium">Telefon</th>
                      <th className="px-4 py-3 font-medium" />
                    </tr>
                  </thead>
                  <tbody>
                    {satirlar.slice(0, goster).map((s, i) => {
                      const acik = acildi.has(s.tel.no)
                      return (
                        <tr key={i} className={cx("border-b border-line last:border-0", (acik || s.tekrar) && "text-ink-soft")}>
                          <td className="px-4 py-2.5 font-mono text-ink-soft">{i + 1}</td>
                          <td className="px-4 py-2.5">{s.ad || "–"}</td>
                          <td className="px-4 py-2.5 tabular-nums">
                            {s.tel.yazi}
                            {!s.tel.cep && <span className="ml-2 text-xs text-ink-soft">sabit hat</span>}
                          </td>
                          <td className="px-4 py-2.5 text-right">
                            {s.tekrar ? (
                              <span className="text-xs">tekrar</span>
                            ) : (
                              <a
                                href={link(s)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => isaretle(s.tel.no)}
                                className={cx(
                                  "inline-flex h-9 items-center rounded-lg px-3 font-medium transition-colors",
                                  acik ? "text-ink-soft hover:text-ink" : "bg-[#1f7a4d] text-white hover:opacity-90",
                                )}
                              >
                                {acik ? "✓ Açıldı" : "WhatsApp'ta aç"}
                              </a>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              {satirlar.length > goster && (
                <button onClick={() => setGoster((g) => g + 500)} className="mt-3 text-sm font-medium underline underline-offset-4">
                  {Math.min(500, satirlar.length - goster)} satır daha göster ({satirlar.length - goster} kaldı)
                </button>
              )}
              <p className="mt-4 text-sm text-ink-soft">
                Sabit hatlarda WhatsApp çoğunlukla yoktur; WhatsApp numarayı bulamazsa bunu size söyler. Mesaj siz "Gönder"e basmadan
                gitmez.
              </p>
            </section>
          </>
        )}

        {/* Bilgi */}
        <section className="mt-14 grid gap-6 border-t border-line pt-10 md:grid-cols-3">
          <div>
            <h2 className="font-semibold">Dosyanız sizde kalır</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Excel tarayıcınızda okunur; sunucuya yüklenmez. "Açıldı" işaretleri yalnızca bu tarayıcıda saklanır.
            </p>
          </div>
          <div>
            <h2 className="font-semibold">Hangi dosyalar çalışır?</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              .xlsx ve .csv. İlk sayfa okunur; başlık satırında "Telefon" yazan sütun otomatik seçilir. Numaralar 0532…, +90 532… ya
              da 532… biçiminde olabilir.
            </p>
          </div>
          <div>
            <h2 className="font-semibold">Toplu mesaj kuralları</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Tanımadığınız kişilere ticari mesaj göndermeden önce kurallara bakın; WhatsApp da çok sayıda istenmeyen mesaj atan
              numaraları kısıtlar.{" "}
              <a href="/rehber/firma-listesi-kvkk/" className="text-brand underline underline-offset-4">
                Rehber: KVKK ve ticari ileti
              </a>
            </p>
          </div>
        </section>

        <div className="mt-14 rounded-2xl bg-night p-8 text-on-night sm:p-10">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Elinizde liste yok mu?</h2>
          <p className="mt-3 max-w-2xl text-night-soft">
            İl ve sektör seçin; telefonlu firma listesini Excel olarak alın. Bu araçla doğrudan çalışır. 20 satırlık örnek ücretsiz.
          </p>
          <a
            href="/firma-listesi/"
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-xl bg-on-night px-6 font-medium text-night transition-opacity hover:opacity-90"
          >
            Firma Listesi <Arrow />
          </a>
        </div>
      </Container>
    </>
  )
}

mount(
  <Layout>
    <Arac />
  </Layout>,
)
