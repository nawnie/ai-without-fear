import { useEffect } from 'react'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { normalizePath, resolveRoute } from './routes.jsx'

export default function App({ path: pathProp }) {
  const path = pathProp ?? normalizePath(window.location.pathname)
  const route = resolveRoute(path)

  useEffect(() => {
    document.title = route.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', route.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', route.description)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `https://ai-wf.org${path}`)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://ai-wf.org${path}`)
    window.scrollTo(0, 0)
  }, [path, route.description, route.title])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header path={path} />
      <main id="main-content">{route.element}</main>
      <Footer />
    </>
  )
}
