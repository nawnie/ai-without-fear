import PageIntro from '../components/PageIntro.jsx'
import { makeContactHref } from '../data/content.js'

const resources = [
  {
    id: 'field-guide',
    title: 'Workforce AI Readiness Field Guide',
    format: 'PDF',
    length: '24 pages',
    href: '/resources/AIWF_Workforce_AI_Readiness_Field_Guide_2026.pdf',
    description: 'A plain-language guide for workers, educators, veteran organizations, public-service teams, nonprofits, and personal learning.',
    includes: [
      'AI concepts, useful prompts, and human-review checklists',
      'Data Traffic Light rules and practical first workflows',
      'Optional image, video, and local-AI reference chapters',
    ],
    action: 'Download the PDF guide',
  },
  {
    id: 'sessions-deck',
    title: 'Sessions 1 and 2 Presentation',
    format: 'PowerPoint',
    length: '24 slides',
    href: '/resources/AIWF_Sessions_1_2_Workforce_Readiness_Deck.pptx',
    description: 'An editable introduction to AI readiness for a workshop, team briefing, or public seminar, including rooms with skeptical learners.',
    includes: [
      'Speaker notes and facilitator prompts',
      'Task-sorting and data-classification activities',
      'Presenter and organization placeholders to adapt',
    ],
    action: 'Download the PowerPoint',
  },
  {
    id: 'traffic-light-poster',
    title: 'Data Traffic Light Poster',
    format: 'PDF',
    length: '1 page',
    href: '/resources/AIWF_Data_Traffic_Light_Poster.pdf',
    description: 'A printable reminder to classify information before putting it into an AI tool.',
    includes: [
      'Green, yellow, and red information categories',
      'Examples to discuss with your team',
      'A quick reference to keep beside the workshop',
    ],
    action: 'Download the poster',
  },
  {
    id: 'learner-handouts',
    title: 'Sessions 1 and 2 Learner Handouts',
    format: 'PDF',
    length: '2 pages',
    href: '/resources/AIWF_S1_S2_Learner_Handouts.pdf',
    description: 'Print a short set of practice sheets for participants working through the first two sessions.',
    includes: [
      'Task-sorting practice for Session 1',
      'Data-classification practice for Session 2',
      'Space to record decisions and questions',
    ],
    action: 'Download the handouts',
  },
]

const preparation = [
  {
    title: 'Practice with public or fictional material.',
    body: 'Choose examples the room can inspect safely. Keep real client records, personnel information, credentials, and other sensitive material out of practice prompts and slides.',
  },
  {
    title: 'Replace the presenter placeholders.',
    body: 'Add your presenter, organization, local examples, approved tools, and policy details. Name the person who reviews outputs and the contact for questions or incidents.',
  },
  {
    title: 'Keep the attribution and safety notes.',
    body: 'Keep AI Without Fear attribution visible when using or adapting the materials. Preserve the data-handling and human-review guidance, and identify changes you make for your audience.',
  },
  {
    title: 'Check technical references before teaching.',
    body: 'The 2026 guide carries model names, settings, and hardware figures from its source manual. Treat those sections as dated reference material and check current official documentation before using specific values in a session.',
  },
]

const learningPaths = [
  {
    label: 'Session 1',
    title: 'AI Without the Fog Machine',
    description: 'Build a useful mental model and practice deciding when to use, verify, or stop.',
    href: '/programs/session-1/',
  },
  {
    label: 'Session 2',
    title: 'The Data Traffic Light',
    description: 'Classify information before prompting and identify who can approve uncertain cases.',
    href: '/programs/session-2/',
  },
  {
    label: 'Guide library',
    title: 'Prepare the rest of the workshop',
    description: 'Find facilitator guidance, learner worksheets, the safety kit, and all six session guides.',
    href: '/guides/',
  },
]

const questionHref = makeContactHref('AI Without Fear resource question', [
  'Hi Shawn,',
  '',
  'I have a question about the workforce guide or Sessions 1 and 2 presentation.',
  '',
  'Material or activity:',
  'Audience or setting:',
  'Question:',
])

export default function ResourcesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Free public resources"
        title="Take the guide. Teach the first two sessions."
        body="Download the workforce field guide and editable presentation for personal learning, community workshops, or team training. Start with familiar tasks, make room for questions, and keep human judgment in charge."
      >
        <a className="button button--primary" href={resources[0].href} download>Download the PDF guide</a>
        <a className="text-link" href={resources[1].href} download>Download the PowerPoint</a>
      </PageIntro>

      <section className="page-section page-section--paper" aria-labelledby="resource-files-title">
        <div className="shell">
          <div className="section-label section-label--wide">
            <p className="page-eyebrow">The workforce resource kit</p>
            <h2 id="resource-files-title">The guide, slides, and practice sheets.</h2>
            <p>All four files are free to download and use for learning. Choose the guide for background, the deck to lead the first two sessions, and the poster and handouts for practice.</p>
          </div>
          <div className="resources-file-grid">
            {resources.map((resource) => (
              <article className="resources-file" key={resource.id} aria-labelledby={`${resource.id}-title`}>
                <div className="resources-file-meta">
                  <span>{resource.format}</span>
                  <span>{resource.length}</span>
                  <span>2026 edition</span>
                </div>
                <h3 id={`${resource.id}-title`}>{resource.title}</h3>
                <p>{resource.description}</p>
                <ul>
                  {resource.includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a className="button button--primary" href={resource.href} download>{resource.action}</a>
              </article>
            ))}
          </div>
          <p className="resources-mission">Sharing practical learning materials supports AI Without Fear&apos;s nonprofit mission: helping more people participate in AI with skills, judgment, and a voice in how it is used.</p>
        </div>
      </section>

      <section className="page-section" aria-labelledby="resource-preparation-title">
        <div className="shell editorial-split">
          <div className="section-label">
            <p className="page-eyebrow">Before you teach</p>
            <h2 id="resource-preparation-title">Make the material fit your room.</h2>
            <p>Use the exercises to build shared habits. Leave time for disagreement, source checks, and a clear decision about what needs a human review.</p>
            <a className="text-link" href="/guides/sources/">Open the source-checking references</a>
          </div>
          <ol className="resources-preparation">
            {preparation.map((item, index) => (
              <li key={item.title}>
                <span className="resources-step" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section page-section--worksheet" aria-labelledby="resource-online-title">
        <div className="shell">
          <div className="section-label section-label--wide">
            <p className="page-eyebrow">Continue online</p>
            <h2 id="resource-online-title">Open the part you need next.</h2>
          </div>
          <div className="resources-learning-grid">
            {learningPaths.map((item) => (
              <article key={item.href}>
                <p className="page-eyebrow">{item.label}</p>
                <h3><a href={item.href}>{item.title}</a></h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="resources-question">
            <div>
              <h3>A question about using the materials?</h3>
              <p>Tell us which activity you are adapting and who will be in the room.</p>
            </div>
            <div className="resources-question-action">
              <a className="text-link" href={questionHref}>Draft a resource question</a>
              <p>Opens your email app. Review the draft before sending.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
