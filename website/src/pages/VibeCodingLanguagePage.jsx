import PageIntro from '../components/PageIntro.jsx'
import { languageGuide as guide } from '../data/vibeCoding.js'

function formatDate(iso) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

export default function VibeCodingLanguagePage() {
  return (
    <>
      <PageIntro eyebrow={`Guide · ${guide.series} · ${formatDate(guide.published)}`} title={guide.title} body={guide.intro}>
        <a className="button button--primary" href="#match">Find your kind of project</a>
        <a className="text-link" href="#prompts">Copy the prompts</a>
      </PageIntro>

      <section className="page-section page-section--paper" aria-label="Guide">
        <div className="shell news-layout">
          <aside className="news-contents" aria-label="In this guide">
            <p className="page-eyebrow">In this guide</p>
            <ol>
              <li><a href="#why">{guide.why.heading}</a></li>
              <li><a href="#questions">{guide.questions.heading}</a></li>
              <li><a href="#match">Match the job to the language</a></li>
              <li><a href="#prompts">{guide.prompts.heading}</a></li>
              <li><a href="#not-mean">What this does not mean</a></li>
            </ol>
            <p className="news-method">Every number on this page links to its source below. No sign-up, no product to buy.</p>
          </aside>

          <div className="news-stories">
            <article className="news-story" id="why" aria-labelledby="why-title">
              <p className="news-story__tag"><span>01</span>The habit</p>
              <h2 id="why-title" className="guide-h2">{guide.why.heading}</h2>
              <div className="guide-prose">
                {guide.why.paragraphs.map((text) => <p key={text.slice(0, 32)}>{text}</p>)}
              </div>
            </article>

            <article className="news-story" id="questions" aria-labelledby="questions-title">
              <p className="news-story__tag"><span>02</span>Before you start</p>
              <h2 id="questions-title" className="guide-h2">{guide.questions.heading}</h2>
              <dl className="news-story__parts">
                {guide.questions.items.map((item) => <div key={item.q}><dt>{item.q}</dt><dd>{item.a}</dd></div>)}
              </dl>
            </article>

            <section id="match" className="guide-match" aria-labelledby="match-title">
              <p className="news-story__tag"><span>03</span>The cheat sheet</p>
              <h2 id="match-title" className="guide-h2">Match the job to the language</h2>
              <div className="guide-jobs">
                {guide.jobs.map((item) => (
                  <article className="guide-job" id={item.id} key={item.id} aria-labelledby={`${item.id}-title`}>
                    <h3 id={`${item.id}-title`}>{item.job}</h3>
                    <p className="guide-job__fit">{item.fit}</p>
                    <dl>
                      <div><dt>Why</dt><dd>{item.why}</dd></div>
                      <div><dt>A common stack</dt><dd>{item.stack}</dd></div>
                      <div className="guide-job__watch"><dt>Watch for</dt><dd>{item.watch}</dd></div>
                    </dl>
                  </article>
                ))}
              </div>
            </section>

            <article className="news-story" id="prompts" aria-labelledby="prompts-title">
              <p className="news-story__tag"><span>04</span>Say it up front</p>
              <h2 id="prompts-title" className="guide-h2">{guide.prompts.heading}</h2>
              <p className="guide-prose">{guide.prompts.note}</p>
              <ul className="guide-prompts">
                {guide.prompts.items.map((text) => <li key={text}><q>{text}</q></li>)}
              </ul>
            </article>

            <article className="news-story" id="not-mean" aria-labelledby="not-mean-title">
              <p className="news-story__tag"><span>05</span>Keep it in proportion</p>
              <h2 id="not-mean-title" className="guide-h2">What this does not mean</h2>
              <ul className="guide-list">
                {guide.notMean.map((text) => <li key={text}>{text}</li>)}
              </ul>
              <div className="news-story__sources">
                <p>Sources</p>
                <ul>
                  {guide.sources.map((source) => (
                    <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>
                  ))}
                </ul>
              </div>
            </article>

            <div className="news-takeaway">
              <p className="page-eyebrow">The takeaway</p>
              <p>{guide.takeaway}</p>
            </div>
            <nav className="news-pager" aria-label="More">
              <a className="text-link" href="/guides/">All guides</a>
              <a className="text-link" href="/news/">Daily AI brief</a>
            </nav>
          </div>
        </div>
      </section>
    </>
  )
}
