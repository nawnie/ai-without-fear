import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import './cooperative.css'
import './news.css'
import './guide.css'
import './theme.css'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Pages are prerendered at build time, so hydrate when markup is already there.
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
