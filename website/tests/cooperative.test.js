import assert from 'node:assert/strict'
import test from 'node:test'
import { boardQuery, filterBriefs, getBrief, makeInterestDraft, projectBriefs, readBoardFilters } from '../src/data/cooperative.js'
import { makeContactHref } from '../src/data/content.js'

test('paid filter never presents an unfunded proposal as a paid opening', () => {
  assert.equal(filterBriefs(projectBriefs, { funding: 'paid' }).length, 0)
  assert.ok(projectBriefs.every((brief) => brief.status === 'proposal' && brief.funding === 'unfunded'))
})

test('track, funding and search apply together; empty results remain empty', () => {
  assert.deepEqual(filterBriefs(projectBriefs, { track: 'work', funding: 'unfunded', query: 'data DESIGN' }).map((brief) => brief.slug), ['community-work-sample'])
  assert.equal(filterBriefs(projectBriefs, { track: 'work', query: 'benchmarking' }).length, 0)
})

test('untrusted query parameters cannot select invented funding states or programs', () => {
  assert.deepEqual(readBoardFilters('?track=__proto__&funding=guaranteed&q=hello'), { track: 'all', funding: 'all', query: 'hello' })
  assert.equal(readBoardFilters(`?q=${'a'.repeat(500)}`).query.length, 160)
})

test('shareable filters preserve literal search text and do not add personal form fields', () => {
  const filters = { track: 'research', funding: 'unfunded', query: 'testing & writing' }
  assert.deepEqual(readBoardFilters(boardQuery(filters)), filters)
  assert.equal(boardQuery(readBoardFilters()), '')
})

test('interest draft preserves selected proposal and makes its funding state explicit', () => {
  const draft = makeInterestDraft({ interest: 'research', brief: 'consumer-hardware-baseline', message: 'I can document a repeatable test.', availability: 'Two short sessions a week' })
  assert.match(draft.subject, /Research Co-op/)
  assert.match(draft.body, /proposed, currently unfunded/)
  assert.match(draft.body, /Two short sessions a week/)
  assert.match(draft.body, /not an application for a confirmed job/)
})

test('unknown brief and program values do not become trusted message subjects', () => {
  assert.equal(getBrief('guaranteed-job'), undefined)
  for (const interest of ['<script>alert(1)</script>', '__proto__', 'constructor']) {
    const draft = makeInterestDraft({ interest, brief: 'guaranteed-job' })
    assert.equal(draft.subject, 'AI Without Fear — Work & Skills Co-op')
  }
})

test('email text is encoded as body data, not extra mailto recipients', () => {
  const draft = makeInterestDraft({ message: 'Question &bcc=another@example.com\nUnicode: café' })
  const href = makeContactHref(draft.subject, [draft.body])
  const parsed = new URL(href)
  assert.equal(parsed.searchParams.has('bcc'), false)
  assert.equal(parsed.searchParams.get('body'), draft.body)
})
