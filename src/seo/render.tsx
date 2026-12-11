import { renderToString } from "react-dom/server"
import { SeoPage, SITE, sayfaBasi } from "./pages"
import type { Sayfa } from "./model"

export { buildPages } from "./model"

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
/** <script> içine güvenle gömülecek JSON */
const json = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c")

/** Build sırasında çağrılır: şablon HTML'e sayfanın içeriğini, başlığını ve verisini yerleştirir. */
/** ogImage: sayfaya özel paylaşım görseli (site köküne göre yol); yoksa şablondaki genel görsel kalır. */
export function renderPage(p: Sayfa, template: string, ogImage?: string): string {
  const { title, description, jsonLd } = sayfaBasi(p.path, p.data)
  const url = SITE + p.path
  const head = [
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    ...jsonLd.map((o) => `<script type="application/ld+json">${json(o)}</script>`),
  ].join("\n    ")
  const body = renderToString(<SeoPage data={p.data} />)
  const sablon = ogImage
    ? template.replace(
        /<meta property="og:image" content="[^"]*" \/>/,
        `<meta property="og:image" content="${SITE}${ogImage}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />`,
      )
    : template
  return sablon
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description"[^>]*>\s*/, "")
    .replace("</head>", `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>\n    <script id="seo-veri" type="application/json">${json(p.data)}</script>`)
}
