import BrandMark from './BrandMark.jsx'
import { contactEmail, makeContactHref } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a className="brand brand--footer" href="/" aria-label="AI Without Fear home">
          <BrandMark light />
          <span>AI Without Fear</span>
        </a>
        <p>Learn useful skills, build pathways toward work, and investigate AI in the public interest.</p>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="/programs/">Program</a>
          <a href="/guides/">Guides</a>
          <a href="/resources/">Download resources</a>
          <a href="/work-coop/">Work & Skills Co-op</a>
          <a href="/research/">Research Co-op</a>
          <a href="/opportunities/">Project briefs</a>
          <a href="/who-we-serve/">Who we serve</a>
          <a href="/partners/">Community partners</a>
          <a href="/transparency/">Purpose & transparency</a>
          <a href="/about/">About</a>
          <a href={makeContactHref('AI Without Fear information request')}>{contactEmail}</a>
        </nav>
        <p className="footer-meta">Nonprofit education and research initiative in development. No tax-exempt status or tax-deductible contributions are claimed.</p>
        <p className="footer-credit">
          Website built by <a href="https://aiembeddedsystems.com/">aiembeddedsystems.com</a>
        </p>
      </div>
    </footer>
  )
}
