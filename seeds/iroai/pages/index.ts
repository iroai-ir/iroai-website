import { type SeedContext, tally } from '../lib/context'
import { resolveLocale } from '../lib/l10n'
import { upsertBilingual } from '../lib/upsert'
import { buildAboutPage } from './about'
import { buildCallForTasksPage } from './call-for-tasks'
import { buildContactPage } from './contact'
import { buildHomePage } from './home'
import { buildParentsTeachersPage } from './parents-teachers'
import { buildStagesPage } from './stages'
import { buildSyllabusPage } from './syllabus'

export async function seedPages(ctx: SeedContext): Promise<void> {
  // Non-home pages are seeded first so the home page can link to their document ids cleanly.
  const subpages = [
    buildAboutPage(ctx),
    buildStagesPage(ctx),
    buildSyllabusPage(ctx),
    buildParentsTeachersPage(),
    buildCallForTasksPage(ctx),
    buildContactPage(),
  ]

  for (const page of subpages) {
    const faSlug = resolveLocale(page.slug, 'fa')
    const { doc, created } = await upsertBilingual(
      ctx.payload,
      'pages' as never,
      { slug: { equals: faSlug } },
      page,
      { publish: true },
    )
    ctx.pages.set(faSlug, doc.id)
    tally(ctx, 'pages', created)
  }

  const home = buildHomePage(ctx)
  const { doc: homeDoc, created: homeCreated } = await upsertBilingual(
    ctx.payload,
    'pages' as never,
    { isHome: { equals: true } },
    home,
    { publish: true },
  )
  ctx.pages.set('home', homeDoc.id)
  tally(ctx, 'pages', homeCreated)
}
