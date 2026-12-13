import { useState } from 'react'
import BrandMark from './BrandMark.jsx'

export default function Header({ path: currentPath = '/' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const path = currentPath.replace(/\/+$/, '') || '/'
  const links = [
    ['/news/', 'Daily brief'], ['/programs/', 'Learn'], ['/work-coop/', 'Work co-op'], ['/research/', 'Research'],
    ['/opportunities/', 'Project briefs'], ['/about/', 'About'], ['/join/', 'Get involved'],
  ]
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="/" aria-label="AI Without Fear home">
          <BrandMark />
          <span>AI Without Fear</span>
        </a>
        <button className="coop-menu-button" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close menu' : 'Menu'}</button>
        <nav id="primary-nav" className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Primary navigation">
          {links.map(([href, label]) => <a key={href} href={href} aria-current={path === href.replace(/\/$/, '') ? 'page' : undefined}>{label}</a>)}
        </nav>
      </div>
    </header>
  )
}
