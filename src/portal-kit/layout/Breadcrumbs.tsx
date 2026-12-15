import Link from 'next/link'

export interface Crumb {
  label: string
  href?: string
}

/** Breadcrumb trail (`Home » Catalog » Group » Item`); the last crumb is the current page. */
export function Breadcrumbs({ items, label }: { items: Crumb[]; label: string }) {
  if (items.length < 2) return null
  return (
    <nav className="pk-breadcrumbs" aria-label={label} data-testid="breadcrumbs">
      <ol>
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={`${i}-${item.label}`}>
              {last || !item.href ? (
                <span aria-current={last ? 'page' : undefined}>{item.label}</span>
              ) : (
                <Link href={item.href} prefetch={false}>
                  {item.label}
                </Link>
              )}
              {!last ? (
                <span className="pk-breadcrumbs__sep" aria-hidden="true">
                  »
                </span>
              ) : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
