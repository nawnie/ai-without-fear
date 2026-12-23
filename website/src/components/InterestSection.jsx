import { contactEmail, contactHref } from '../data/content.js'

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}
export default function InterestSection() {
  return (
    <section className="interest-section" aria-labelledby="interest-title">
      <div className="shell interest-layout">
        <div>
          <h2 id="interest-title">Would this help your community?</h2>
          <p>
            We’re gathering interest before we schedule a cohort. Tell us who you serve, what your team wants
            help with, and what responsible AI use should look like in your community.
          </p>
          <a className="button button--coral" href={contactHref}>
            <MailIcon />
            Request information
          </a>
          <a className="contact-email" href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <p className="commitment-note">A note of interest is not a commitment.</p>
        </div>
        <figure className="cora-mascot">
          <img
            src="/assets/cora-firefly-640.webp"
            alt="Cora, a friendly illustrated robot, holding out a hand beneath a glowing firefly"
            width="640"
            height="640"
            loading="lazy"
          />
          <figcaption>Meet Cora, our friendly guide for learning without the hype.</figcaption>
        </figure>
      </div>
    </section>
  )
}
