import type { DownloadItem, DownloadsBlockData } from '@/contracts/blocks'
import type { Locale } from '@/contracts/locales'
import { resolveAssetUrl } from '@/asset-bridge/server'
import { formatBytes, formatLabel, localizeDigits } from '../format'
import type { Dictionary } from '../i18n'
import { resolveCustomUrl } from '../links/resolveLink'

function resolveDownload(item: DownloadItem, locale: Locale) {
  const assetUrl = resolveAssetUrl(item.asset)
  const custom = !assetUrl ? resolveCustomUrl(item.url, locale) : null
  const href = assetUrl ?? custom?.href ?? null
  const format = item.format || formatLabel(item.asset?.mime, item.asset?.name)
  const size = item.size ? localizeDigits(item.size, locale) : formatBytes(item.asset?.size, locale)
  const date = item.dateLabel ? localizeDigits(item.dateLabel, locale) : ''
  return {
    href,
    external: !assetUrl && !!custom?.external,
    downloadName: assetUrl ? item.asset?.name || undefined : undefined,
    format: format ? format.toUpperCase() : '',
    size,
    date,
  }
}

/** Structured documents/downloads section in archival table or compact list variant. */
export function DownloadsBlock({
  block,
  locale,
  t,
}: {
  block: DownloadsBlockData
  locale: Locale
  t: Dictionary
}) {
  if (!block.items?.length) return null

  return (
    <div className="pk-container pk-section">
      {block.heading ? <h2 className="pk-section__title pk-section__title--spaced">{block.heading}</h2> : null}
      {block.variant === 'table' ? (
        <div className="pk-table-wrap" tabIndex={0} role="region" aria-label={block.heading || t.download}>
          <table className="pk-table pk-downloads-table">
            <thead>
              <tr>
                <th scope="col">{t.title}</th>
                <th scope="col">{t.format}</th>
                <th scope="col" className="pk-num">
                  {t.size}
                </th>
                <th scope="col" className="pk-num">
                  {t.date}
                </th>
                <th scope="col">{t.download}</th>
              </tr>
            </thead>
            <tbody>
              {block.items.map((item, i) => {
                const d = resolveDownload(item, locale)
                return (
                  <tr key={i}>
                    <th scope="row" className="pk-table__title">
                      <div>{item.title}</div>
                      {item.description ? <div className="pk-downloads__desc">{item.description}</div> : null}
                    </th>
                    <td>{d.format ? <span className="pk-badge">{d.format}</span> : '—'}</td>
                    <td className="pk-num">{d.size || '—'}</td>
                    <td className="pk-num">{d.date || '—'}</td>
                    <td>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="pk-btn pk-btn--secondary pk-btn--sm"
                          download={d.downloadName}
                          target={d.external ? '_blank' : undefined}
                          rel={d.external ? 'noopener noreferrer' : 'noopener'}
                        >
                          {t.download}
                        </a>
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <ul className="pk-downloads-list">
          {block.items.map((item, i) => {
            const d = resolveDownload(item, locale)
            return (
              <li key={i} className="pk-downloads-list__item">
                <div className="pk-downloads-list__info">
                  <div className="pk-downloads-list__title">{item.title}</div>
                  {item.description ? <p className="pk-downloads__desc">{item.description}</p> : null}
                  <div className="pk-downloads-list__meta">
                    {d.format ? <span className="pk-badge">{d.format}</span> : null}
                    {d.size ? <span className="pk-tabular">{d.size}</span> : null}
                    {d.date ? <span className="pk-tabular">{d.date}</span> : null}
                  </div>
                </div>
                {d.href ? (
                  <a
                    href={d.href}
                    className="pk-btn pk-btn--secondary pk-btn--sm"
                    download={d.downloadName}
                    target={d.external ? '_blank' : undefined}
                    rel={d.external ? 'noopener noreferrer' : 'noopener'}
                  >
                    {t.download}
                  </a>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
