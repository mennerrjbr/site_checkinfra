import type { PageMeta } from "../content/site.ts"
import { Breadcrumb } from "./Breadcrumb.tsx"

type PageIntroProps = {
  meta: PageMeta
  eyebrow: string
  title: string
  lede: string
}

export function PageIntro({ meta, eyebrow, title, lede }: PageIntroProps) {
  return (
    <section className="page-hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="wrap">
        <Breadcrumb meta={meta} />
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{lede}</p>
      </div>
    </section>
  )
}
