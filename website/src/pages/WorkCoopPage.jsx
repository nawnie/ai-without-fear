import PageIntro from '../components/PageIntro.jsx'

const learningPath = [
  {
    title: 'Learn a useful skill',
    body: 'Start with the free guides and community lab material. Practice checking sources, handling information, and reviewing an AI-assisted task with public or fictional examples.',
  },
  {
    title: 'Make a contribution you can show',
    body: 'The proposed pilot would pair a small public-benefit project with a named reviewer. Agree on the task, time commitment, feedback, and permission to share the result before work begins.',
  },
  {
    title: 'Consider paid work when it is ready',
    body: 'Verified paid opportunities would state the budget, selection criteria, scope, and payment terms. Approved project funding may pay contributors; joining the co-op does not promise a job or income.',
  },
]

export default function WorkCoopPage() {
  return (
    <>
      <PageIntro
        eyebrow="Proposed Work & Skills Co-op"
        title="Learn together. Build something useful."
        body="A proposed part of AI Without Fear’s nonprofit mission: help people gain practical skills, contribute to community projects, and find fair access to paid opportunities when those opportunities are verified."
      >
        <a className="button button--primary" href="/opportunities/?track=work">Explore work proposals</a>
        <a className="text-link" href="/join/?track=work">Share your interest</a>
      </PageIntro>

      <section className="page-section page-section--paper" aria-labelledby="work-path-title">
        <div className="shell editorial-split">
          <div className="section-label">
            <p className="page-eyebrow">The proposed path</p>
            <h2 id="work-path-title">From practice to a piece of work you understand.</h2>
            <p>Possible first projects include a plain-language community guide, an accessible workshop handout, or a documented workflow tested with fictional records.</p>
          </div>
          <ol className="large-steps">
            {learningPath.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section" aria-labelledby="work-terms-title">
        <div className="shell editorial-split">
          <div className="section-label">
            <p className="page-eyebrow">Terms before tasks</p>
            <h2 id="work-terms-title">People need a clear deal.</h2>
          </div>
          <div className="partner-paths">
            <article>
              <h3>Learning time is visible</h3>
              <p>Each proposed project should separate practice, feedback, and delivery. A reviewer must be confirmed before a project is described as mentored.</p>
            </article>
            <article>
              <h3>Credit is agreed</h3>
              <p>Set contribution credit, reuse permission, and portfolio rights in advance. Private records and someone else’s work do not become portfolio material by default.</p>
            </article>
            <article>
              <h3>Paid and voluntary work are labeled</h3>
              <p>Voluntary participation would serve an agreed community or learning purpose. Commercial client work must have paid terms; it is not an unpaid practice assignment.</p>
            </article>
            <article>
              <h3>Access is part of the brief</h3>
              <p>The pilot would offer bounded tasks and state required hours, equipment, and live meetings. Share availability and access needs without disclosing medical details.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="page-section page-section--paper" aria-labelledby="work-status-title">
        <div className="shell editorial-split">
          <div className="section-label">
            <p className="page-eyebrow">Current status</p>
            <h2 id="work-status-title">An initiative in development.</h2>
          </div>
          <div className="plain-disclosure">
            <p>The co-op is a proposed collaboration program. No cohort, paid role, or mentor placement is promised by this page. “Co-op” describes participation and shared work; it does not offer equity, profit shares, or legal cooperative membership.</p>
            <p><a className="text-link" href="/transparency/">Read the status and participation principles</a></p>
            <p>You can begin now with the <a className="text-link" href="/guides/">free guides</a> or explore the <a className="text-link" href="/programs/">community lab curriculum</a>.</p>
          </div>
        </div>
      </section>

      <section className="contact-band" aria-labelledby="work-interest-title">
        <div className="shell contact-band-layout">
          <div>
            <h2 id="work-interest-title">What would you like to learn or contribute?</h2>
            <p>Share a skill, a community need, and the time you could give. An expression of interest helps shape the pilot; it does not enroll you or commit you to work.</p>
          </div>
          <div className="contact-band-action">
            <a className="button button--coral" href="/join/?track=work">Share your interest</a>
          </div>
        </div>
      </section>
    </>
  )
}
