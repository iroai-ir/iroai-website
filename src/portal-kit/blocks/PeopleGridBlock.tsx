import type { PeopleGridBlockData } from '@/contracts/blocks'
import type { Locale } from '@/contracts/locales'
import { resolveAssetUrl } from '@/asset-bridge/server'
import { entryToPerson, PersonCardView, type PersonCardData } from '../catalog/parts'
import { sortEntries } from '../catalog/query'
import { getCatalogEntries, resolveCatalogRef } from '../data'
import type { Dictionary } from '../i18n'
import { resolveCustomUrl } from '../links/resolveLink'

/** Directory grid populated either manually or from a people-typed catalog. */
export async function PeopleGridBlock({
  block,
  locale,
  t,
}: {
  block: PeopleGridBlockData
  locale: Locale
  t: Dictionary
}) {
  let people: PersonCardData[] = []

  if (block.source === 'catalog' && block.catalog) {
    const catalog = await resolveCatalogRef(block.catalog, locale)
    if (catalog) {
      let entries = await getCatalogEntries(locale, catalog)
      if (block.metadataField && block.metadataValue) {
        entries = entries.filter((e) => String(e.metadata?.[block.metadataField!] ?? '') === block.metadataValue)
      }
      const sorted = sortEntries(entries, catalog, null, locale)
      people = sorted.map((e) => entryToPerson(catalog, e, locale, t))
    }
  } else {
    people = (block.people ?? []).map((p) => {
      const link = resolveCustomUrl(p.profileUrl, locale)
      return {
        name: p.name,
        lines: [p.role, p.affiliation].filter((x): x is string => !!x),
        avatarUrl: resolveAssetUrl(p.avatar),
        href: link?.href ?? null,
        external: link?.external ?? false,
      }
    })
  }

  if (!people.length) return null

  return (
    <div className="pk-container pk-section">
      {block.heading || block.intro ? (
        <header className="pk-section__head">
          {block.heading ? <h2 className="pk-section__title">{block.heading}</h2> : null}
          {block.intro ? <p className="pk-section__intro">{block.intro}</p> : null}
        </header>
      ) : null}
      <ul className="pk-people" data-columns={block.columns || '4'}>
        {people.map((person, i) => (
          <li key={i}>
            <PersonCardView person={person} />
          </li>
        ))}
      </ul>
    </div>
  )
}
