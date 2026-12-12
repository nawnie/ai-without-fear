import assert from 'node:assert/strict'
import test from 'node:test'
import { languageGuide } from '../src/data/vibeCoding.js'
import { guideLibrary } from '../src/data/content.js'

test('language guide has every section filled in', () => {
  assert.ok(languageGuide.title && languageGuide.summary && languageGuide.intro && languageGuide.takeaway)
  assert.match(languageGuide.published, /^\d{4}-\d{2}-\d{2}$/)
  assert.ok(languageGuide.why.paragraphs.length >= 3)
  assert.ok(languageGuide.prompts.items.length >= 3)
  const ids = languageGuide.jobs.map((job) => job.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const job of languageGuide.jobs) {
    for (const field of ['job', 'fit', 'why', 'stack', 'watch']) assert.ok(job[field]?.trim(), `${job.id} missing ${field}`)
  }
})

test('language guide sources are https and the guide is listed in the library', () => {
  assert.ok(languageGuide.sources.length >= 5)
  assert.ok(languageGuide.sources.every((source) => source.label && /^https:\/\//.test(source.url)))
  assert.ok(guideLibrary.some((item) => item.href === languageGuide.path))
})
