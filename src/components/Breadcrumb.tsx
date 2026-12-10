import { Link } from "react-router-dom"
import type { PageMeta } from "../content/site.ts"

export function Breadcrumb({ meta }: { meta: PageMeta }) {
  if (meta.path === "/") return null

  return (
    <nav aria-label="Trilha" className="crumbs">
      <ol>
        <li>
          <Link to="/">Início</Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">{meta.crumb}</li>
      </ol>
    </nav>
  )
}
