import { isLocale } from '@/contracts/locales'

export interface RedirectRule {
  from: string
  to: string
  statusCode: 301 | 302
}

export function normalizePath(path: string): string {
  let p = path.trim()
  if (!p) return '/'
  try {
    p = decodeURI(p)
  } catch {
    /* keep raw */
  }
  p = p.split('#')[0]!.split('?')[0]!
  if (!p.startsWith('/')) p = `/${p}`
  if (p.length > 1) p = p.replace(/\/+$/, '')
  return p.toLowerCase()
}

/** Find a managed redirect for a request path. Rules match the exact path first; a locale-less
 * rule (`/old`) also matches its locale-prefixed form (`/fa/old`) and then keeps the locale for a
 * locale-less internal destination. Returns null when nothing matches or a rule would loop. */
export function matchRedirect(
  pathname: string,
  rules: readonly RedirectRule[],
): { location: string; statusCode: 301 | 302 } | null {
  const path = normalizePath(pathname)
  const seg = path.split('/')[1]
  const locale = isLocale(seg) ? seg : null
  const bare = locale ? path.slice(locale.length + 1) || '/' : path

  let rule = rules.find((r) => normalizePath(r.from) === path)
  let keepLocale: string | null = null
  if (!rule && locale) {
    rule = rules.find((r) => {
      const from = normalizePath(r.from)
      return !isLocale(from.split('/')[1]) && from === bare
    })
    if (rule) keepLocale = locale
  }
  if (!rule) return null

  let location = rule.to.trim()
  if (!location) return null
  const external = /^(https?:)?\/\//i.test(location)
  if (!external) {
    if (!location.startsWith('/')) location = `/${location}`
    const toSeg = location.split(/[/?#]/)[1]
    if (keepLocale && !isLocale(toSeg)) location = `/${keepLocale}${location === '/' ? '' : location}`
    if (normalizePath(location) === path) return null
  }
  return { location, statusCode: rule.statusCode === 302 ? 302 : 301 }
}
