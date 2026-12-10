import { Link, useLocation } from "react-router-dom"
import { IconWhatsApp } from "../components/Icons.tsx"
import { Seo } from "../components/Seo.tsx"
import { WhatsAppLink } from "../components/WhatsAppLink.tsx"
import { messages, pages, waLink } from "../content/site.ts"

export function NotFound() {
  const location = useLocation()

  return (
    <>
      <Seo pathname={location.pathname} />
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="wrap">
          <p className="eyebrow">404</p>
          <h1>Página não encontrada</h1>
          <p className="lead">
            Esse caminho não faz parte do site da CheckInfra. A página inicial, os planos e o WhatsApp
            seguem disponíveis.
          </p>
          <div className="actions">
            <Link to={pages.home.path} className="btn btn-ghost">
              Ir para o início
            </Link>
            <Link to={pages.planos.path} className="btn btn-ghost">
              Ver planos
            </Link>
            <WhatsAppLink href={waLink(messages.notFound)} className="btn btn-primary">
              <IconWhatsApp />
              WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  )
}
