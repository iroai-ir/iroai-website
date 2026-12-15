import type { Locale } from '@/contracts/locales'
import { PERSIAN_DIGITS } from '../i18n/fa'

/** Intl locale tags. Persian uses the Solar Hijri (Jalali) calendar and Persian digits. */
export const INTL_DATE_LOCALE: Record<Locale, string> = {
  fa: 'fa-IR-u-ca-persian-nu-arabext',
  en: 'en-GB',
}
export const INTL_NUMBER_LOCALE: Record<Locale, string> = {
  fa: 'fa-IR-u-nu-arabext',
  en: 'en-US',
}

export type DateStyle = 'long' | 'medium' | 'short' | 'year' | 'monthYear'

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/

/** Parse an ISO date (`yyyy-mm-dd`) or datetime. Date-only values are pinned to UTC noon so the
 * calendar day never shifts with the server time zone. */
export function parseDate(value: string | Date | null | undefined): Date | null {
  if (!value) return null
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value
  const trimmed = value.trim()
  const m = DATE_ONLY.exec(trimmed)
  const date = m
    ? new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12))
    : new Date(trimmed)
  return Number.isNaN(date.getTime()) ? null : date
}

const DATE_OPTIONS: Record<DateStyle, Intl.DateTimeFormatOptions> = {
  long: { year: 'numeric', month: 'long', day: 'numeric' },
  medium: { year: 'numeric', month: 'short', day: 'numeric' },
  short: { year: 'numeric', month: '2-digit', day: '2-digit' },
  year: { year: 'numeric' },
  monthYear: { year: 'numeric', month: 'long' },
}

const dateFormatters = new Map<string, Intl.DateTimeFormat>()

/** Format a date for display. `fa` -> Jalali calendar with Persian digits, `en` -> Gregorian. */
export function formatDate(
  value: string | Date | null | undefined,
  locale: Locale,
  style: DateStyle = 'long',
): string {
  const date = parseDate(value)
  if (!date) return typeof value === 'string' ? value : ''
  const key = `${locale}:${style}`
  let fmt = dateFormatters.get(key)
  if (!fmt) {
    fmt = new Intl.DateTimeFormat(INTL_DATE_LOCALE[locale], { ...DATE_OPTIONS[style], timeZone: 'UTC' })
    dateFormatters.set(key, fmt)
  }
  return fmt.format(date)
}

/** Machine-readable value for `<time dateTime>`. */
export function toIsoDate(value: string | Date | null | undefined): string | undefined {
  const date = parseDate(value)
  return date ? date.toISOString().slice(0, 10) : undefined
}

export function formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions): string {
  if (!Number.isFinite(value)) return String(value)
  return new Intl.NumberFormat(INTL_NUMBER_LOCALE[locale], options).format(value)
}

/** Convert ASCII digits inside free text to the locale's digits (Persian digits for `fa`). */
export function localizeDigits(text: string, locale: Locale): string {
  if (locale !== 'fa') return text
  return text.replace(/[0-9]/g, (d) => PERSIAN_DIGITS[Number(d)]!)
}

/** Convert Persian/Arabic-Indic digits back to ASCII (search and numeric parsing). */
export function toAsciiDigits(text: string): string {
  return text
    .replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
}

const SIZE_UNITS = ['B', 'KB', 'MB', 'GB'] as const

export function formatBytes(bytes: number | null | undefined, locale: Locale): string {
  if (bytes == null || !Number.isFinite(bytes) || bytes < 0) return ''
  let value = bytes
  let unit = 0
  while (value >= 1024 && unit < SIZE_UNITS.length - 1) {
    value /= 1024
    unit++
  }
  const digits = unit === 0 || value >= 100 ? 0 : 1
  return `${formatNumber(Number(value.toFixed(digits)), locale)} ${SIZE_UNITS[unit]}`
}

/** File extension label (`PDF`, `IPYNB`) from a MIME type or file name. */
export function formatLabel(mime?: string | null, name?: string | null): string {
  const fromName = name && /\.([a-z0-9]{1,6})$/i.exec(name)?.[1]
  if (fromName) return fromName.toUpperCase()
  if (!mime) return ''
  const sub = mime.split('/')[1] ?? ''
  const map: Record<string, string> = {
    pdf: 'PDF',
    zip: 'ZIP',
    'x-zip-compressed': 'ZIP',
    'svg+xml': 'SVG',
    jpeg: 'JPG',
    png: 'PNG',
    webp: 'WEBP',
    csv: 'CSV',
    'x-ipynb+json': 'IPYNB',
    json: 'JSON',
    plain: 'TXT',
  }
  return map[sub] ?? sub.toUpperCase().slice(0, 6)
}
