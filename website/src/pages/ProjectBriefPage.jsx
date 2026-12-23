import PageIntro from '../components/PageIntro.jsx'
import { tracks } from '../data/cooperative.js'

export default function ProjectBriefPage({ brief }) {
  const interestHref = `/join/?track=${brief.track}&brief=${brief.slug}`
  return (
    <>
      <PageIntro eyebrow={`${tracks[brief.track]} · Proposed pilot`} title={brief.title} body={brief.summary}>
        <a className="button button--primary" href={interestHref}>Discuss this proposed pilot</a>
        <a className="text-link" href={`/opportunities/?track=${brief.track}`}>Browse project briefs</a>
      </PageIntro>
      <section className="page-section" aria-labelledby="brief-question">
        <div className="shell coop-brief-layout">
          <div className="coop-brief-content">
            <div><p className="page-eyebrow">The question</p><h2 id="brief-question">{brief.question}</h2><p>{brief.publicBenefit}</p></div>
            <div><h2>What the pilot would produce</h2><ul>{brief.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h2>How we would test it</h2><ol>{brief.method.map((item) => <li key={item}>{item}</li>)}</ol></div>
            <div><h2>What counts as a useful result</h2><p>{brief.acceptance}</p></div>
            {brief.tools && <div><h2>Free calculators for planning the test</h2><p>From AI Embedded Systems. They give estimates to compare against your own measurements.</p><ul>{brief.tools.map((item) => <li key={item.href}><a href={item.href} target="_blank" rel="noreferrer">{item.label}</a></li>)}</ul></div>}
            <div><h2>Start with existing learning material</h2><ul>{brief.startingPoints.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul></div>
          </div>
          <aside className="coop-terms" aria-labelledby="brief-terms-title">
            <p className="coop-status-label">{brief.fundingLabel}</p>
            <h2 id="brief-terms-title">Before anyone starts</h2>
            <dl>
              <dt>Compensation</dt><dd>No funded position is offered in this proposal. Any paid work needs an approved budget and written terms.</dd>
              <dt>Time</dt><dd>{brief.commitment}</dd>
              <dt>Working pattern</dt><dd>{brief.location}</dd>
              <dt>Coordinator</dt><dd>{brief.coordinator}</dd>
              <dt>Equipment</dt><dd>{brief.equipment}</dd>
              <dt>Credit and reuse</dt><dd>Agree on contribution credit, ownership, licensing, and publication before contributing. Participation does not automatically transfer work to AES.</dd>
            </dl>
            <a className="button button--primary" href={interestHref}>Register interest in this pilot</a>
            <p className="coop-footnote">An inquiry creates no obligation to participate. <a href="/transparency/">Read the program commitments.</a></p>
          </aside>
        </div>
      </section>
    </>
  )
}
