import { createShareHandler } from '@gonja/server'
import { getGonjaHandler } from '@/asset-bridge/gonja/server'
import { gonjaEnabled } from '@/asset-bridge/config'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(request: Request, context: { params: Promise<{ token: string }> }) {
  if (!gonjaEnabled) return new Response(null, { status: 404 })
  const share = createShareHandler(await getGonjaHandler())
  return share(request, context)
}
