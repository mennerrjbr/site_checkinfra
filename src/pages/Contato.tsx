import { IconWhatsApp } from "../components/Icons.tsx"
import { PageIntro } from "../components/PageIntro.tsx"
import { Seo } from "../components/Seo.tsx"
import { WhatsAppLink } from "../components/WhatsAppLink.tsx"
import { company, facts, messages, pages, waLink } from "../content/site.ts"

export function Contato() {
  return (
    <>
      <Seo pathname={pages.contato.path} />
      <PageIntro
        meta={pages.contato}
        eyebrow="WhatsApp"
        title="Contato"
        lede="O contato da CheckInfra é pelo WhatsApp. Este site não tem formulário."
      />
      <section className="block">
        <div className="wrap contact-grid">
          <div className="contact-card">
            <h2>WhatsApp {company.phoneDisplay}</h2>
            <p>
              A mensagem abre com um texto pronto, conforme o botão. O texto pode ser editado antes do
              envio. Se puder, diga o tipo de imóvel e a cidade.
            </p>
            <WhatsAppLink href={waLink(messages.contato)} className="btn btn-primary">
              <IconWhatsApp />
              Abrir WhatsApp
            </WhatsAppLink>
          </div>
          <div className="contact-side">
            <h2>Região</h2>
            <p>{facts.area}</p>
            <p>
              {company.legalName}
              <br />
              CNPJ {company.cnpj}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
