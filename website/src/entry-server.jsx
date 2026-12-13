import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { allPaths, resolveRoute } from './routes.jsx'
import { getNewsBrief } from './data/news.js'

export { allPaths }

// Renders one page to HTML for the build-time prerender (scripts/prerender.mjs).
export function render(path) {
  const route = resolveRoute(path)
  const html = renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  )
  const newsMatch = path.match(/^\/news\/(\d{4}-\d{2}-\d{2})\/$/)
  const newsBrief = newsMatch ? getNewsBrief(newsMatch[1]) : null
  return {
    html,
    title: route.title,
    description: route.description,
    newsBrief: newsBrief ? { date: newsBrief.date, title: newsBrief.title, summary: newsBrief.summary } : null,
  }
}
