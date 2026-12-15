import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'
import { DEFAULT_LOCALE } from '@/contracts/locales'
import { isPortalPath } from '@/portal-kit/routing/preview'

export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get('path') || `/${DEFAULT_LOCALE}`
  const safePath = isPortalPath(path) ? path : `/${DEFAULT_LOCALE}`
  ;(await draftMode()).disable()
  redirect(safePath)
}
