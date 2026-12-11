import { access, mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises"
import { join, resolve } from "node:path"
import { createServer, type Plugin } from "vite"

/**
 * İl / sektör SEO sayfaları: build bittikten sonra data/seo/listeler.json'dan
 * /liste/ altındaki sayfaları statik HTML olarak üretir ve sitemap-liste.xml yazar.
 *
 * Sayfalar src/seo/ içindeki React bileşenleriyle çizilir (renderToString);
 * böylece içerik JavaScript'siz de HTML'de hazır olur. Şablon, build'in
 * liste/index.html çıktısıdır (CSS ve JS bağlantıları onda).
 *
 * maxSayfa: kaç il+sektör sayfası üretileceği (her ilden en büyük 5, kalanı Türkiye geneli en büyükler).
 * İl ve sektör genel sayfaları bu sınırın dışında, her zaman üretilir.
 *
 * Aynı adımda /rehber/ yazıları da (src/rehber/) HTML olarak üretilir.
 */
export function seoSayfalari({ maxSayfa }: { maxSayfa: number }): Plugin {
  let root = ""
  let outDir = ""
  return {
    name: "kheshig:seo-sayfalari",
    apply: "build",
    configResolved(c) {
      root = c.root
      outDir = resolve(c.root, c.build.outDir)
    },
    async closeBundle() {
      const t0 = Date.now()
      const veriYolu = join(root, "data/seo/listeler.json")
      const veri = JSON.parse(await readFile(veriYolu, "utf8"))
      const template = await readFile(join(outDir, "liste/index.html"), "utf8")

      // TSX bileşenlerini Node'da çalıştırmak için geçici bir Vite sunucusu
      const server = await createServer({
        root,
        configFile: join(root, "vite.config.ts"),
        server: { middlewareMode: true, hmr: false, ws: false },
        appType: "custom",
        logLevel: "error",
      })
      let sayfalar: Array<{ path: string }> = []
      let rehberSayisi = 0
      try {
        const mod = await server.ssrLoadModule("/src/seo/render.tsx")
        sayfalar = mod.buildPages(veri, { maxSayfa })
        for (const p of sayfalar) {
          const dir = join(outDir, p.path)
          await mkdir(dir, { recursive: true })
          await writeFile(join(dir, "index.html"), mod.renderPage(p, template, await ogGorsel(outDir, p.path)))
        }
        // Rehber yazıları (src/rehber/): aynı yöntemle, kendi şablonuyla
        const rehberSablon = await readFile(join(outDir, "rehber/index.html"), "utf8")
        const rehber = await server.ssrLoadModule("/src/rehber/render.tsx")
        for (const p of rehber.buildRehber() as Array<{ path: string }>) {
          const dir = join(outDir, p.path)
          await mkdir(dir, { recursive: true })
          await writeFile(join(dir, "index.html"), rehber.renderRehber(p, rehberSablon))
          rehberSayisi++
        }
      } finally {
        await server.close()
      }

      const bugun = new Date().toISOString().slice(0, 10)
      const urls = sayfalar
        .map((p) => `  <url><loc>https://kheshig.studio${p.path}</loc><lastmod>${bugun}</lastmod></url>`)
        .join("\n")
      await writeFile(
        join(outDir, "sitemap-liste.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )

      const boyut = await klasorBoyutu(join(outDir, "liste"))
      console.log(`  ✓ ${sayfalar.length} SEO sayfası · ${(boyut / 1024 / 1024).toFixed(1)} MB · ${Date.now() - t0} ms · ${rehberSayisi} rehber sayfası`)
    },
  }
}

/**
 * Sayfanın paylaşım görseli (scripts/og_uret.py üretir, public/og/liste/ altında):
 * /liste/antalya/ic-mimar/ → /og/liste/antalya/ic-mimar.jpg. Yoksa undefined, sayfa genel görseli kullanır.
 */
async function ogGorsel(outDir: string, path: string): Promise<string | undefined> {
  const parca = path.replace(/^\/liste\//, "").replace(/\/$/, "")
  if (!parca || parca.startsWith("sektor/")) return undefined
  const rel = `/og/liste/${parca}.jpg`
  try {
    await access(join(outDir, rel))
    return rel
  } catch {
    return undefined
  }
}

async function klasorBoyutu(dir: string): Promise<number> {
  let n = 0
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    n += e.isDirectory() ? await klasorBoyutu(p) : (await stat(p)).size
  }
  return n
}
