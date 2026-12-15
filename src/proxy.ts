import { NextResponse, type NextRequest } from 'next/server'
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/contracts/locales'

const LOCALE_COOKIE = 'portal-locale'

function preferredLocale(request: NextRequest): Locale {
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value
  return isLocale(cookie) ? cookie : DEFAULT_LOCALE
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  if (pathname === '/') {
    const target = new URL(`/${preferredLocale(request)}`, request.url)
    target.search = search
    return NextResponse.redirect(target)
  }

  if (pathname === '/s' || pathname.startsWith('/s/')) {
    return NextResponse.next()
  }

  const first = pathname.split('/')[1]
  if (isLocale(first)) {
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('x-portal-locale', first)
    const response = NextResponse.next({ request: { headers: requestHeaders } })
    if (request.cookies.get(LOCALE_COOKIE)?.value !== first) {
      response.cookies.set(LOCALE_COOKIE, first, {
        path: '/',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 365,
      })
    }
    return response
  }

  const target = new URL(`/${preferredLocale(request)}${pathname}`, request.url)
  target.search = search
  return NextResponse.redirect(target)
}

export const config = {
  matcher: ['/((?!admin|api|s/|_next|next|vendor|favicon\\.ico|sitemap\\.xml|robots\\.txt|.*\\..*).*)'],
}
