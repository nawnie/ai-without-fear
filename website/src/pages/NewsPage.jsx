import PageIntro from '../components/PageIntro.jsx'
import { formatNewsDate, newsBriefs } from '../data/news.js'

function Story({ story, index }) {
  return (
    <article className="news-story" id={story.id} aria-labelledby={`${story.id}-title`}>
      <p className="news-story__tag"><span>{String(index + 1).padStart(2, '0')}</span>{story.tag}</p>
      <h2 id={`${story.id}-title`}>{story.headline}</h2>
      {story.followUp && (
        <p className="news-story__followup">
          Follow-up: we first covered this in the <a href={`/news/${story.followUp.date}/#${story.followUp.id}`}>{formatNewsDate(story.followUp.date)} brief</a>.
        </p>
      )}
      {story.disclosure && (
        <p className="news-story__followup news-story__disclosure">
          {story.disclosure} <a href="/transparency/#how-we-use-ai">How we use AI</a>.
        </p>
      )}
      <dl className="news-story__parts">
        <div><dt>What happened</dt><dd>{story.happened}</dd></div>
        <div><dt>How it works</dt><dd>{story.science}</dd></div>
        <div><dt>Why it matters</dt><dd>{story.matters}</dd></div>
        <div className="news-story__limit"><dt>What it does not mean</dt><dd>{story.notMean}</dd></div>
      </dl>
      <div className="news-story__sources">
        <p>Sources</p>
        <ul>
          {story.sources.map((source) => (
            <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function NewsBrief({ brief }) {
  const index = newsBriefs.findIndex((item) => item.date === brief.date)
  const newer = index > 0 ? newsBriefs[index - 1] : null
  const older = index < newsBriefs.length - 1 ? newsBriefs[index + 1] : null
  return (
    <>
      <PageIntro eyebrow={`Daily AI brief · ${formatNewsDate(brief.date)}`} title={brief.title} body={brief.intro} />
      <section className="page-section page-section--paper news-brief" aria-label="Stories">
        <div className="shell news-layout">
          <aside className="news-contents" aria-label="In this brief">
            <p className="page-eyebrow">In this brief</p>
            <ol>
              {brief.stories.map((story) => <li key={story.id}><a href={`#${story.id}`}>{story.headline}</a></li>)}
            </ol>
            <p className="news-method">Every story links its primary source. We explain the science in plain words and say what each result does not show.</p>
          </aside>
          <div className="news-stories">
            {brief.stories.map((story, i) => <Story story={story} index={i} key={story.id} />)}
            <div className="news-takeaway">
              <p className="page-eyebrow">The takeaway</p>
              <p>{brief.takeaway}</p>
            </div>
            <nav className="news-pager" aria-label="More briefs">
              {older ? <a className="text-link" href={`/news/${older.date}/`}>Earlier: {formatNewsDate(older.date)}</a> : <span />}
              <a className="text-link" href="/news/">All briefs</a>
              {newer ? <a className="text-link" href={`/news/${newer.date}/`}>Later: {formatNewsDate(newer.date)}</a> : <span />}
            </nav>
          </div>
        </div>
      </section>
    </>
  )
}

export default function NewsPage() {
  const [latest, ...earlier] = newsBriefs
  return (
    <>
      <NewsBrief brief={latest} />
      {earlier.length ? (
        <section className="page-section" aria-labelledby="news-archive-title">
          <div className="shell editorial-split">
            <div className="section-label"><p className="page-eyebrow">Archive</p><h2 id="news-archive-title">Earlier briefs</h2></div>
            <ul className="news-archive">
              {earlier.map((brief) => (
                <li key={brief.date}>
                  <a href={`/news/${brief.date}/`}><small>{formatNewsDate(brief.date)}</small><strong>{brief.title}</strong></a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  )
}
