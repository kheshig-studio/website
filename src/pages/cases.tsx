import { mount } from "@/site/mount"
import { Layout } from "@/site/Layout"
import { Container, PageHeader } from "@/site/ui"
import { CaseCard } from "@/site/cards"
import { CASES } from "@/site/cases"
import { t } from "@/site/i18n"

function Cases() {
  return (
    <Layout>
      <PageHeader
        label={t("Örnek işler", "Case studies")}
        title={t("Teslim edilmiş işler, gerçek sayılarla.", "Delivered work, with real numbers.")}
        intro={t(
          "Müşteri adları yazılmıyor; yalnızca iş tanımı ve sonuç. Benzer bir şeye ihtiyacınız varsa anlatın.",
          "Client names are left out; only the brief and the result. If you need something similar, tell me.",
        )}
      />
      <Container className="grid gap-5 py-16 sm:py-20 md:grid-cols-2">
        {CASES.map((c) => (
          <CaseCard key={c.slug} c={c} />
        ))}
      </Container>
    </Layout>
  )
}

mount(<Cases />)
