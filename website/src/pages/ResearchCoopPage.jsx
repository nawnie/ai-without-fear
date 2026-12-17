import PageIntro from '../components/PageIntro.jsx'

const proposedStudies = [
  {
    title: 'What can ordinary hardware actually do?',
    body: 'Compare a defined task on available consumer hardware. Record the model and software versions, settings, memory use, completion time, and output quality so someone else can repeat the measurement.',
    tools: [
      { label: 'AI model memory fit', href: 'https://aiembeddedsystems.com/tools/model-fit/' },
      { label: 'Inference efficiency', href: 'https://aiembeddedsystems.com/tools/efficiency/' },
      { label: 'PC electricity cost', href: 'https://aiembeddedsystems.com/tools/electricity/' },
      { label: 'Local vs cloud AI', href: 'https://aiembeddedsystems.com/tools/local-vs-cloud/' },
    ],
  },
  {
    title: 'Does this task benefit from AI?',
    body: 'Compare an AI-assisted workflow with an ordinary checklist or automation using the same public or fictional inputs. Count corrections and review time as part of the work.',
  },
  {
    title: 'Can more people use the result?',
    body: 'Test a guide or interface with keyboard navigation, enlarged text, and plain-language instructions. With participants’ consent, document where a task becomes confusing or inaccessible.',
  },
]

export default function ResearchCoopPage() {
  return (
    <>
      <PageIntro
        eyebrow="Proposed Research Co-op"
        title="Ask a useful question. Leave a result others can check."
        body="A proposed public-interest research program within AI Without Fear’s nonprofit mission. Community members, builders, and researchers would investigate practical questions and share the methods, limitations, and findings."
      >
        <a className="button button--primary" href="/opportunities/?track=research">Explore research proposals</a>
        <a className="text-link" href="/join/?track=research">Share your interest</a>
      </PageIntro>

      <section className="page-section page-section--paper" aria-labelledby="research-proposals-title">
        <div className="shell editorial-split">
          <div className="section-label">
            <p className="page-eyebrow">Proposed starting questions</p>
            <h2 id="research-proposals-title">Small enough to test. Useful enough to share.</h2>
            <p>These are candidate studies, not active experiments or published results. Each needs a named lead, agreed method, and confirmed resources before it starts.</p>
          </div>
          <div className="coop-research-briefs">
            {proposedStudies.map((study) => (
              <article className="coop-research-brief" key={study.title}>
                <h3>{study.title}</h3>
                <p>{study.body}</p>
                {study.tools && (
                  <p className="coop-tools">
                    Free planning calculators from AI Embedded Systems:{' '}
                    {study.tools.map((tool, index) => (
                      <span key={tool.href}>{index > 0 && ', '}<a href={tool.href} target="_blank" rel="noreferrer">{tool.label}</a></span>
                    ))}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" aria-labelledby="research-method-title">
        <div className="shell editorial-split">
          <div className="section-label">
            <p className="page-eyebrow">A repeatable method</p>
            <h2 id="research-method-title">Decide what counts before seeing the result.</h2>
          </div>
          <ol className="large-steps">
            <li>
              <strong>Write the question and comparison</strong>
              <span>State who benefits, what will be measured, the baseline, and what would change your conclusion. Agree on a realistic scope and stop point.</span>
            </li>
            <li>
              <strong>Keep the evidence usable</strong>
              <span>Use permitted data. Record versions, hardware, settings, inputs, and failures. Share enough of the procedure to support a rerun without exposing private information.</span>
            </li>
            <li>
              <strong>Invite a check, then publish the limits</strong>
              <span>A second person should review the method and attempt reproduction where practical. Report unsuccessful and inconclusive findings as clearly as promising ones.</span>
            </li>
          </ol>
        </div>
      </section>

      <section className="page-section page-section--paper" aria-labelledby="research-participation-title">
        <div className="shell editorial-split">
          <div className="section-label">
            <p className="page-eyebrow">Participation and resources</p>
            <h2 id="research-participation-title">Agree on credit, costs, and publication.</h2>
          </div>
          <div className="partner-paths">
            <article>
              <h3>Contributions need more than code</h3>
              <p>Proposed roles include defining a community problem, reviewing sources, running a bounded test, checking accessibility, and explaining the findings. Required skills and time belong in each brief.</p>
            </article>
            <article>
              <h3>Credit is decided together</h3>
              <p>Agree on contributor credit, consent, reuse rights, and publication permission before collecting evidence. The intended output is a public method and findings, with private data removed.</p>
            </article>
            <article>
              <h3>Funding has to exist first</h3>
              <p>No grant, compute allocation, or paid research position is guaranteed. An approved project budget may pay contributors under written terms. Nobody is expected to buy equipment or absorb undeclared costs.</p>
            </article>
            <article>
              <h3>The public purpose stays visible</h3>
              <p>Proposals should name a community benefit. Voluntary research is not unpaid commercial client delivery, and participation does not confer equity or profit shares.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-band" aria-labelledby="research-interest-title">
        <div className="shell contact-band-layout">
          <div>
            <h2 id="research-interest-title">Bring a question worth testing.</h2>
            <p>The research co-op is in development. Share the question, who it could help, and what you could contribute. Read the <a href="/transparency/">status and participation principles</a> before making a commitment.</p>
          </div>
          <div className="contact-band-action">
            <a className="button button--coral" href="/join/?track=research">Share your interest</a>
          </div>
        </div>
      </section>
    </>
  )
}
