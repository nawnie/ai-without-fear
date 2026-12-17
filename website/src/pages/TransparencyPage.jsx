import PageIntro from '../components/PageIntro.jsx'
import { contactEmail, makeContactHref } from '../data/content.js'

export default function TransparencyPage() {
  return (
    <>
      <PageIntro eyebrow="Purpose & transparency" title="Public benefit comes first."
        body="AI Without Fear is developing a nonprofit initiative for practical AI education, accessible pathways toward work, and public-interest research. These are the commitments guiding the proposed co-ops.">
        <a className="button button--primary" href="/opportunities/">Read the project briefs</a>
        <a className="text-link" href="/about/">About AI Without Fear</a>
      </PageIntro>
      <section className="page-section" aria-labelledby="transparency-status">
        <div className="shell editorial-split">
          <div className="section-label"><p className="page-eyebrow">Current status</p><h2 id="transparency-status">An initiative in development.</h2></div>
          <div className="plain-disclosure"><p>The proposed co-ops are gathering interest. No funded openings or scheduled co-op cohorts are announced on this site.</p><p>This website does not claim IRS recognition under section 501(c)(3), offer tax-deductible contributions, or collect donations.</p><p>“Co-op” describes working together and giving participants a voice in projects. It does not offer shares, profit distributions, or formal cooperative ownership.</p></div>
        </div>
      </section>
      <section className="page-section page-section--paper" aria-labelledby="program-commitments">
        <div className="shell editorial-split">
          <div className="section-label"><p className="page-eyebrow">Program design</p><h2 id="program-commitments">Useful work. Fair terms. Visible evidence.</h2></div>
          <div className="partner-paths">
            <article><h3>Choose a public purpose</h3><p>Each proposed project names who benefits, what participants learn or investigate, and what useful output can be shared. A private client’s production work belongs in a clearly identified commercial engagement.</p></article>
            <article><h3>Make participation possible</h3><p>Design bounded tasks, flexible handoffs, and clear entry requirements. Agree on support before recruiting; do not advertise mentoring or equipment that is not available.</p></article>
            <article><h3>State the money clearly</h3><p>Paid openings need a named payer, confirmed budget, compensation, and written scope. Program budgets can plan for real labor. Unfunded proposals are labeled, and an inquiry is not consent to volunteer.</p></article>
            <article><h3>Agree on credit and rights</h3><p>Before contributions begin, document ownership, reuse, publication, and attribution. Participants should know what they can show in a portfolio and what the public can use.</p></article>
            <article><h3>Keep findings independent</h3><p>Plan to publish methods, results, limitations, and corrections. A sponsor may support the work; it should not buy a favorable conclusion or suppress an inconvenient result.</p></article>
            <article><h3>Review conflicts openly</h3><p>Related-party payments, licenses, and services need disclosure and appropriate independent review. A fair price alone does not make a project serve the public.</p></article>
          </div>
        </div>
      </section>
      <section className="page-section" aria-labelledby="aes-relationship">
        <div className="shell editorial-split">
          <div className="section-label"><p className="page-eyebrow">Related projects</p><h2 id="aes-relationship">AI-WF and AES have different purposes.</h2></div>
          <div className="coop-prose"><p>Shawn O’Hagan works on both AI Without Fear and AI Embedded Systems (AES). The website credits AES for its development and currently uses Shawn’s AES business email for inquiries.</p><p>AI-WF’s proposed programs are for education, access, and public-interest research. AES provides commercial engineering and client services. Any shared infrastructure, services, intellectual property, or payments need clear written terms and conflict review before being relied on by the nonprofit.</p><p>The co-op model does not give AES exclusive access to participants, an automatic right to their work, or control over research findings. Projects should be chosen for their public value and may involve other organizations.</p></div>
        </div>
      </section>
      <section className="page-section page-section--paper" aria-labelledby="contact-privacy">
        <div className="shell editorial-split">
          <div className="section-label"><p className="page-eyebrow">Inquiries</p><h2 id="contact-privacy">You control what you send.</h2></div>
          <div className="coop-prose"><p>The interest form builds an email draft in your browser. It does not send the fields to an application database, create a public profile, or subscribe you to a mailing list.</p><p>If you open the draft in an email app or copy and send it, the message goes through your email provider to the contact below. The site host may process ordinary request and usage information; the form does not add tracking or transmit its draft fields to the host.</p><p><a href={makeContactHref('AI Without Fear program or privacy question')}>{contactEmail}</a></p><p>Use that address for a program question, a correction, or a request concerning an inquiry you already sent.</p></div>
        </div>
      </section>
      <section className="page-section" aria-labelledby="how-we-use-ai">
        <div className="shell editorial-split">
          <div className="section-label"><p className="page-eyebrow">Editorial method</p><h2 id="how-we-use-ai">How we use AI</h2></div>
          <div className="coop-prose"><p>AI helps write the briefs here, much like research once meant checking several sites and sources. We use more than one AI model, and when a story involves the company behind one model, a different model checks it. Then I read every brief, check it against the sources and decide what goes live. My job has shifted from writing every word to editing and fact-checking. If you spot a mistake, tell me and I’ll fix it.</p></div>
        </div>
      </section>
    </>
  )
}
