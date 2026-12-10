import { Link } from "react-router-dom"
import {
  IconAccess,
  IconAlarm,
  IconArrow,
  IconBadge,
  IconBox,
  IconCalendar,
  IconCamera,
  IconPin,
  IconWhatsApp,
} from "../components/Icons.tsx"
import { PlanCards } from "../components/PlanCards.tsx"
import { Seo } from "../components/Seo.tsx"
import { WhatsAppLink } from "../components/WhatsAppLink.tsx"
import { clients, company, facts, homeServices, messages, pages, waLink } from "../content/site.ts"

const serviceIcons = [IconCamera, IconAlarm, IconAccess] as const

const factItems = [
  { icon: IconCalendar, label: facts.since },
  { icon: IconBadge, label: facts.partner },
  { icon: IconBox, label: facts.equipment },
  { icon: IconPin, label: facts.area },
] as const

const steps = [
  {
    title: "Análise gratuita",
    text: "O contato começa no WhatsApp, com o pedido de análise de segurança gratuita.",
  },
  {
    title: "Visita agendada",
    text: "A visita técnica é agendada.",
  },
  {
    title: "Instalação Intelbras",
    text: "A instalação usa somente equipamentos Intelbras. A manutenção, se for contratada, segue um dos planos.",
  },
] as const

export function Home() {
  return (
    <>
      <Seo pathname={pages.home.path} />
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">
              {facts.partner} · {facts.since}
            </p>
            <h1>
              SEGURANÇA SEM LIMITES,{" "}
              <span className="l2">
                PROTEÇÃO <span className="hl nw">SOB MEDIDA.</span>
              </span>
            </h1>
            <p className="lead">
              Câmeras, alarmes e controle de acesso com equipamentos Intelbras, em {company.area}.
              Redes e a parte elétrica entram como apoio desses sistemas.
            </p>
            <div className="actions" id="hero-actions">
              <WhatsAppLink href={waLink(messages.home)} className="btn btn-primary">
                <IconWhatsApp />
                Pedir análise gratuita
              </WhatsAppLink>
              <Link to={pages.planos.path} className="btn btn-ghost">
                Ver planos de manutenção
              </Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art art-1">
              <img className="sym" src="/brand/symbol.svg" alt="" width={664} height={655} />
            </div>
          </div>
        </div>
      </section>

      <section className="facts" aria-label="Dados da empresa">
        <div className="wrap">
          <ul>
            {factItems.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.label}>
                  <Icon />
                  <span>{item.label}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="block services">
        <div className="wrap">
          <div className="sec-head">
            <h2>O que a CheckInfra instala</h2>
            <p>O trabalho é em segurança eletrônica. A análise de segurança gratuita é o caminho para começar.</p>
          </div>
          <ul className="cards">
            {homeServices.map((service, index) => {
              const Icon = serviceIcons[index] ?? IconCamera
              return (
                <li key={service.href}>
                  <Link to={service.href} className="card">
                    <span className="tile">
                      <Icon />
                    </span>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <span className="more">
                      Ver esta página <IconArrow />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
          <p className="note">{facts.support}</p>
        </div>
      </section>

      <section className="block steps">
        <div className="wrap">
          <div className="sec-head single">
            <h2>Como começa</h2>
          </div>
          <ol>
            {steps.map((step, index) => {
              const number = String(index + 1).padStart(2, "0")
              return (
                <li className="step" key={step.title}>
                  <span className="n" aria-hidden="true">
                    {number}
                  </span>
                  <h3>
                    <span className="sr-only">{number} </span>
                    {step.title}
                  </h3>
                  <p>{step.text}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="block plans">
        <div className="wrap">
          <div className="sec-head">
            <h2>Planos de manutenção</h2>
            <p>Contrato de 12 meses. Cada plano inclui o anterior. Peças cobradas à parte.</p>
          </div>
          <PlanCards showPageLink />
        </div>
      </section>

      <section className="block clients" aria-labelledby="h-clientes">
        <div className="wrap">
          <div className="sec-head single">
            <h2 id="h-clientes">Clientes que confiam</h2>
          </div>
          <ul className="quotes" tabIndex={0} aria-labelledby="h-clientes">
            {clients.map((client) => (
              <li className="quote" key={client.name}>
                <div className="q-head">
                  <img
                    src={client.logo}
                    alt=""
                    width={160}
                    height={160}
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <p className="k">Cliente</p>
                    <h3>{client.name}</h3>
                  </div>
                </div>
                <blockquote>
                  <p>{client.quote}</p>
                </blockquote>
                <footer>
                  <b>{client.author}</b>
                  {client.role}
                </footer>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta-final">
        <div className="wrap">
          <div className="cta-box">
            <div>
              <h2>Peça a análise gratuita</h2>
              <p>O canal é o WhatsApp {company.phoneDisplay}.</p>
            </div>
            <WhatsAppLink href={waLink(messages.home)} className="btn btn-primary">
              <IconWhatsApp />
              Chamar no WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  )
}
