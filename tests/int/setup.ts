import 'dotenv/config'
import path from 'node:path'

// Integration tests run against an isolated database and asset directory. Override with TEST_DATABASE_URL.
process.env.DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? 'postgres://iroai:iroai@127.0.0.1:55432/iroai_test'
process.env.PAYLOAD_SECRET ??= 'test-secret'
process.env.LOCAL_ASSET_DIR = path.resolve(process.cwd(), 'var/uploads-test')
