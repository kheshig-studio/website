import { mount } from "@/site/mount"
import { RehberPage, type RehberVerisi } from "@/rehber/pages"

/* Rehber sayfaları build sırasında HTML olarak üretilir (seo-sayfalari.ts);
   tarayıcı aynı sayfayı #seo-veri ile yeniden çizer. */
const el = document.getElementById("seo-veri")
mount(<RehberPage data={el?.textContent ? (JSON.parse(el.textContent) as RehberVerisi) : { slug: "" }} />)
