import type { Locale } from '@/contracts/locales'
import { en, type Dictionary } from './en'
import { fa } from './fa'

export type { Dictionary }

const DICTIONARIES: Record<Locale, Dictionary> = { fa, en }

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? en
}

/** Replace `{name}` placeholders. */
export function interpolate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  )
}
