import { useState } from 'react'
import PageIntro from '../components/PageIntro.jsx'
import { contactEmail, makeContactHref } from '../data/content.js'
import { getBrief, makeInterestDraft, projectBriefs } from '../data/cooperative.js'

function initialForm() {
  const params = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search)
  const selected = getBrief(params.get('brief'))
  const track = ['work', 'research', 'partner'].includes(params.get('track')) ? params.get('track') : 'work'
  return { name: '', interest: selected?.track || track, brief: selected?.slug || '', skills: '', availability: '', message: '' }
}

export default function JoinPage() {
  const [form, setForm] = useState(initialForm)
  const [draft, setDraft] = useState(null)
  const [copyStatus, setCopyStatus] = useState('')

  function update(key, value) {
    setForm((previous) => {
      const next = { ...previous, [key]: value }
      if (key === 'interest' && getBrief(next.brief)?.track !== value) next.brief = ''
      if (key === 'brief' && getBrief(value)) next.interest = getBrief(value).track
      return next
    })
    setDraft(null)
    setCopyStatus('')
  }

  function prepare(event) {
    event.preventDefault()
    if (!form.message.trim()) {
      event.currentTarget.elements.message.setCustomValidity('Tell us briefly what you would like to learn, contribute, or discuss.')
      event.currentTarget.elements.message.reportValidity()
      return
    }
    setDraft(makeInterestDraft(form))
    setCopyStatus('Draft prepared. Nothing has been sent.')
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(`To: ${contactEmail}\nSubject: ${draft.subject}\n\n${draft.body}`)
      setCopyStatus('Draft copied. Paste it into an email when you are ready.')
    } catch {
      setCopyStatus('Copy is unavailable here. Select and copy the draft text below.')
    }
  }

  return (
    <>
      <PageIntro eyebrow="Get involved" title="Tell us where you want to begin."
        body="A short expression of interest helps shape the first pilots. You can come to learn, contribute, or discuss a community partnership. No résumé or account is needed.">
        <a className="text-link" href="/opportunities/">Read the proposed project briefs</a>
      </PageIntro>
      <section className="page-section" aria-labelledby="interest-form-title">
        <div className="shell coop-join-layout">
          <div>
            <h2 id="interest-form-title">Prepare an email inquiry</h2>
            <p className="coop-form-intro">This form prepares a draft on your device. You choose whether to open it in your email app or copy it. It does not submit an application or send a message.</p>
            <form className="coop-interest-form" onSubmit={prepare}>
              <div className="coop-field"><label htmlFor="interest-name">Your name <span>(optional)</span></label><input id="interest-name" autoComplete="name" value={form.name} maxLength={80} onChange={(event) => update('name', event.target.value)} /></div>
              <div className="coop-field"><label htmlFor="interest-track">I’m interested in</label><select id="interest-track" value={form.interest} onChange={(event) => update('interest', event.target.value)}><option value="work">Work & Skills Co-op</option><option value="research">Research Co-op</option><option value="partner">Community / program partnership</option></select></div>
              <div className="coop-field"><label htmlFor="interest-brief">Proposed project <span>(optional)</span></label><select id="interest-brief" value={form.brief} onChange={(event) => update('brief', event.target.value)}><option value="">General interest / my own idea</option>{projectBriefs.filter((brief) => brief.track === form.interest).map((brief) => <option key={brief.slug} value={brief.slug}>{brief.title}</option>)}</select></div>
              <div className="coop-field"><label htmlFor="interest-skills">Skills or things you want to learn <span>(optional)</span></label><input id="interest-skills" value={form.skills} maxLength={240} onChange={(event) => update('skills', event.target.value)} /></div>
              <div className="coop-field"><label htmlFor="interest-time">Availability or preferred work pattern <span>(optional)</span></label><input id="interest-time" value={form.availability} maxLength={200} placeholder="For example: short sessions, mostly asynchronous" onChange={(event) => update('availability', event.target.value)} /><p className="coop-field-help">Describe what works for you. You do not need to explain medical or personal circumstances.</p></div>
              <div className="coop-field"><label htmlFor="interest-message">What would you like to learn, contribute, or discuss?</label><textarea id="interest-message" name="message" required rows={5} maxLength={1000} value={form.message} onChange={(event) => { event.target.setCustomValidity(''); update('message', event.target.value) }} /></div>
              <button className="button button--primary" type="submit">Prepare email draft</button>
            </form>
            <p className="coop-copy-status" role="status" aria-live="polite">{copyStatus}</p>
            {draft && <section className="coop-email-draft" aria-labelledby="draft-title">
              <h3 id="draft-title">Review your draft</h3>
              <p><strong>To:</strong> {contactEmail}</p><p><strong>Subject:</strong> {draft.subject}</p>
              <label htmlFor="email-draft">Message to copy or send</label><textarea id="email-draft" rows={14} readOnly value={draft.body} />
              <div className="coop-draft-actions"><a className="button button--primary" href={makeContactHref(draft.subject, [draft.body])}>Open draft in email app</a><button className="button button--outline" type="button" onClick={copyDraft}>Copy email draft</button></div>
              <p className="coop-footnote">Your email app handles sending. Opening or copying the draft does not register you automatically.</p>
            </section>}
          </div>
          <aside className="coop-terms" aria-labelledby="interest-expectations">
            <p className="page-eyebrow">What to expect</p><h2 id="interest-expectations">An honest starting point.</h2>
            <p>The co-ops are in development. The project board currently contains unfunded proposals, not confirmed jobs or scheduled cohorts.</p>
            <p>Participation, payment, credit, and reuse terms must be agreed before work begins. An inquiry does not commit you to unpaid work.</p>
            <h3>Where the email goes</h3>
            <p>The current contact is Shawn O’Hagan through the existing AES business inbox shown here. This shared contact does not make a program inquiry a commercial service order.</p>
            <p>Draft fields stay in this page’s memory until you open or copy the email. Reloading the page clears them. Please keep private records, credentials, and sensitive documents out of the inquiry.</p>
            <a className="text-link" href="/transparency/">Status, funding, and relationships</a>
          </aside>
        </div>
      </section>
    </>
  )
}
