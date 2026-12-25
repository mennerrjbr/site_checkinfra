import { useEffect, useRef, useState } from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"
import {
  company,
  facts,
  messageForPath,
  messages,
  navItems,
  normalizePath,
  pages,
  waLink,
} from "../content/site.ts"
import { IconWhatsApp } from "./Icons.tsx"
import { Logo } from "./Logo.tsx"
import { NatalTopo } from "./NatalLayer.tsx"
import { WhatsAppLink } from "./WhatsAppLink.tsx"

export function Layout() {
  const location = useLocation()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const [heroScroll, setHeroScroll] = useState({ path: location.pathname, pastHero: false })
  const menuButton = useRef<HTMLButtonElement>(null)
  const open = openPath === location.pathname
  const home = normalizePath(location.pathname) === "/"
  if (heroScroll.path !== location.pathname) {
    setHeroScroll({ path: location.pathname, pastHero: false })
  }
  const pastHero = heroScroll.path === location.pathname && heroScroll.pastHero
  const showBar = home && pastHero && !open
  const headerMessage = messageForPath(location.pathname)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpenPath(null)
        menuButton.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    const hero = document.getElementById("hero-actions")
    if (!hero || !("IntersectionObserver" in window)) return

    const path = location.pathname
    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroScroll({
          path,
          pastHero: !entry.isIntersecting && entry.boundingClientRect.top < 0,
        })
      },
      { threshold: 0 },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <div>
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <NatalTopo />
      <header className="site-header">
        <div className="wrap">
          <Link to="/" className="brand" aria-label="checkinfra, página inicial">
            <Logo />
          </Link>
          <nav
            id="menu-principal"
            className={open ? "nav open" : "nav"}
            aria-label="Principal"
            onClick={(event) => {
              const target = event.target
              if (target instanceof Element && target.closest("a")) setOpenPath(null)
            }}
          >
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path}>
                {item.crumb}
              </NavLink>
            ))}
          </nav>
          <WhatsAppLink href={waLink(headerMessage)} className="btn btn-primary header-cta">
            <IconWhatsApp />
            Falar no WhatsApp
          </WhatsAppLink>
          <button
            ref={menuButton}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu-principal"
            onClick={() => setOpenPath(open ? null : location.pathname)}
          >
            <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
            <span aria-hidden="true">Menu</span>
          </button>
        </div>
      </header>
      <main id="conteudo">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <Logo loading="lazy" />
              <p>
                Segurança eletrônica em {company.area}. {facts.partner}, somente com equipamentos
                Intelbras.
              </p>
            </div>
            <div>
              <h2>Páginas</h2>
              <ul>
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path}>{item.crumb}</Link>
                  </li>
                ))}
                <li>
                  <Link to={pages.privacidade.path}>{pages.privacidade.crumb}</Link>
                </li>
              </ul>
            </div>
            <div className="foot-contact">
              <h2>Contato</h2>
              <p>{facts.area}</p>
              <WhatsAppLink href={waLink(messages.contato)}>
                WhatsApp {company.phoneDisplay}
              </WhatsAppLink>
              <p className="legal">
                {company.legalName}
                <br />
                CNPJ {company.cnpj}
              </p>
            </div>
          </div>
        </div>
      </footer>
      <WhatsAppLink
        href={waLink(messages.home)}
        className={showBar ? "btn btn-primary mobile-cta show" : "btn btn-primary mobile-cta"}
        inert={!showBar}
      >
        <IconWhatsApp />
        Pedir análise gratuita
      </WhatsAppLink>
    </div>
  )
}
