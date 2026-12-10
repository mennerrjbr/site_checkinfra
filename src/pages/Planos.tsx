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
          <div className="sec-head single">
            <h2>Qual plano escolher para o seu sistema</h2>
          </div>
          <div className="prose">
              <p>Cada plano inclui o anterior.</p>
              <p>
                Essencial, R$ 180/mês: até 8 câmeras ou 1 sistema de alarme (um ou outro). Preventiva a
                cada 3 meses e suporte remoto.
              </p>
              <p>
                Padrão, R$ 350/mês: câmeras (até 16) e alarme no mesmo contrato. Preventiva mensal e mão
                de obra corretiva incluída.
              </p>
              <p>
                Completo, a partir de R$ 550/mês: até 32 câmeras, alarme, controle de acesso e rede.
                Preventiva mensal e prioridade no atendimento. O preço final depende do escopo do
                controle de acesso do local.
              </p>
              <p>
                <WhatsAppLink href={waLink(messages.planos)} className="btn btn-primary">
                  <IconWhatsApp />
                  Pedir análise gratuita
                </WhatsAppLink>
              </p>
          </div>
        </div>
      </section>
    </>
  )
}
