import { describe, expect, it } from 'vitest'
import { formatMetadataErrors, parseMetadataErrors } from '@/cms-core/catalog/errors'
import {
  isAllowedUrl,
  normalizeDate,
  unknownTaxonomyTerms,
  validateFieldSchema,
  validateMetadata,
} from '@/cms-core/catalog/validator'
import type { CatalogFieldDef } from '@/contracts/catalog'

const SAMPLE_SCHEMA: CatalogFieldDef[] = [
  { name: 'edition', label: 'Edition', type: 'number', required: true },
  {
    name: 'stage',
    label: 'Stage',
    type: 'select',
    required: true,
    options: [
      { value: 'stage_1', label: 'Stage 1' },
      { value: 'stage_2', label: 'Stage 2' },
    ],
  },
  { name: 'examDate', label: 'Exam Date', type: 'date' },
  { name: 'isPublished', label: 'Published', type: 'boolean' },
  { name: 'externalUrl', label: 'URL', type: 'url' },
  { name: 'speaker', label: 'Speaker', type: 'localized_text' },
  { name: 'dataset', label: 'Dataset', type: 'asset' },
  { name: 'code', label: 'Code', type: 'text' },
]

describe('validateFieldSchema', () => {
  it('accepts valid field definitions', () => {
    expect(validateFieldSchema(SAMPLE_SCHEMA)).toEqual([])
  })

  it('rejects reserved, invalid, and duplicate field names', () => {
    const errors = validateFieldSchema([
      { name: 'title', label: 'Title', type: 'text' },
      { name: '1bad', label: 'Bad', type: 'text' },
      { name: 'custom', label: 'A', type: 'text' },
      { name: 'custom', label: 'B', type: 'text' },
      { name: 'emptySelect', label: 'Empty', type: 'select', options: [] },
    ])
    expect(errors.length).toBe(4)
    expect(errors.some((e) => e.includes('reserved'))).toBe(true)
    expect(errors.some((e) => e.includes('duplicate'))).toBe(true)
    expect(errors.some((e) => e.includes('at least one option'))).toBe(true)
  })
})

describe('validateMetadata', () => {
  it('validates, coerces, and strips unknown metadata fields', () => {
    const res = validateMetadata(SAMPLE_SCHEMA, {
      edition: '3',
      stage: 'stage_1',
      examDate: '2026-11-27T09:00:00Z',
      isPublished: 'true',
      externalUrl: 'https://iroai.ir/file.pdf',
      speaker: { fa: '  دکتر الف  ', en: 'Dr. A' },
      dataset: { id: '10', provider: 'local', url: '/api/assets/file/x.csv', extraField: 'ignored' },
      code: 42,
      unknownKey: 'should-be-stripped',
    })
    expect(res.success).toBe(true)
    if (res.success) {
      expect(res.data).toEqual({
        edition: 3,
        stage: 'stage_1',
        examDate: '2026-11-27',
        isPublished: true,
        externalUrl: 'https://iroai.ir/file.pdf',
        speaker: { fa: 'دکتر الف', en: 'Dr. A' },
        dataset: { id: '10', provider: 'local', url: '/api/assets/file/x.csv' },
        code: '42',
      })
    }
  })

  it('reports field-level errors for missing required and malformed values', () => {
    const res = validateMetadata(SAMPLE_SCHEMA, {
      stage: 'invalid_stage',
      examDate: '2026-02-30',
      externalUrl: 'javascript:alert(1)',
    })
    expect(res.success).toBe(false)
    if (!res.success) {
      const formatted = formatMetadataErrors(res.errors)
      const parsed = parseMetadataErrors(formatted)
      expect(parsed.edition).toBe('Required')
      expect(parsed.stage).toContain('Must be one of')
      expect(parsed.examDate).toContain('date')
      expect(parsed.externalUrl).toContain('URL')
    }
  })
})

describe('date, url, and taxonomy helpers', () => {
  it('normalizes valid calendar dates and rejects invalid ones', () => {
    expect(normalizeDate('2026-09-23')).toBe('2026-09-23')
    expect(normalizeDate('2026-02-29')).toBeNull()
    expect(normalizeDate('not-a-date')).toBeNull()
  })

  it('allows relative paths and http(s) URLs only', () => {
    expect(isAllowedUrl('/fa/soalat')).toBe(true)
    expect(isAllowedUrl('https://aiolympiad.github.io/file.pdf')).toBe(true)
    expect(isAllowedUrl('//evil.example/x')).toBe(false)
    expect(isAllowedUrl('javascript:alert(1)')).toBe(false)
  })

  it('flags unknown taxonomy terms', () => {
    expect(unknownTaxonomyTerms(['a', 'c'], [{ value: 'a' }, { value: 'b' }])).toEqual(['c'])
  })
})
