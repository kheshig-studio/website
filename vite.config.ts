import { readFile } from "node:fs/promises"
import { fileURLToPath, URL } from "node:url"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, minify, transformWithOxc, type Plugin } from "vite"
import { seoSayfalari } from "./seo-sayfalari.ts"
import { SSS_EN, SSS_TR, sssJsonLd } from "./src/site/sss.ts"

const page = (p: string) => fileURLToPath(new URL(p, import.meta.url))

/**
 * Cloudflare Web Analytics (çerezsiz ziyaretçi istatistiği).
 * Cloudflare → Analytics & Logs → Web Analytics → kheshig.studio → JS snippet içindeki
 * "token" değerini buraya yaz. Boşken siteye hiçbir kod eklenmez. Token gizli değildir.
 */
const CF_ANALYTICS_TOKEN = "be936be3ab22435ab141f550d046e771"

function analytics(): Plugin {
  return {
    name: "kheshig:analytics",
    apply: "build",
    transformIndexHtml() {
      if (!CF_ANALYTICS_TOKEN) return []
      return [
        {
          tag: "script",
          attrs: {
            defer: true,
            src: "https://static.cloudflareinsights.com/beacon.min.js",
            "data-cf-beacon": JSON.stringify({ token: CF_ANALYTICS_TOKEN }),
          },
          injectTo: "body",
        },
      ]
    },
  }
}

/**
 * Gece modu: kaydedilmiş tema seçimini sayfa çizilmeden önce <html data-theme>'e yazar,
 * böylece gece modunda açılışta beyaz ekran parlaması olmaz. Tüm sayfalara eklenir.
 * Seçim yoksa CSS işletim sisteminin tercihini kullanır (index.css).
 */
function themeBoot(): Plugin {
  return {
    name: "kheshig:theme-boot",
    transformIndexHtml() {
      return [
        {
          tag: "script",
          children:
            'try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}',
          injectTo: "head-prepend",
        },
        { tag: "meta", attrs: { name: "color-scheme", content: "light dark" }, injectTo: "head" },
      ]
    },
  }
}

/**
 * src/tools/tweet-sil.ts → küçültülmüş tek parça JS.
 * Sayfa bunu `import { code } from "virtual:tweet-sil"` ile alır ve
 * bookmarklet + konsol kodu olarak gösterir. Araç x.com içinde
 * çalıştığı için import içeremez; tek dosya olarak kalmalı.
 */
function tweetSilTool(): Plugin {
  const id = "virtual:tweet-sil"
  const resolved = "\0" + id
  const src = page("./src/tools/tweet-sil.ts")
  return {
    name: "kheshig:tweet-sil",
    resolveId(i) {
      if (i === id) return resolved
    },
    async load(i) {
      if (i !== resolved) return
      this.addWatchFile(src)
      const ts = await readFile(src, "utf8")
      const js = await transformWithOxc(ts, "tweet-sil.ts", { lang: "ts" })
      const min = await minify("tweet-sil.js", `(()=>{${js.code}})();`, { compress: true, mangle: true })
      if (min.errors?.length) this.error(String(min.errors[0]?.message ?? min.errors[0]))
      return `export const code = ${JSON.stringify(min.code.trim())}`
    },
  }
}

/** Firma Listesi sayfalarına SSS yapılandırılmış verisini ekler (metin: src/site/sss.ts). */
function sssVerisi(): Plugin {
  return {
    name: "kheshig:sss",
    transformIndexHtml(html, ctx) {
      const p = ctx.path.replace(/\\/g, "/")
      const sorular = p.includes("/firma-listesi/") ? SSS_TR : p.includes("/en/business-lists/") ? SSS_EN : null
      if (!sorular) return html
      return [{ tag: "script", attrs: { type: "application/ld+json" }, children: JSON.stringify(sssJsonLd(sorular)).replace(/</g, "\\u003c"), injectTo: "head" }]
    },
  }
}

/** İl+sektör SEO sayfası sayısı: her ilden en büyük 5 (en fazla 405), kalanı Türkiye geneli en büyükler. */
const MAX_SAYFA = 500

// Çok sayfalı site: her sayfa kendi klasöründe gerçek bir index.html.
// GitHub Pages /hakkimda/ adresini hakkimda/index.html olarak sunar.
// Yeni sayfa eklerken buraya da bir satır ekle.
export default defineConfig({
  plugins: [react(), tailwindcss(), tweetSilTool(), analytics(), themeBoot(), sssVerisi(), seoSayfalari({ maxSayfa: MAX_SAYFA })],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    rolldownOptions: {
      input: {
        home: page("./index.html"),
        urunler: page("./urunler/index.html"),
        ucretsiz: page("./ucretsiz/index.html"),
        oyunlar: page("./oyunlar/index.html"),
        hakkimda: page("./hakkimda/index.html"),
        iletisim: page("./iletisim/index.html"),
        tweetsil: page("./tweet-sil/index.html"),
        firmalistesi: page("./firma-listesi/index.html"),
        ornekisler: page("./ornek-isler/index.html"),
        ornek: page("./ornek/index.html"),
        // /liste/ altındaki il ve sektör sayfalarının şablonu (seo-sayfalari.ts)
        liste: page("./liste/index.html"),
        rehber: page("./rehber/index.html"),
        harita: page("./harita/index.html"),
        whatsapp: page("./whatsapp/index.html"),
        // İngilizce site: aynı bileşenler, <html lang="en">
        en_home: page("./en/index.html"),
        en_products: page("./en/products/index.html"),
        en_free: page("./en/free/index.html"),
        en_games: page("./en/games/index.html"),
        en_about: page("./en/about/index.html"),
        en_contact: page("./en/contact/index.html"),
        en_leads: page("./en/business-lists/index.html"),
        en_cases: page("./en/case-studies/index.html"),
        en_sample: page("./en/sample/index.html"),
        en_b2b: page("./en/b2b-lead-lists/index.html"),
        notfound: page("./404.html"),
      },
    },
  },
})
