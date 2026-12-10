import { IconWhatsApp } from "../components/Icons.tsx"
import { PageIntro } from "../components/PageIntro.tsx"
import { PlanCards } from "../components/PlanCards.tsx"
import { Seo } from "../components/Seo.tsx"
import { WhatsAppLink } from "../components/WhatsAppLink.tsx"
import { messages, pages, waLink } from "../content/site.ts"

export function Planos() {
  return (
    <>
      <Seo pathname={pages.planos.path} />
      <PageIntro
        meta={pages.planos}
        eyebrow="Manutenção"
        title="Planos de manutenção"
        lede="Três contratos de 12 meses. Cada plano inclui o anterior. Peças são cobradas à parte."
      />
      <section className="block plans plans-page">
        <div className="wrap">
          <PlanCards />
        </div>
      </section>
      <section className="block prose-sec">
        <div className="wrap">
          <div className="prose-grid">
            <h2>Como ler os planos</h2>
            <div className="prose">
              <p>Cada plano inclui o anterior.</p>
              <p>
                No Essencial, o limite é até 8 câmeras ou 1 sistema de alarme. É um ou o outro, não os
                dois juntos nesse valor. A visita preventiva é a cada 3 meses, com suporte remoto. R$ 180
                por mês.
              </p>
              <p>
                O Padrão inclui o Essencial e reúne câmeras (até 16) e alarme. A visita preventiva é
                mensal e a mão de obra corretiva está incluída. R$ 350 por mês.
              </p>
              <p>
                O Completo inclui o Padrão e soma controle de acesso e rede. O limite de câmeras sobe
                para 32, 16 a mais que o Padrão, com alarme. A visita preventiva é mensal, com prioridade
                no atendimento. O valor começa em R$ 550 por mês. O valor sobe em relação ao Padrão
                porque inclui o controle de acesso; o preço final depende do controle de acesso do local.
              </p>
              <p>
                <WhatsAppLink href={waLink(messages.planos)} className="btn btn-primary">
                  <IconWhatsApp />
                  Pedir análise gratuita
                </WhatsAppLink>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
