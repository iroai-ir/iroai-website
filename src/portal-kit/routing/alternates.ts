import { LOCALES, type Locale } from '@/contracts/locales'
import { localizedPath } from '../links/resolveLink'

export type Alternates = Record<Locale, string>
type SlugMap = Partial<Record<Locale, string>>

/** Pick the slug for a locale, falling back to any other locale's slug (the portal resolves
 * foreign slugs and renders default-locale content with a fallback banner). */
export function slugFor(slugs: SlugMap, locale: Locale): string | undefined {
  return slugs[locale] ?? LOCALES.map((l) => slugs[l]).find(Boolean)
}

export function homeAlternates(): Alternates {
  return Object.fromEntries(LOCALES.map((l) => [l, localizedPath(l)])) as Alternates
}

export function docAlternates(slugs: SlugMap, parentSlugs?: SlugMap): Alternates {
  return Object.fromEntries(
    LOCALES.map((l) => [
      l,
      parentSlugs ? localizedPath(l, slugFor(parentSlugs, l), slugFor(slugs, l)) : localizedPath(l, slugFor(slugs, l)),
    ]),
  ) as Alternates
}
