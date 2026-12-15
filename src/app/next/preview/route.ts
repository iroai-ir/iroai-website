import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'
import { DEFAULT_LOCALE } from '@/contracts/locales'
import { canPreview, isPortalPath } from '@/portal-kit/routing/preview'

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret')
  const path = req.nextUrl.searchParams.get('path') || `/${DEFAULT_LOCALE}`
  const expected = process.env.PREVIEW_SECRET

  if (!expected || secret !== expected || !(await canPreview())) {
    return new Response('Preview access denied', { status: 403 })
  }
  if (!isPortalPath(path)) {
    return new Response('Invalid preview path', { status: 400 })
  }

  ;(await draftMode()).enable()
  redirect(path)
}
