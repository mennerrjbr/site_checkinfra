import { Link } from "react-router-dom"
import { IconTick, IconWhatsApp } from "../components/Icons.tsx"
import { PageIntro } from "../components/PageIntro.tsx"
import { Seo } from "../components/Seo.tsx"
import { WhatsAppLink } from "../components/WhatsAppLink.tsx"
import { facts, servicePages, waLink, type ServicePageContent } from "../content/site.ts"

function ServiceView({ service }: { service: ServicePageContent }) {
  return (
    <>
      <Seo pathname={service.meta.path} />
      <PageIntro meta={service.meta} eyebrow={facts.partner} title={service.h1} lede={service.lede} />
      <section className="block">
        <div className="wrap">
          <div className="sec-head single">
            <h2>{service.problemTitle}</h2>
          </div>
          <div className="prose">
            {service.problem.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="block prose-sec">
        <div className="wrap">
          <div className="sec-head single">
            <h2>{service.solutionTitle}</h2>
          </div>
          <div className="prose">
            {service.solution.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <div className="sec-head single">
            <h2>{service.includedTitle}</h2>
          </div>
          <ul className="included">
            {service.included.map((item) => (
              <li key={item}>
                <IconTick />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="block prose-sec">
        <div className="wrap">
          <div className="sec-head">
            <h2>{service.planTitle}</h2>
            <p>{service.planIntro}</p>
          </div>
          <ul className="fit-list">
            {service.planFit.map((item) => (
              <li className="fit" key={item.name}>
                <h3>
                  <Link to={item.href}>{item.name}</Link>
                </h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="actions">
            <WhatsAppLink href={waLink(service.message)} className="btn btn-primary">
              <IconWhatsApp />
              Pedir análise gratuita
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  )
}

export function Cameras() {
  return <ServiceView service={servicePages.cameras} />
}

export function Alarmes() {
  return <ServiceView service={servicePages.alarmes} />
}

export function ControleAcesso() {
  return <ServiceView service={servicePages.acesso} />
}
