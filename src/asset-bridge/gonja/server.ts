import config from '@payload-config'
import type { Profile } from '@gonja/core/contracts'
import { createHandler, type GonjaHandler } from '@gonja/server'
import { createPostgresStore } from '@gonja/server/postgres'
import { getPayload } from 'payload'
import { actorForUser, type GonjaBucketConfig, type GonjaUserLike } from './roles'

export interface GonjaServerRuntimeConfig extends GonjaBucketConfig {
  endpoint: string
  presignEndpoint: string
  region: string
  accessKeyId: string
  secretAccessKey: string
  forcePathStyle: boolean
  publicBaseUrl?: string
  shareBaseUrl: string
  maxPresignTtlSeconds: number
}

export function getGonjaConfig(): GonjaServerRuntimeConfig {
  const endpoint = process.env.GONJA_S3_ENDPOINT || 'http://127.0.0.1:59000'
  const presignEndpoint = process.env.GONJA_S3_PRESIGN_ENDPOINT || endpoint
  const publicBucket = process.env.GONJA_PUBLIC_BUCKET || 'media'
  const publicBaseUrl =
    process.env.GONJA_PUBLIC_BASE_URL || `${presignEndpoint.replace(/\/+$/, '')}/${publicBucket}`

  return {
    profileId: 'primary',
    publicBucket,
    privateBucket: process.env.GONJA_PRIVATE_BUCKET || 'vault',
    endpoint,
    presignEndpoint,
    region: process.env.GONJA_S3_REGION || 'us-east-1',
    accessKeyId: process.env.GONJA_S3_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.GONJA_S3_SECRET_ACCESS_KEY || '',
    forcePathStyle: process.env.GONJA_S3_FORCE_PATH_STYLE !== 'false',
    publicBaseUrl,
    shareBaseUrl: process.env.GONJA_SHARE_BASE_URL || '/s',
    maxPresignTtlSeconds: 3600,
  }
}

const GLOBAL_KEY = '__portal_gonja_handler_promise__'

async function buildGonjaHandler(): Promise<GonjaHandler> {
  const cfg = getGonjaConfig()
  const profiles: Profile[] = [
    {
      id: cfg.profileId,
      label: 'Object Storage',
      region: cfg.region,
      endpoint: cfg.endpoint,
      presignEndpoint: cfg.presignEndpoint,
      forcePathStyle: cfg.forcePathStyle,
      credentials:
        cfg.accessKeyId && cfg.secretAccessKey
          ? { accessKeyId: cfg.accessKeyId, secretAccessKey: cfg.secretAccessKey }
          : undefined,
      buckets: [
        { name: cfg.publicBucket, publicBaseUrl: cfg.publicBaseUrl },
        { name: cfg.privateBucket },
      ],
    },
  ]

  const store = await createPostgresStore(process.env.DATABASE_URL || '', {
    schema: 'gonja',
    tablePrefix: 'gonja_',
  })

  return createHandler({
    profiles,
    store,
    basePath: '/api/gonja',
    shareBaseUrl: cfg.shareBaseUrl,
    maxPresignTtlSeconds: cfg.maxPresignTtlSeconds,
    resolveActor: async (request) => {
      const payload = await getPayload({ config })
      const auth = await payload.auth({ headers: request.headers })
      const actor = actorForUser(auth.user as GonjaUserLike | null, cfg)
      // Publishing fields must never store a signed preview URL for a private object.
      if (actor && request.headers.get('x-gonja-scope') === 'public-content') {
        const publicBucket = { profileId: cfg.profileId, bucket: cfg.publicBucket }
        const allowedBuckets = actor.allowedBuckets?.filter(
          (location) => location.profileId === cfg.profileId && location.bucket === cfg.publicBucket,
        ) ?? [publicBucket]
        return { ...actor, allowedBuckets }
      }
      return actor
    },
    resolveShareCreator: async (actorId) => {
      try {
        const payload = await getPayload({ config })
        const doc = await payload.findByID({
          collection: 'users',
          id: actorId,
          overrideAccess: true,
          depth: 0,
        })
        return actorForUser(doc as GonjaUserLike | null, cfg)
      } catch {
        return null
      }
    },
  })
}

export function getGonjaHandler(): Promise<GonjaHandler> {
  const g = globalThis as Record<string, unknown>
  if (!g[GLOBAL_KEY]) {
    const p = buildGonjaHandler().catch((err) => {
      delete g[GLOBAL_KEY]
      throw err
    })
    g[GLOBAL_KEY] = p
  }
  return g[GLOBAL_KEY] as Promise<GonjaHandler>
}
