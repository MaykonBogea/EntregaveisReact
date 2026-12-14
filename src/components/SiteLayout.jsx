import { NavLink, Link, Outlet } from 'react-router-dom'
import { useState } from 'react'

const links = [
  ['Projetos', '/projetos'],
  ['Blog', '/blog'],
  ['Habilidades', '/habilidades'],
  ['Contato', '/contato'],
]

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link to="/" className="wordmark" aria-label="Mayk.on — início">Mayk.on<span>.</span></Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Alternar menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'FECHAR −' : 'MENU +'}
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={() => setMenuOpen(false)}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="page-content"><Outlet /></main>

      <footer className="site-footer">
        <span>Mayk.on — Portfólio pessoal</span>
        <span>Desenvolvido com React</span>
        <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Voltar ao topo ↑</a>
      </footer>
    </div>
  )
}