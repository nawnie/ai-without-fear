// Writes a static HTML file for every page after `vite build`, so links shared on
// Facebook or Reddit, and crawlers that do not run JavaScript, see the right title,
// description and content. Also writes 404.html so unknown addresses return a real 404.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrEntry = join(root, '.ssr', 'entry-server.js')
const origin = 'https://ai-wf.org'
const image = `${origin}/assets/og-ai-without-fear.jpg`
const imageAlt = 'People learning together at a community AI workshop'

const { allPaths, render } = await import(pathToFileURL(ssrEntry).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const escapeAttr = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeText = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

const organization = {
  '@type': 'Organization',
  '@id': `${origin}/#organization`,
  name: 'AI Without Fear',
  url: `${origin}/`,
  logo: `${origin}/assets/icon-512.png`,
  description: 'Practical community AI education, pathways toward work, and public-interest research.',
}

function structuredData(path, page) {
  if (path === '/') {
    return jsonLd({
      '@context': 'https://schema.org',
      '@graph': [organization, { '@type': 'WebSite', '@id': `${origin}/#website`, name: 'AI Without Fear', url: `${origin}/`, publisher: { '@id': organization['@id'] } }],
    })
  }
  if (page.newsBrief) {
    return jsonLd({
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: page.newsBrief.title.slice(0, 110),
      description: page.newsBrief.summary,
      datePublished: page.newsBrief.date,
      dateModified: page.newsBrief.date,
      mainEntityOfPage: `${origin}${path}`,
      image: [image],
      author: organization,
      publisher: organization,
    })
  }
  return ''
}

function pageHtml(path, page, { notFound = false } = {}) {
  const url = `${origin}${path}`
  const tags = [
    `<title>${escapeText(page.title)}</title>`,
    `<meta name="description" content="${escapeAttr(page.description)}" />`,
    notFound ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    '<meta property="og:site_name" content="AI Without Fear" />',
    `<meta property="og:type" content="${page.newsBrief ? 'article' : 'website'}" />`,
    `<meta property="og:title" content="${escapeAttr(page.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(page.description)}" />`,
    notFound ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:type" content="image/jpeg" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeAttr(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    page.newsBrief ? `<meta property="article:published_time" content="${page.newsBrief.date}" />` : '',
    structuredData(path, page),
  ].filter(Boolean).join('\n    ')

  // React puts image preload hints at the start of its output; they belong in <head>.
  const hints = page.html.match(/^(?:<link [^>]*\/>)+/)?.[0] ?? ''
  const body = page.html.slice(hints.length)
  return template
    .replace(/<!-- page-head:start -->[\s\S]*<!-- page-head:end -->/, () => [tags, hints].filter(Boolean).join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
}

if (!template.includes('<!-- page-head:start -->') || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html is missing the page-head markers or the empty root div')
}

const paths = allPaths()
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8')
const unlisted = paths.filter((path) => !sitemap.includes(`<loc>${origin}${path}</loc>`))
if (unlisted.length) throw new Error(`Add these pages to public/sitemap.xml: ${unlisted.join(', ')}`)
for (const path of paths) {
  const page = render(path)
  if (page.title.startsWith('Page Not Found')) throw new Error(`No page for ${path}`)
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, pageHtml(path, page))
}

const missing = render('/this-page-does-not-exist/')
await writeFile(join(dist, '404.html'), pageHtml('/404/', missing, { notFound: true }))
await rm(join(root, '.ssr'), { recursive: true, force: true })
console.log(`Prerendered ${paths.length} pages and 404.html`)
