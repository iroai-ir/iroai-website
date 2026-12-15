import 'dotenv/config'
import { createRequire } from 'node:module'

const requireFromCore = createRequire(import.meta.resolve('@gonja/core'))
const {
  CreateBucketCommand,
  DeleteBucketPolicyCommand,
  HeadBucketCommand,
  PutBucketCorsCommand,
  PutBucketPolicyCommand,
  S3Client,
} = requireFromCore('@aws-sdk/client-s3')

const endpoint = process.env.GONJA_S3_ENDPOINT || 'http://127.0.0.1:59000'
const region = process.env.GONJA_S3_REGION || 'us-east-1'
const accessKeyId = process.env.GONJA_S3_ACCESS_KEY_ID || 'iroai'
const secretAccessKey = process.env.GONJA_S3_SECRET_ACCESS_KEY || 'iroai-minio-secret'
const forcePathStyle = process.env.GONJA_S3_FORCE_PATH_STYLE !== 'false'
const publicBucket = process.env.GONJA_PUBLIC_BUCKET || 'media'
const privateBucket = process.env.GONJA_PRIVATE_BUCKET || 'vault'

const rawOrigins =
  process.env.MINIO_CORS_ORIGINS ||
  process.env.SERVER_URL ||
  process.env.NEXT_PUBLIC_SERVER_URL ||
  'http://localhost:3000,http://127.0.0.1:3000'
const allowedOrigins = Array.from(
  new Set([
    ...rawOrigins
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ]),
)

const s3 = new S3Client({
  region,
  endpoint,
  forcePathStyle,
  credentials: { accessKeyId, secretAccessKey },
})

async function ensureBucket(bucket) {
  try {
    await s3.send(new HeadBucketCommand({ Bucket: bucket }))
  } catch (err) {
    const code = err?.$metadata?.httpStatusCode
    if (code === 404 || err?.name === 'NotFound' || err?.name === 'NoSuchBucket') {
      await s3.send(new CreateBucketCommand({ Bucket: bucket }))
      console.log(`[minio:init] Created bucket: ${bucket}`)
      return
    }
    throw err
  }
}

async function main() {
  for (const bucket of [publicBucket, privateBucket]) {
    await ensureBucket(bucket)
    try {
      await s3.send(
        new PutBucketCorsCommand({
          Bucket: bucket,
          CORSConfiguration: {
            CORSRules: [
              {
                AllowedOrigins: allowedOrigins,
                AllowedMethods: ['GET', 'PUT', 'HEAD'],
                AllowedHeaders: ['*'],
                ExposeHeaders: ['ETag', 'Content-Length', 'Content-Type'],
                MaxAgeSeconds: 3600,
              },
            ],
          },
        }),
      )
    } catch (err) {
      // MinIO configures CORS server-wide via MINIO_API_CORS_ALLOW_ORIGIN and returns 501 here.
      if (err?.$metadata?.httpStatusCode !== 501 && err?.Code !== 'NotImplemented') throw err
    }
  }

  const publicReadPolicy = {
    Version: '2012-10-17',
    Statement: [
      {
        Sid: 'PublicReadObjects',
        Effect: 'Allow',
        Principal: { AWS: ['*'] },
        Action: ['s3:GetObject'],
        Resource: [`arn:aws:s3:::${publicBucket}/*`],
      },
    ],
  }
  await s3.send(
    new PutBucketPolicyCommand({
      Bucket: publicBucket,
      Policy: JSON.stringify(publicReadPolicy),
    }),
  )
  await s3.send(new DeleteBucketPolicyCommand({ Bucket: privateBucket }))
  console.log(`[minio:init] Ready: ${publicBucket} (public-read), ${privateBucket} (private) @ ${endpoint}`)
}

main().catch((error) => {
  console.error('[minio:init] Failed:', error)
  process.exit(1)
})
