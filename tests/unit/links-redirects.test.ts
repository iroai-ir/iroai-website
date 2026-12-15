import { describe, expect, it } from 'vitest'
import { formatBytes, formatDate, formatLabel, localizeDigits, toAsciiDigits } from '@/portal-kit/format'
import { matchRedirect } from '@/portal-kit/links/redirects'
import { localizedPath, resolveCustomUrl, resolveLink, stripLocale } from '@/portal-kit/links/resolveLink'

describe('link resolution & redirects', () => {
  it('resolves internal, catalog, entry, and safe custom links per locale', () => {
    expect(localizedPath('fa', 'soalat', 'a b')).toBe('/fa/soalat/a%20b')
    expect(stripLocale('/fa/soalat')).toEqual({ locale: 'fa', rest: '/soalat' })
    expect(resolveCustomUrl('javascript:alert(1)', 'fa')).toBeNull()
    expect(resolveCustomUrl('/syllabus', 'en')).toEqual({ href: '/en/syllabus', external: false })
    expect(resolveCustomUrl('https://ioai-official.org', 'fa')).toEqual({
      href: 'https://ioai-official.org',
      external: true,
    })

    const resolved = resolveLink(
      {
        type: 'catalog',
        label: 'Archive',
        catalog: { id: 1, slug: 'problems' },
        query: 'stage=stage_1',
      },
      'en',
    )
    expect(resolved?.href).toBe('/en/problems?stage=stage_1')
  })

  it('matches exact and locale-less redirects without looping', () => {
    const rules = [
      { from: '/old-resources', to: '/manabe', statusCode: 301 as const },
      { from: '/fa/loop', to: '/fa/loop', statusCode: 301 as const },
    ]
    expect(matchRedirect('/fa/old-resources', rules)).toEqual({ location: '/fa/manabe', statusCode: 301 })
    expect(matchRedirect('/fa/loop', rules)).toBeNull()
  })
})

describe('bilingual date, number, and file label formatting', () => {
  it('formats Jalali dates in fa and Gregorian dates in en', () => {
    const faDate = formatDate('2026-09-23', 'fa', 'long')
    const enDate = formatDate('2026-09-23', 'en', 'long')
    expect(faDate).toContain('۱۴۰۵')
    expect(enDate).toContain('2026')
    expect(localizeDigits('2026', 'fa')).toBe('۲۰۲۶')
    expect(toAsciiDigits('۲۰۲۶')).toBe('2026')
  })

  it('formats byte sizes and file extensions', () => {
    expect(formatBytes(2048, 'en')).toBe('2 KB')
    expect(formatLabel('application/x-ipynb+json', 'starter.ipynb')).toBe('IPYNB')
    expect(formatLabel('application/pdf', null)).toBe('PDF')
  })
})
