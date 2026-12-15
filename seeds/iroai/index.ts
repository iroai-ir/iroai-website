import 'dotenv/config'
import { getPayload, type Payload } from 'payload'
import config from '../../src/payload.config'
import { seedAssets } from './assets'
import { seedCatalogs } from './catalogs'
import { seedEntries } from './entries'
import { createContext, type SeedContext } from './lib/context'
import { seedNavigation } from './navigation'
import { seedPages } from './pages'
import { seedRedirects } from './redirects'
import { seedSettings } from './settings'
import { seedTheme } from './theme'
import { seedUsers } from './users'

export async function seedIroai(payload: Payload, log: (msg: string) => void = console.log): Promise<SeedContext> {
  const ctx = createContext(payload, log)
  log('Seeding IrOAI bilingual dataset...')
  if (process.env.NODE_ENV !== 'production' && process.env.SEED_DEMO_USERS !== 'false') {
    await seedUsers(ctx)
  }
  await seedAssets(ctx)
  await seedCatalogs(ctx)
  await seedEntries(ctx)
  await seedPages(ctx)
  await seedTheme(ctx)
  await seedSettings(ctx)
  await seedNavigation(ctx)
  await seedRedirects(ctx)

  const summary = Object.entries(ctx.counts)
    .map(([bucket, c]) => `${bucket}: +${c.created} / ~${c.updated}`)
    .join(', ')
  log(`Seed complete (${summary})`)
  return ctx
}

const shouldAutoRun = !process.env.VITEST && process.env.SEED_SKIP_AUTORUN !== '1'

if (shouldAutoRun) {
  const payload = await getPayload({ config })
  try {
    await seedIroai(payload, console.log)
  } finally {
    await payload.destroy()
  }
}
