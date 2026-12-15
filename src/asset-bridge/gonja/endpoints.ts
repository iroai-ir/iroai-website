import type { Endpoint, PayloadRequest } from 'payload'
import { getGonjaHandler } from './server'

function safeOrigin(urlLike: string | undefined): string | null {
  if (!urlLike) return null
  try {
    return new URL(urlLike).origin
  } catch {
    return null
  }
}

function isSameOriginPost(req: PayloadRequest): boolean {
  const origin = req.headers.get('origin')
  if (!origin) return true

  const allowed = new Set<string>()
  const reqUrlOrigin = safeOrigin(req.url)
  if (reqUrlOrigin) allowed.add(reqUrlOrigin)

  const envOrigin = safeOrigin(process.env.SERVER_URL || process.env.NEXT_PUBLIC_SERVER_URL)
  if (envOrigin) allowed.add(envOrigin)

  const host = req.headers.get('x-forwarded-host') || req.headers.get('host')
  const proto = req.headers.get('x-forwarded-proto') || (req.url?.startsWith('https://') ? 'https' : 'http')
  if (host) allowed.add(`${proto}://${host}`)

  return allowed.has(origin)
}

async function toWebRequest(req: PayloadRequest): Promise<Request> {
  const method = (req.method || 'GET').toUpperCase()
  const url = req.url || 'http://127.0.0.1:3000/api/gonja'
  const headers = new Headers(req.headers)

  if (method === 'GET' || method === 'HEAD') {
    return new Request(url, { method, headers })
  }

  if (req.bodyUsed) {
    let rawBody = ''
    if (typeof req.text === 'function') {
      try {
        rawBody = await req.text()
      } catch {
        rawBody = req.data !== undefined ? JSON.stringify(req.data) : ''
      }
    } else if (req.data !== undefined) {
      rawBody = JSON.stringify(req.data)
    }
    return new Request(url, { method, headers, body: rawBody })
  }

  return new Request(url, {
    method,
    headers,
    body: req.body ?? '',
    // @ts-expect-error Node fetch Request requires duplex when forwarding a stream body.
    duplex: 'half',
  })
}

export const gonjaEndpoints: Endpoint[] = [
  {
    path: '/gonja/:action',
    method: 'post',
    handler: async (req) => {
      if (!isSameOriginPost(req)) {
        return Response.json(
          { error: { code: 'FORBIDDEN_ORIGIN', message: 'Cross-origin request rejected.' } },
          { status: 403 },
        )
      }
      const handler = await getGonjaHandler()
      return handler(await toWebRequest(req))
    },
  },
  {
    path: '/gonja/s/:token',
    method: 'get',
    handler: async (req) => {
      const handler = await getGonjaHandler()
      return handler(await toWebRequest(req))
    },
  },
]
