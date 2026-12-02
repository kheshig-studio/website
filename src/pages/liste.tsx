import { mount } from "@/site/mount"
import { SeoPage } from "@/seo/pages"
import type { SayfaVerisi } from "@/seo/model"

/* İl / sektör sayfaları build sırasında HTML olarak üretilir (seo-sayfalari.ts).
   Sayfanın verisi #seo-veri içinde gelir; tarayıcı aynı sayfayı bu veriyle
   yeniden çizer ki menü ve gece modu düğmesi çalışsın. */
const el = document.getElementById("seo-veri")
if (el?.textContent) mount(<SeoPage data={JSON.parse(el.textContent) as SayfaVerisi} />)
