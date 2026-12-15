export const LOCALES = ['fa', 'en'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'fa'
export const LOCALE_DIR: Record<Locale, 'rtl' | 'ltr'> = { fa: 'rtl', en: 'ltr' }
export const LOCALE_LABEL: Record<Locale, string> = { fa: 'فارسی', en: 'English' }
export const LOCALE_COOKIE = 'portal-locale'

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/** Value stored per locale (used for `localized_text` catalog metadata). */
export type LocalizedValue<T = string> = Partial<Record<Locale, T>>
