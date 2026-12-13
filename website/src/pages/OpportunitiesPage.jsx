import { useEffect, useState } from 'react'
import PageIntro from '../components/PageIntro.jsx'
import { boardQuery, filterBriefs, projectBriefs, readBoardFilters, tracks } from '../data/cooperative.js'

export default function OpportunitiesPage() {
  const [filters, setFilters] = useState(() => readBoardFilters(typeof window === 'undefined' ? '' : window.location.search))
  const matches = filterBriefs(projectBriefs, filters)
  const fundedCount = projectBriefs.filter((brief) => brief.funding === 'paid').length

  useEffect(() => {
    const handleBack = () => setFilters(readBoardFilters(window.location.search))
    window.addEventListener('popstate', handleBack)
    return () => window.removeEventListener('popstate', handleBack)
  }, [])

  function changeFilter(key, value) {
    const next = key === 'reset' ? readBoardFilters() : { ...filters, [key]: value }
    setFilters(next)
    window.history.replaceState(null, '', `${window.location.pathname}${boardQuery(next)}`)
  }

  return (
    <>
      <PageIntro eyebrow="Work & research" title="Find a useful place to contribute."
        body="Explore proposed projects, see what each would produce, and tell us where you could contribute or learn. Funded openings will appear here only when the payer and terms are confirmed.">
        <a className="button button--primary" href="/join/">Register interest</a>
        <a className="text-link" href="/transparency/">How the nonprofit model works</a>
      </PageIntro>
      <section className="page-section" aria-labelledby="board-title">
        <div className="shell">
          <div className="coop-board-heading">
            <div><p className="page-eyebrow">Project briefs & opportunities</p><h2 id="board-title">The work, with the terms visible.</h2></div>
            <p>{projectBriefs.length} proposed briefs · {fundedCount} funded openings</p>
          </div>
          <div className="coop-status-note">
            <strong>Planning stage</strong>
            <p>These are proposals for discussion, not job vacancies or requests to start unpaid work. A pilot needs a named coordinator, agreed scope, participation terms, and a confirmed funding plan before it starts.</p>
          </div>
          <form className="coop-filters" role="search" onSubmit={(event) => event.preventDefault()}>
            <div className="coop-field"><label htmlFor="brief-search">Search skills or project</label><input id="brief-search" type="search" value={filters.query} maxLength={160} placeholder="Try documentation or testing" onChange={(event) => changeFilter('query', event.target.value)} /></div>
            <div className="coop-field"><label htmlFor="brief-track">Program</label><select id="brief-track" value={filters.track} onChange={(event) => changeFilter('track', event.target.value)}><option value="all">Both co-ops</option><option value="work">Work & Skills Co-op</option><option value="research">Research Co-op</option></select></div>
            <div className="coop-field"><label htmlFor="brief-funding">Funding</label><select id="brief-funding" value={filters.funding} onChange={(event) => changeFilter('funding', event.target.value)}><option value="all">All funding states</option><option value="paid">Funded paid openings</option><option value="unfunded">Unfunded proposals</option></select></div>
            <button className="text-button coop-reset" type="button" onClick={() => changeFilter('reset')}>Clear filters</button>
          </form>
          <p className="coop-result-count" role="status" aria-live="polite">{matches.length} {matches.length === 1 ? 'brief matches' : 'briefs match'} your filters.</p>
          {matches.length ? <div className="coop-project-grid">{matches.map((brief) => (
            <article className="coop-project-card" key={brief.slug}>
              <div className="coop-card-meta"><span>{tracks[brief.track]}</span><span className="coop-status-label">{brief.fundingLabel}</span></div>
              <h3><a href={`/opportunities/${brief.slug}/`}>{brief.title}</a></h3>
              <p>{brief.summary}</p>
              <ul className="coop-skill-list" aria-label="Relevant skills">{brief.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              <p className="coop-commitment">{brief.commitment}</p>
              <a className="text-link" href={`/opportunities/${brief.slug}/`}>Read the project brief<span className="sr-only">: {brief.title}</span></a>
            </article>
          ))}</div> : <div className="coop-empty-state">
            <h3>{filters.funding === 'paid' ? 'No funded paid openings are listed yet.' : 'No briefs match these filters.'}</h3>
            <p>{filters.funding === 'paid' ? 'We will name the paying organization, compensation, scope, and dates when a funded opening is ready. You can register interest without agreeing to unpaid work.' : 'Try a broader search or tell us what you would like to learn or investigate.'}</p>
            <a className="button button--primary" href={`/join/${filters.track !== 'all' ? `?track=${filters.track}` : ''}`}>Register interest</a>
            <button className="text-button" type="button" onClick={() => changeFilter('reset')}>Show all proposed briefs</button>
          </div>}
        </div>
      </section>
    </>
  )
}
