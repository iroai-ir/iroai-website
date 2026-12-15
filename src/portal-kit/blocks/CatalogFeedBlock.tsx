import Link from 'next/link'
import type { CatalogFeedBlockData } from '@/contracts/blocks'
import type { Locale } from '@/contracts/locales'
import { CatalogItems } from '../catalog/layouts'
import { sortEntries } from '../catalog/query'
import { getCatalogEntries, resolveCatalogRef } from '../data'
import type { Dictionary } from '../i18n'
import { localizedPath } from '../links/resolveLink'

/** Live feed of entries from a dynamic catalog, filtered and rendered in the chosen layout. */
export async function CatalogFeedBlock({
  block,
  locale,
  t,
}: {
  block: CatalogFeedBlockData
  locale: Locale
  t: Dictionary
}) {
  const catalog = await resolveCatalogRef(block.catalog, locale)
  if (!catalog) return null

  const allEntries = await getCatalogEntries(locale, catalog)
  let filtered = allEntries
  if (block.taxonomyTerm) {
    filtered = filtered.filter((e) => (e.taxonomyTerms ?? []).includes(block.taxonomyTerm!))
  }
  if (block.metadataField && block.metadataValue) {
    filtered = filtered.filter((e) => String(e.metadata?.[block.metadataField!] ?? '') === block.metadataValue)
  }
  if (block.featuredOnly) {
    filtered = filtered.filter((e) => e.featured === true)
  }

  const sorted = sortEntries(filtered, catalog, null, locale)
  const items = sorted.slice(0, Math.max(1, block.limit || 6))
  const layout = block.layout && block.layout !== 'auto' ? block.layout : catalog.listLayout
  const viewAllHref = localizedPath(locale, catalog.slug)

  return (
    <div className="pk-container pk-section">
      <div className="pk-section__header-row">
        <div>
          {block.heading ? <h2 className="pk-section__title">{block.heading}</h2> : null}
          {block.intro ? <p className="pk-section__intro">{block.intro}</p> : null}
        </div>
        {block.showViewAll !== false ? (
          <Link href={viewAllHref} className="pk-view-all" prefetch={false}>
            {block.viewAllLabel || t.viewAll}
            <span aria-hidden="true" className="pk-view-all__arrow">
              →
            </span>
          </Link>
        ) : null}
      </div>
      {items.length ? (
        <CatalogItems catalog={catalog} entries={items} layout={layout} locale={locale} t={t} />
      ) : (
        <div className="pk-empty pk-empty--compact">
          <p>{t.emptyCatalog}</p>
        </div>
      )}
    </div>
  )
}
