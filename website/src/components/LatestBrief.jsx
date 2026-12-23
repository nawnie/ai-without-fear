import { formatNewsDate, newsBriefs } from '../data/news.js'

// Puts the newest daily brief near the top of the home page.
export default function LatestBrief() {
  const latest = newsBriefs[0]
  if (!latest) return null
  return (
    <section className="latest-brief" aria-labelledby="latest-brief-title">
      <div className="shell latest-brief__inner">
        <p className="page-eyebrow">Daily AI brief · {formatNewsDate(latest.date)}</p>
        <h2 id="latest-brief-title"><a href={`/news/${latest.date}/`}>{latest.title}</a></h2>
        <p>{latest.summary}</p>
        <div className="latest-brief__links">
          <a className="button button--primary" href={`/news/${latest.date}/`}>Read today&apos;s brief</a>
          <a className="text-link" href="/news/">All briefs</a>
        </div>
      </div>
    </section>
  )
}
