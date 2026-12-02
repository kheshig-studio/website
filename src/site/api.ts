import { isEn, t } from "./i18n"

/* Sitedeki formlar lisans sunucusunun iletişim ucuna gider (api.kheshig.studio/v1/contact),
   oradan e-postama düşer. Uç yalnızca name, email, topic, message alanlarını saklar;
   diğer bilgiler message içinde satır satır gönderilir.
   Yerelde test için: VITE_API_BASE=http://localhost:8787 npm run build */
export const API = (import.meta.env.VITE_API_BASE as string | undefined) ?? "https://api.kheshig.studio"

const EN_ERRORS: Record<string, string> = {
  bad_email: "Please enter a valid email address — that's where I'll reply.",
  short: "Your message needs to be a little longer.",
  too_many: "Too many messages sent. Please email me directly.",
  bad_origin: "This request was blocked.",
}

export type FormFields = {
  name?: string
  email: string
  topic: string
  /** message alanına "Etiket: değer" satırları olarak yazılır; boş değerler atlanır. */
  lines: Array<[string, string]>
  /** Bot tuzağı alanı (website) */
  honeypot?: string
  /** Formun açıldığı an (ms) */
  openedAt: number
}

/** Başarılıysa null, değilse kullanıcıya gösterilecek hata metni döner. */
export async function sendForm(f: FormFields): Promise<string | null> {
  const data = new FormData()
  data.set("name", f.name ?? "")
  data.set("email", f.email)
  data.set("topic", f.topic)
  data.set("message", f.lines.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`).join("\n"))
  data.set("website", f.honeypot ?? "")
  data.set("t", String(f.openedAt))
  try {
    const res = await fetch(API + "/v1/contact", { method: "POST", body: data })
    const json = (await res.json().catch(() => ({}))) as { message?: string; error?: string }
    if (!res.ok) return (isEn ? EN_ERRORS[json.error ?? ""] : json.message) || t("Gönderilemedi.", "Couldn't send.")
    return null
  } catch {
    return t("Bağlantı kurulamadı.", "Couldn't connect.")
  }
}
