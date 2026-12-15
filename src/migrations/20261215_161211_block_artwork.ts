import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero" ADD COLUMN "background_image" jsonb;
  ALTER TABLE "pages_blocks_stats_items" ADD COLUMN "icon" jsonb;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "background_image" jsonb;
  ALTER TABLE "_pages_v_blocks_stats_items" ADD COLUMN "icon" jsonb;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero" DROP COLUMN "background_image";
  ALTER TABLE "pages_blocks_stats_items" DROP COLUMN "icon";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "background_image";
  ALTER TABLE "_pages_v_blocks_stats_items" DROP COLUMN "icon";`)
}
