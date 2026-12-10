import { Link } from "react-router-dom"
import { plans, sharedPlanTerms, waLink } from "../content/site.ts"
import { IconTick, IconWhatsApp } from "./Icons.tsx"
import { WhatsAppLink } from "./WhatsAppLink.tsx"

export function PlanCards({ showPageLink = false }: { showPageLink?: boolean }) {
  return (
    <>
      <ul className="plans-grid">
        {plans.map((plan) => (
          <li className="plan" id={plan.id} key={plan.id}>
            <h3>{plan.name}</h3>
            <p className="from" aria-hidden="true">
              {plan.fromPrice ? "a partir de" : ""}
            </p>
            <p className="price">
              <strong>{plan.price}</strong>
              <span>{plan.period}</span>
            </p>
            <p className="desc">{plan.summary}</p>
            {plan.note ? <p className="extra">{plan.note}</p> : null}
            <ul className="ticks">
              {plan.items.map((item) => (
                <li key={item}>
                  <IconTick />
                  {item}
                </li>
              ))}
            </ul>
            <WhatsAppLink href={waLink(plan.message)} className="btn btn-primary btn-block">
              <IconWhatsApp />
              Pedir este plano
            </WhatsAppLink>
          </li>
        ))}
      </ul>
      <div className="all-plans">
        <h3>Em todos os planos</h3>
        <ul>
          {sharedPlanTerms.map((term) => (
            <li key={term}>
              <IconTick />
              {term}
            </li>
          ))}
        </ul>
      </div>
      {showPageLink ? (
        <p className="note">
          Condições e encaixe de cada serviço na página de <Link to="/planos">planos de manutenção</Link>.
        </p>
      ) : null}
    </>
  )
}
