/* Tarayıcıda Excel (.xlsx) ve CSV okuma; dosya hiçbir yere gönderilmez.
   .xlsx bir zip arşividir: merkez dizinden dosyaları bulur, "deflate-raw"
   akışıyla açar, ilk sayfayı ve paylaşılan metinleri DOMParser ile okuruz.
   Dış kütüphane yok. */

export type Tablo = string[][]

const u16 = (b: DataView, o: number) => b.getUint16(o, true)
const u32 = (b: DataView, o: number) => b.getUint32(o, true)

async function zipAc(buf: ArrayBuffer): Promise<Map<string, () => Promise<string>>> {
  const dv = new DataView(buf)
  let eocd = -1
  for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65557); i--) {
    if (u32(dv, i) === 0x06054b50) {
      eocd = i
      break
    }
  }
  if (eocd < 0) throw new Error("Dosya okunamadı: geçerli bir Excel dosyası değil.")
  const adet = u16(dv, eocd + 10)
  let p = u32(dv, eocd + 16)
  const dosyalar = new Map<string, () => Promise<string>>()
  const dec = new TextDecoder("utf-8")
  for (let n = 0; n < adet; n++) {
    if (u32(dv, p) !== 0x02014b50) break
    const yontem = u16(dv, p + 10)
    const boyut = u32(dv, p + 20)
    const adUz = u16(dv, p + 28)
    const ekUz = u16(dv, p + 30)
    const notUz = u16(dv, p + 32)
    const yerel = u32(dv, p + 42)
    const ad = dec.decode(new Uint8Array(buf, p + 46, adUz))
    p += 46 + adUz + ekUz + notUz
    dosyalar.set(ad, async () => {
      const bas = yerel + 30 + u16(dv, yerel + 26) + u16(dv, yerel + 28)
      const veri = new Uint8Array(buf, bas, boyut)
      if (yontem === 0) return dec.decode(veri)
      if (yontem !== 8) throw new Error("Desteklenmeyen sıkıştırma.")
      const akis = new Blob([veri]).stream().pipeThrough(new DecompressionStream("deflate-raw"))
      return await new Response(akis).text()
    })
  }
  return dosyalar
}

function sutunNo(ref: string): number {
  let n = 0
  for (const ch of ref) {
    const c = ch.charCodeAt(0)
    if (c < 65 || c > 90) break
    n = n * 26 + (c - 64)
  }
  return n - 1
}

const xml = (s: string) => new DOMParser().parseFromString(s, "application/xml")
const tumMetin = (el: Element) =>
  Array.from(el.getElementsByTagName("t"))
    .map((t) => t.textContent ?? "")
    .join("")

export async function xlsxOku(buf: ArrayBuffer): Promise<Tablo> {
  const z = await zipAc(buf)
  const oku = async (ad: string) => (z.has(ad) ? await z.get(ad)!() : null)

  // İlk sayfanın dosya yolu: workbook.xml → ilişki kimliği → hedef
  let sayfaYolu = "xl/worksheets/sheet1.xml"
  const wb = await oku("xl/workbook.xml")
  const rels = await oku("xl/_rels/workbook.xml.rels")
  if (wb && rels) {
    const ilk = xml(wb).getElementsByTagName("sheet")[0]
    const rid = ilk?.getAttribute("r:id") ?? ilk?.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id")
    const rel = Array.from(xml(rels).getElementsByTagName("Relationship")).find((r) => r.getAttribute("Id") === rid)
    const hedef = rel?.getAttribute("Target")
    if (hedef) sayfaYolu = hedef.startsWith("/") ? hedef.slice(1) : `xl/${hedef.replace(/^\.\//, "")}`
  }

  const ssXml = await oku("xl/sharedStrings.xml")
  const ortak = ssXml ? Array.from(xml(ssXml).getElementsByTagName("si")).map(tumMetin) : []

  const sayfa = await oku(sayfaYolu)
  if (!sayfa) throw new Error("Excel dosyasında sayfa bulunamadı.")
  const satirlar: Tablo = []
  for (const row of Array.from(xml(sayfa).getElementsByTagName("row"))) {
    const satir: string[] = []
    let sira = 0
    for (const c of Array.from(row.getElementsByTagName("c"))) {
      const ref = c.getAttribute("r")
      const i = ref ? sutunNo(ref) : sira
      sira = i + 1
      const tur = c.getAttribute("t")
      const v = c.getElementsByTagName("v")[0]?.textContent ?? ""
      let deger = v
      if (tur === "s") deger = ortak[Number(v)] ?? ""
      else if (tur === "inlineStr") deger = tumMetin(c)
      while (satir.length < i) satir.push("")
      satir[i] = deger
    }
    satirlar.push(satir)
  }
  return satirlar
}

export function csvOku(metin: string): Tablo {
  metin = metin.replace(/^﻿/, "")
  const nl = metin.indexOf("\n")
  const ilk = nl < 0 ? metin : metin.slice(0, nl)
  const ayrac = [";", ",", "\t"].sort((a, b) => ilk.split(b).length - ilk.split(a).length)[0]
  const out: Tablo = []
  let satir: string[] = []
  let hucre = ""
  let tirnak = false
  for (let i = 0; i < metin.length; i++) {
    const ch = metin[i]
    if (tirnak) {
      if (ch === '"') {
        if (metin[i + 1] === '"') {
          hucre += '"'
          i++
        } else tirnak = false
      } else hucre += ch
    } else if (ch === '"') tirnak = true
    else if (ch === ayrac) {
      satir.push(hucre)
      hucre = ""
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && metin[i + 1] === "\n") i++
      satir.push(hucre)
      out.push(satir)
      satir = []
      hucre = ""
    } else hucre += ch
  }
  if (hucre || satir.length) {
    satir.push(hucre)
    out.push(satir)
  }
  return out
}

export async function dosyaOku(f: File): Promise<Tablo> {
  const ad = f.name.toLowerCase()
  if (ad.endsWith(".xlsx")) return xlsxOku(await f.arrayBuffer())
  if (ad.endsWith(".xls")) throw new Error("Eski .xls biçimi desteklenmiyor. Dosyayı Excel'de .xlsx olarak kaydedin.")
  const buf = await f.arrayBuffer()
  let metin = new TextDecoder("utf-8").decode(buf)
  // Türkçe Windows'ta kaydedilmiş CSV'ler genellikle windows-1254'tür
  if (metin.includes("�")) metin = new TextDecoder("windows-1254").decode(buf)
  return csvOku(metin)
}

/** Tablo → CSV (Excel'in Türkçe ayarı için ; ayraçlı, UTF-8 BOM'lu) */
export function csvYaz(t: Tablo): string {
  const kac = (s: string) => (/[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s)
  return "﻿" + t.map((r) => r.map(kac).join(";")).join("\r\n")
}
