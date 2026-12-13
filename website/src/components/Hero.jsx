export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="page-eyebrow coop-hero-eyebrow">Education · work · research</p>
          <h1>
            Learn AI. Build skills. Share what <em>works.</em>
          </h1>
          <p>
            Practical AI education, pathways toward paid work, and research people can inspect.
            We’re developing a community co-op for learners, builders, and the organizations they serve.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="/opportunities/">Explore the co-op</a>
            <a className="text-link" href="/guides/">Use the free guides</a>
          </div>
          <p className="nonprofit-note">A nonprofit education and research initiative in development.</p>
        </div>
        <figure className="hero-art">
          <img
            src="/assets/community-workshop.webp"
            srcSet="/assets/community-workshop-768.webp 768w, /assets/community-workshop.webp 1536w"
            sizes="(max-width: 900px) 100vw, 50vw"
            alt="A community facilitator and four adult learners talking around a workshop table"
            width="1536"
            height="1024"
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  )
}
