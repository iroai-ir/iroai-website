import { cache } from 'react'
import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import { userCan } from '@/cms-core/access/roles'
import { isLocale } from '@/contracts/locales'

export const canPreview = cache(async () => {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  return userCan(user, 'pages.write', 'entries.write', 'entries.writeScientific')
})

export function isPortalPath(path: string): boolean {
  if (!path.startsWith('/') || /[\\\s\u0000-\u001f]/.test(path)) return false
  const segments = path.split(/[?#]/, 1)[0].split('/')
  if (!isLocale(segments[1])) return false
  try {
    return segments.slice(2).every((segment) => {
      const decoded = decodeURIComponent(segment)
      return decoded !== '.' && decoded !== '..' && !/[\\/\u0000-\u001f]/.test(decoded)
    })
  } catch {
    return false
  }
}
