// Adapted from the recovered v0.3 SessionOnePage and SessionTwoPage exercises.
// These are contextual workshop suggestions, not compliance determinations.
export const sessionExercises = {
  'session-1': {
    id: 'task-sorting',
    title: 'Useful now, needs safeguards, or do not use yet?',
    introduction: 'Sort six everyday tasks, then compare your choice with the suggested classification and its reasoning.',
    reminder: '“Useful now” still means an approved tool, permitted information, and routine human review. Some tasks need additional checks before the result can be used.',
    hint: 'Ask who could be affected, what information is involved, and whether someone can check and correct the result.',
    completion: 'Choose one task from your own setting. Name the allowed information, the human reviewer, and the point where the work must pause.',
    options: [
      { id: 'useful', label: 'Useful now', description: 'Approved, low-impact work with routine human review.' },
      { id: 'safeguards', label: 'Needs safeguards', description: 'Add specific checks, permission, or a suitable reviewer.' },
      { id: 'stop', label: 'Do not use yet', description: 'Pause the proposed use until the problem is resolved.' },
    ],
    scenarios: [
      {
        id: 'event-drafts',
        prompt: 'Use an approved tool to draft three event descriptions from approved public facts. A person will check them before publishing.',
        answer: 'useful',
        reasoning: 'This is a bounded drafting task with permitted inputs and a review step already in place. Check names, dates, access details, and tone before using a draft.',
      },
      {
        id: 'council-summary',
        prompt: 'Prepare an AI summary of a public council agenda for a newsletter. No source-checking process has been agreed yet.',
        answer: 'safeguards',
        reasoning: 'Agree on a source check before publication. Compare the summary with the original, preserve important qualifications, and label it as a summary rather than the official agenda.',
      },
      {
        id: 'eligibility-decision',
        prompt: 'Let an AI system make the final decision on whether a client receives emergency assistance, without an accountable human decision process.',
        answer: 'stop',
        reasoning: 'Pause this proposed delegation. An eligibility decision can affect someone’s access to essential help. The organization needs an accountable decision process and appropriate review, not an unchecked model verdict.',
      },
      {
        id: 'plain-language-handout',
        prompt: 'Rewrite a public handout containing safety instructions at a lower reading level. The plan does not yet include review by someone who understands the instructions.',
        answer: 'safeguards',
        reasoning: 'Add a suitable content reviewer before using the rewritten handout. Simpler wording can accidentally change a warning, exception, or required step; compare the meaning with the original.',
      },
      {
        id: 'private-donor-records',
        prompt: 'Upload private donor records into an unapproved public chatbot to generate fundraising ideas.',
        answer: 'stop',
        reasoning: 'Do not upload these records into that tool. Use fictional examples for practice, or first establish a separately authorized workflow with appropriate data controls.',
      },
      {
        id: 'fictional-brainstorm',
        prompt: 'Brainstorm volunteer-recruitment themes in an approved tool using entirely fictional examples. The team will choose and review any idea it uses.',
        answer: 'useful',
        reasoning: 'This is a reversible brainstorming task with fictional inputs and a human decision. Review the ideas for tone, accuracy, and fit before putting them into real material.',
      },
    ],
  },
  'session-2': {
    id: 'data-traffic-light',
    title: 'Green, yellow, or red?',
    introduction: 'Classify six examples before deciding what belongs in an AI tool. Select a category to reveal the suggested answer and the reason for it.',
    reminder: 'The traffic light is a workshop aid. Permission depends on the information, purpose, tool, account, and organizational rules; this exercise does not establish legal or security compliance.',
    hint: 'If the source, sensitivity, or permission is unclear, pause and ask the person responsible for the information.',
    completion: 'List information categories your organization handles without copying the records themselves. Name who can approve a proposed use and how someone asks for that review.',
    options: [
      { id: 'green', label: 'Green', description: 'Public or fictional information permitted for this use.' },
      { id: 'yellow', label: 'Yellow', description: 'Internal or uncertain information that needs review.' },
      { id: 'red', label: 'Red', description: 'Sensitive records or credentials that need protection.' },
    ],
    scenarios: [
      {
        id: 'published-event',
        prompt: 'Published event dates, times, locations, and access details, approved for reuse in a public announcement.',
        answer: 'green',
        reasoning: 'The information is public and permitted for this purpose. An approved tool and a check against the current event details are still needed.',
      },
      {
        id: 'internal-budget',
        prompt: 'An unpublished draft budget with no names, account numbers, or protected program details. Permission to share it with an AI tool has not been decided.',
        answer: 'yellow',
        reasoning: 'Removing identifiers does not make an internal document public. Confirm the purpose, tool, and permission with the responsible owner before sharing it.',
      },
      {
        id: 'client-intake',
        prompt: 'A real client intake form containing contact details and health information.',
        answer: 'red',
        reasoning: 'This combines identifying and sensitive personal information. Keep the record out of workshop tools and unapproved AI systems; any real use needs a separately authorized process and appropriate controls.',
      },
      {
        id: 'invented-schedule',
        prompt: 'A volunteer schedule created entirely from invented names and events for this workshop. It contains no real personal information.',
        answer: 'green',
        reasoning: 'Entirely fictional examples are suitable practice material when the tool and use are approved. Check that no real records were copied into the example.',
      },
      {
        id: 'internal-plans',
        prompt: 'Internal meeting notes about a possible program expansion, with no personal records or protected details. External sharing has not been approved.',
        answer: 'yellow',
        reasoning: 'These are non-public plans. Ask the information owner about the purpose and approved tool before sharing. If closer review reveals sensitive details, classify those more restrictively.',
      },
      {
        id: 'account-credentials',
        prompt: 'A real password, API key, access token, or account recovery code.',
        answer: 'red',
        reasoning: 'These values can grant account access. Keep them out of general AI prompts and workshop examples. Use a clearly fictional placeholder when explaining a credential field.',
      },
    ],
  },
}
