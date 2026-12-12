export const tracks = {
  work: 'Work & Skills Co-op',
  research: 'Research Co-op',
}

// These are program proposals, not vacancies. A funded listing must name its
// payer, compensation, coordinator, dates, and agreed terms before publication.
export const projectBriefs = [
  {
    slug: 'community-work-sample',
    track: 'work',
    title: 'Build a useful community work sample',
    summary: 'Turn public or invented records into a checked report, a clear guide, or a small accessible tool.',
    skills: ['Documentation', 'Data review', 'Design', 'Automation'],
    commitment: 'Pilot estimate: 2–4 hours a week for 3 weeks, agreed before starting.',
    equipment: 'A browser and an ordinary computer. A paid AI subscription is not a prerequisite.',
    question: 'Can a learner complete a useful, reviewable task and explain where AI helped, failed, or was unnecessary?',
    publicBenefit: 'Create a reusable learning example for community organizations while helping participants demonstrate practical skills.',
    deliverables: ['A small work sample using public or synthetic information', 'A plain-language record of the checks and corrections', 'A portfolio summary with contribution credit and agreed reuse rights'],
    method: ['Agree on one audience and one bounded task with a mentor.', 'Try the task with ordinary tools first; add AI only where it helps.', 'Review the result against a short checklist and record the changes.'],
    acceptance: 'A reviewer can reproduce the steps, check the output against the example inputs, and see the participant’s own contribution.',
    startingPoints: [{ label: 'One Safe Workflow session', href: '/programs/session-6/' }, { label: 'Learner workbook', href: '/guides/workbook/' }],
  },
  {
    slug: 'consumer-hardware-baseline',
    track: 'research',
    title: 'Measure useful AI on ordinary hardware',
    summary: 'Design a repeatable comparison of a small, approved task on hardware people already have.',
    skills: ['Benchmarking', 'Testing', 'Documentation', 'Data review'],
    commitment: 'Pilot estimate: 2–4 hours a week for 4 weeks, with asynchronous handoffs.',
    equipment: 'An existing computer; the test plan must fit available hardware. No purchase or shared remote access is required.',
    question: 'Which measured tradeoffs matter when someone with a limited budget chooses a local AI workflow?',
    publicBenefit: 'Publish a method and bounded results that help people assess cost, speed, and usefulness without relying on advertising.',
    deliverables: ['A versioned test procedure and permitted example inputs', 'Run records with hardware, software, settings, timing, and failures', 'A public report that separates measurements from interpretation'],
    method: ['Choose a task, quality rubric, baseline, and stop conditions before testing.', 'Record the exact software, model artifact, settings, and hardware for each run.', 'Repeat the test and ask a second reviewer to check the evidence.'],
    acceptance: 'Another participant can repeat the procedure, understand the limits, and account for failed runs. A faster result is not automatically a better result.',
    startingPoints: [{ label: 'Tool and Vendor Check session', href: '/programs/session-4/' }, { label: 'Sources and further reading', href: '/guides/sources/' }],
    tools: [
      { label: 'AI model memory fit: will the model fit on this computer?', href: 'https://aiembeddedsystems.com/tools/model-fit/' },
      { label: 'Inference efficiency: tokens per joule and energy cost per million tokens', href: 'https://aiembeddedsystems.com/tools/efficiency/' },
      { label: 'PC electricity cost: what the test runs cost to power', href: 'https://aiembeddedsystems.com/tools/electricity/' },
      { label: 'Local vs cloud AI: compare with paying for an online service', href: 'https://aiembeddedsystems.com/tools/local-vs-cloud/' },
    ],
  },
  {
    slug: 'workflow-reality-check',
    track: 'research',
    title: 'Compare AI with a manual workflow',
    summary: 'Test one community task with and without AI, counting review and correction time as part of the work.',
    skills: ['Research design', 'Testing', 'Documentation', 'Data review'],
    commitment: 'Pilot estimate: 2–3 hours a week for 3 weeks. The final scope is agreed together.',
    equipment: 'A browser, a timer, and permitted public or invented examples. Tool costs must be agreed in advance.',
    question: 'Does AI improve this particular task after checking errors, accessibility, cost, and the time needed to correct it?',
    publicBenefit: 'Give small organizations a reusable way to decide when AI is helpful and when ordinary tools are enough.',
    deliverables: ['A comparison plan with an ordinary-tools baseline', 'A record of completion time, errors, corrections, and costs', 'A public decision guide that includes negative and inconclusive results'],
    method: ['Define what an acceptable result looks like before choosing the tool.', 'Use the same permitted examples for both approaches and record review time.', 'Explain what the small test can and cannot establish.'],
    acceptance: 'The report includes the baseline, all attempts, correction costs, and limits. The conclusion follows the evidence even when AI offers no benefit.',
    startingPoints: [{ label: 'Prompt, Review, Verify session', href: '/programs/session-3/' }, { label: 'Nonprofit AI safety kit', href: '/guides/safety-kit/' }],
  },
  {
    slug: 'accessible-ai-guides',
    track: 'research',
    title: 'Make an AI learning guide easier to use',
    summary: 'Review a public guide for plain language, keyboard access, clear instructions, and low-cost participation.',
    skills: ['Accessibility', 'Writing', 'Design', 'Testing'],
    commitment: 'Pilot estimate: 1–2 hours a week for 3 weeks, in short self-paced sessions.',
    equipment: 'A browser and the accessibility tools already available on the participant’s device.',
    question: 'Which changes help a new learner complete a task independently, and how can we document that improvement?',
    publicBenefit: 'Improve public educational material and publish a reusable review checklist.',
    deliverables: ['An issue log with repeatable steps and examples', 'A revised guide with a clear change history', 'A public review checklist and a candid account of untested access needs'],
    method: ['Select one guide and define the task a learner needs to complete.', 'Check the language and interface with a repeatable review procedure.', 'Retest changes; obtain a separate consent and privacy plan before recruiting people for a study.'],
    acceptance: 'Reported issues can be reproduced, changes can be compared with the original, and the report does not claim universal accessibility or formal conformance.',
    startingPoints: [{ label: 'Free guide library', href: '/guides/' }, { label: 'Facilitator guide', href: '/guides/facilitator/' }],
  },
].map((brief) => ({
  ...brief,
  status: 'proposal',
  funding: 'unfunded',
  fundingLabel: 'Unfunded proposal',
  location: 'Proposed: remote / asynchronous',
  coordinator: 'To be named before a pilot starts',
}))

export function getBrief(slug) {
  return projectBriefs.find((brief) => brief.slug === slug)
}

export function readBoardFilters(search = '') {
  const params = new URLSearchParams(search)
  return {
    track: Object.hasOwn(tracks, params.get('track')) ? params.get('track') : 'all',
    funding: ['paid', 'unfunded'].includes(params.get('funding')) ? params.get('funding') : 'all',
    query: (params.get('q') || '').slice(0, 160),
  }
}

export function filterBriefs(briefs, { track = 'all', funding = 'all', query = '' }) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return briefs.filter((brief) => {
    const searchable = [brief.title, brief.summary, ...brief.skills].join(' ').toLowerCase()
    return (track === 'all' || brief.track === track)
      && (funding === 'all' || brief.funding === funding)
      && words.every((word) => searchable.includes(word))
  })
}

export function boardQuery(filters) {
  const params = new URLSearchParams()
  if (filters.track !== 'all') params.set('track', filters.track)
  if (filters.funding !== 'all') params.set('funding', filters.funding)
  if (filters.query.trim()) params.set('q', filters.query.trim())
  const query = params.toString()
  return query ? `?${query}` : ''
}

export function makeInterestDraft({ name = '', interest = 'work', brief = '', skills = '', availability = '', message = '' }) {
  const project = getBrief(brief)
  const labels = { ...tracks, partner: 'Community / program partnership' }
  const purpose = Object.hasOwn(labels, interest) ? labels[interest] : tracks.work
  return {
    subject: `AI Without Fear — ${purpose}${project ? ` — ${project.title}` : ''}`,
    body: [
      'Hi Shawn,', '',
      `I’m interested in: ${purpose}.`,
      project ? `Project brief: ${project.title} (proposed, currently unfunded).` : 'Project brief: General expression of interest.',
      '', `Name: ${name.trim() || 'Not supplied'}`,
      `Skills or learning interests: ${skills.trim() || 'To discuss'}`,
      `Availability / preferred work pattern: ${availability.trim() || 'To discuss'}`,
      '', message.trim(), '',
      'I understand this is an inquiry, not an application for a confirmed job or a commitment to unpaid work.',
    ].join('\n'),
  }
}
