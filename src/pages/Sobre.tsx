import { Link } from "react-router-dom"
import { IconWhatsApp } from "../components/Icons.tsx"
import { PageIntro } from "../components/PageIntro.tsx"
import { Seo } from "../components/Seo.tsx"
import { WhatsAppLink } from "../components/WhatsAppLink.tsx"
import { clients, company, facts, messages, pages, waLink } from "../content/site.ts"

export function Sobre() {
  return (
    <>
      <Seo pathname={pages.sobre.path} />
      <PageIntro
        meta={pages.sobre}
        eyebrow={facts.since}
        title="Sobre a CheckInfra"
        lede="Segurança eletrônica em Nova Iguaçu e região, com equipamentos Intelbras."
      />
      <section className="block">
        <div className="wrap">
          <div className="prose">
            <p>{facts.history}</p>
            <p>{facts.owner}</p>
            <p>A área de atuação é {company.area}.</p>
            <p>{facts.intelbras}</p>
            <p>
              O serviço principal é segurança eletrônica: câmeras (CFTV), alarmes e controle de acesso.
              {` ${facts.support}`}
            </p>
            <h2>Clientes que confiam</h2>
            <ul className="client-names">
              {clients.map((client) => (
                <li key={client.name}>
                  <b>{client.name}.</b>
                  {client.detail ? ` ${client.detail}` : null}
                </li>
              ))}
            </ul>
            <p>
              A entrada para um serviço novo é a <Link to="/">análise de segurança gratuita</Link>. Os
              contratos de manutenção estão na página de <Link to={pages.planos.path}>planos</Link>.
            </p>
            <p>
              Razão social: {company.legalName}. CNPJ {company.cnpj}. O contato é o WhatsApp{" "}
              {company.phoneDisplay}.
            </p>
            <p>
              <WhatsAppLink href={waLink(messages.sobre)} className="btn btn-primary">
                <IconWhatsApp />
                Falar com a CheckInfra
              </WhatsAppLink>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
