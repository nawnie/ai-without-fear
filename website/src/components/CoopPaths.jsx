export default function CoopPaths() {
  return (
    <section className="coop-pathways" aria-labelledby="coop-paths-title">
      <div className="shell">
        <div className="coop-section-heading">
          <p className="page-eyebrow">One public purpose. Different ways in.</p>
          <h2 id="coop-paths-title">Learn something. Build something. Share what you find.</h2>
          <p>Free learning is the foundation. The proposed co-ops connect that learning to useful work and questions worth investigating.</p>
        </div>
        <div className="coop-path-grid">
          <article>
            <p className="coop-kicker">Start learning</p>
            <h3>Understand the tools.</h3>
            <p>Use the six-session lab and free guides to practice with clear boundaries and human review.</p>
            <a className="text-link" href="/programs/">Explore the learning lab</a>
          </article>
          <article>
            <p className="coop-kicker">Work & Skills Co-op</p>
            <h3>Build toward paid work.</h3>
            <p>Develop useful skills, create a work sample, and connect with paid opportunities when funding and terms are confirmed.</p>
            <a className="text-link" href="/work-coop/">Explore the work co-op</a>
          </article>
          <article>
            <p className="coop-kicker">Research Co-op</p>
            <h3>Test what actually works.</h3>
            <p>Investigate practical AI questions, document the method, and share results others can check.</p>
            <a className="text-link" href="/research/">Explore the research co-op</a>
          </article>
        </div>
        <p className="coop-footnote">The co-ops are in development. Project briefs show their current funding and readiness.</p>
      </div>
    </section>
  )
}
