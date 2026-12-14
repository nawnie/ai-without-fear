import assert from 'node:assert/strict'
import test from 'node:test'
import { formatNewsDate, getNewsBrief, newsBriefs } from '../src/data/news.js'

test('briefs have unique ISO dates, newest first', () => {
  const dates = newsBriefs.map((brief) => brief.date)
  assert.ok(dates.every((date) => /^\d{4}-\d{2}-\d{2}$/.test(date)))
  assert.equal(new Set(dates).size, dates.length)
  assert.deepEqual([...dates].sort().reverse(), dates)
})

test('every story has all four parts and at least one https source', () => {
  for (const brief of newsBriefs) {
    assert.ok(brief.title && brief.summary && brief.intro && brief.takeaway)
    assert.ok(brief.stories.length >= 3)
    const ids = brief.stories.map((story) => story.id)
    assert.equal(new Set(ids).size, ids.length)
    for (const story of brief.stories) {
      for (const field of ['tag', 'headline', 'happened', 'science', 'matters', 'notMean']) assert.ok(story[field]?.trim(), `${story.id} missing ${field}`)
      assert.ok(story.sources.length >= 1)
      assert.ok(story.sources.every((source) => source.label && /^https:\/\//.test(source.url)))
    }
  }
})

test('unknown dates do not resolve to a brief', () => {
  assert.equal(getNewsBrief('2099-01-01'), null)
  assert.equal(getNewsBrief('__proto__'), null)
  assert.equal(formatNewsDate('2026-12-11'), 'Friday, December 11, 2026')
})

test('follow-up stories link to an earlier brief that has that story', () => {
  for (const brief of newsBriefs) {
    for (const story of brief.stories.filter((item) => item.followUp)) {
      const earlier = getNewsBrief(story.followUp.date)
      assert.ok(earlier && earlier.date < brief.date, `${story.id} follow-up date`)
      assert.ok(earlier.stories.some((item) => item.id === story.followUp.id), `${story.id} follow-up story`)
    }
  }
})
