import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('fa', 'en');
  CREATE TYPE "public"."enum_pages_blocks_hero_ctas_type" AS ENUM('page', 'catalog', 'entry', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_hero_ctas_variant" AS ENUM('primary', 'secondary', 'link');
  CREATE TYPE "public"."enum_pages_blocks_hero_variant" AS ENUM('institutional-editorial', 'split-visual', 'academic-banner');
  CREATE TYPE "public"."enum_pages_blocks_hero_panel_kind" AS ENUM('none', 'notice', 'keyDates', 'emblem');
  CREATE TYPE "public"."enum_pages_blocks_mdx_section_width" AS ENUM('prose', 'wide', 'full');
  CREATE TYPE "public"."enum_pages_blocks_catalog_feed_layout" AS ENUM('auto', 'cards', 'list', 'timeline', 'people-grid', 'table');
  CREATE TYPE "public"."enum_pages_blocks_stats_variant" AS ENUM('strip', 'grid');
  CREATE TYPE "public"."enum_pages_blocks_timeline_items_status" AS ENUM('done', 'current', 'upcoming');
  CREATE TYPE "public"."enum_pages_blocks_timeline_items_link_type" AS ENUM('page', 'catalog', 'entry', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_timeline_orientation" AS ENUM('vertical', 'horizontal');
  CREATE TYPE "public"."enum_pages_blocks_people_grid_source" AS ENUM('manual', 'catalog');
  CREATE TYPE "public"."enum_pages_blocks_people_grid_columns" AS ENUM('3', '4');
  CREATE TYPE "public"."enum_pages_blocks_downloads_variant" AS ENUM('table', 'list');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_ctas_type" AS ENUM('page', 'catalog', 'entry', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_ctas_variant" AS ENUM('primary', 'secondary', 'link');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_tone" AS ENUM('info', 'notice', 'official', 'warning');
  CREATE TYPE "public"."enum_pages_blocks_spacer_divider_size" AS ENUM('sm', 'md', 'lg', 'xl');
  CREATE TYPE "public"."enum_pages_blocks_spacer_divider_rule" AS ENUM('none', 'hairline', 'strong', 'accent');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_ctas_type" AS ENUM('page', 'catalog', 'entry', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_ctas_variant" AS ENUM('primary', 'secondary', 'link');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_variant" AS ENUM('institutional-editorial', 'split-visual', 'academic-banner');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_panel_kind" AS ENUM('none', 'notice', 'keyDates', 'emblem');
  CREATE TYPE "public"."enum__pages_v_blocks_mdx_section_width" AS ENUM('prose', 'wide', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_catalog_feed_layout" AS ENUM('auto', 'cards', 'list', 'timeline', 'people-grid', 'table');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_variant" AS ENUM('strip', 'grid');
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_items_status" AS ENUM('done', 'current', 'upcoming');
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_items_link_type" AS ENUM('page', 'catalog', 'entry', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_orientation" AS ENUM('vertical', 'horizontal');
  CREATE TYPE "public"."enum__pages_v_blocks_people_grid_source" AS ENUM('manual', 'catalog');
  CREATE TYPE "public"."enum__pages_v_blocks_people_grid_columns" AS ENUM('3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_downloads_variant" AS ENUM('table', 'list');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_ctas_type" AS ENUM('page', 'catalog', 'entry', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_ctas_variant" AS ENUM('primary', 'secondary', 'link');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_tone" AS ENUM('info', 'notice', 'official', 'warning');
  CREATE TYPE "public"."enum__pages_v_blocks_spacer_divider_size" AS ENUM('sm', 'md', 'lg', 'xl');
  CREATE TYPE "public"."enum__pages_v_blocks_spacer_divider_rule" AS ENUM('none', 'hairline', 'strong', 'accent');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('fa', 'en');
  CREATE TYPE "public"."enum_entries_workflow_status" AS ENUM('draft', 'review', 'published');
  CREATE TYPE "public"."enum_entries_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__entries_v_version_workflow_status" AS ENUM('draft', 'review', 'published');
  CREATE TYPE "public"."enum__entries_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__entries_v_published_locale" AS ENUM('fa', 'en');
  CREATE TYPE "public"."enum_catalogs_field_schema_type" AS ENUM('text', 'localized_text', 'number', 'date', 'boolean', 'select', 'url', 'asset');
  CREATE TYPE "public"."enum_catalogs_list_layout" AS ENUM('cards', 'list', 'timeline', 'people-grid', 'table');
  CREATE TYPE "public"."enum_catalogs_default_sort_direction" AS ENUM('asc', 'desc');
  CREATE TYPE "public"."enum_redirects_status_code" AS ENUM('301', '302');
  CREATE TYPE "public"."enum_users_role" AS ENUM('super_admin', 'editor', 'committee_member', 'asset_manager');
  CREATE TYPE "public"."enum_audit_logs_action" AS ENUM('create', 'update', 'delete', 'publish', 'unpublish', 'role_change', 'schema_change', 'login');
  CREATE TYPE "public"."enum_theme_config_default_color_scheme" AS ENUM('system', 'light', 'dark');
  CREATE TYPE "public"."enum_theme_config_fonts_fa" AS ENUM('vazirmatn', 'ibm-plex-sans', 'inter', 'jetbrains-mono', 'ibm-plex-mono', 'system');
  CREATE TYPE "public"."enum_theme_config_fonts_en" AS ENUM('vazirmatn', 'ibm-plex-sans', 'inter', 'jetbrains-mono', 'ibm-plex-mono', 'system');
  CREATE TYPE "public"."enum_theme_config_fonts_mono" AS ENUM('vazirmatn', 'ibm-plex-sans', 'inter', 'jetbrains-mono', 'ibm-plex-mono', 'system');
  CREATE TYPE "public"."enum_theme_config_radius_preset" AS ENUM('sharp', 'formal', 'balanced', 'soft');
  CREATE TYPE "public"."enum_theme_config_header_variant" AS ENUM('institutional', 'classic', 'minimal');
  CREATE TYPE "public"."enum_theme_config_footer_variant" AS ENUM('institutional-multi', 'compact');
  CREATE TYPE "public"."enum_theme_config_top_accent_rule" AS ENUM('none', 'primary', 'accent', 'tricolor');
  CREATE TYPE "public"."enum_theme_config_announcement_tone" AS ENUM('info', 'notice', 'official');
  CREATE TYPE "public"."enum_navigation_header_children_type" AS ENUM('page', 'catalog', 'entry', 'custom');
  CREATE TYPE "public"."enum_navigation_header_type" AS ENUM('page', 'catalog', 'entry', 'custom');
  CREATE TYPE "public"."enum_navigation_footer_columns_links_type" AS ENUM('page', 'catalog', 'entry', 'custom');
  CREATE TYPE "public"."enum_navigation_social_platform" AS ENUM('telegram', 'instagram', 'x', 'linkedin', 'github', 'youtube', 'aparat', 'eitaa', 'bale', 'email', 'website');
  CREATE TYPE "public"."enum_site_settings_default_locale" AS ENUM('fa', 'en');
  CREATE TYPE "public"."enum_site_settings_analytics_provider" AS ENUM('none', 'plausible', 'umami', 'matomo');
  CREATE TABLE "pages_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_pages_blocks_hero_ctas_type" DEFAULT 'page',
  	"page_id" integer,
  	"catalog_id" integer,
  	"entry_id" integer,
  	"query" varchar,
  	"new_tab" boolean,
  	"variant" "enum_pages_blocks_hero_ctas_variant" DEFAULT 'primary'
  );

  CREATE TABLE "pages_blocks_hero_ctas_locales" (
  	"label" varchar,
  	"url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_hero_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar
  );

  CREATE TABLE "pages_blocks_hero_panel_items_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_hero_variant" DEFAULT 'institutional-editorial',
  	"panel_kind" "enum_pages_blocks_hero_panel_kind" DEFAULT 'none',
  	"panel_image" jsonb,
  	"block_name" varchar
  );

  CREATE TABLE "pages_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"headline" varchar,
  	"subtitle" varchar,
  	"panel_title" varchar,
  	"panel_body_mdx" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_mdx_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" "enum_pages_blocks_mdx_section_width" DEFAULT 'prose',
  	"show_toc" boolean,
  	"block_name" varchar
  );

  CREATE TABLE "pages_blocks_mdx_section_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_catalog_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"catalog_id" integer,
  	"taxonomy_term" varchar,
  	"metadata_field" varchar,
  	"metadata_value" varchar,
  	"limit" numeric DEFAULT 6,
  	"layout" "enum_pages_blocks_catalog_feed_layout" DEFAULT 'auto',
  	"featured_only" boolean,
  	"show_view_all" boolean DEFAULT true,
  	"block_name" varchar
  );

  CREATE TABLE "pages_blocks_catalog_feed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "pages_blocks_stats_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_stats_variant" DEFAULT 'strip',
  	"block_name" varchar
  );

  CREATE TABLE "pages_blocks_stats_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"status" "enum_pages_blocks_timeline_items_status",
  	"link_type" "enum_pages_blocks_timeline_items_link_type",
  	"link_page_id" integer,
  	"link_catalog_id" integer,
  	"link_entry_id" integer,
  	"link_query" varchar,
  	"link_new_tab" boolean
  );

  CREATE TABLE "pages_blocks_timeline_items_locales" (
  	"date_label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"link_url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"orientation" "enum_pages_blocks_timeline_orientation" DEFAULT 'vertical',
  	"block_name" varchar
  );

  CREATE TABLE "pages_blocks_timeline_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_people_grid_people" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"avatar" jsonb,
  	"profile_url" varchar
  );

  CREATE TABLE "pages_blocks_people_grid_people_locales" (
  	"name" varchar,
  	"role" varchar,
  	"affiliation" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_people_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_pages_blocks_people_grid_source" DEFAULT 'manual',
  	"columns" "enum_pages_blocks_people_grid_columns" DEFAULT '4',
  	"catalog_id" integer,
  	"metadata_field" varchar,
  	"metadata_value" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "pages_blocks_people_grid_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_downloads_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset" jsonb,
  	"url" varchar,
  	"format" varchar,
  	"size" varchar
  );

  CREATE TABLE "pages_blocks_downloads_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"date_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_downloads" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_downloads_variant" DEFAULT 'table',
  	"block_name" varchar
  );

  CREATE TABLE "pages_blocks_downloads_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "pages_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer_mdx" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"emit_json_ld" boolean DEFAULT true,
  	"block_name" varchar
  );

  CREATE TABLE "pages_blocks_faq_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_cta_banner_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_pages_blocks_cta_banner_ctas_type" DEFAULT 'page',
  	"page_id" integer,
  	"catalog_id" integer,
  	"entry_id" integer,
  	"query" varchar,
  	"new_tab" boolean,
  	"variant" "enum_pages_blocks_cta_banner_ctas_variant" DEFAULT 'primary'
  );

  CREATE TABLE "pages_blocks_cta_banner_ctas_locales" (
  	"label" varchar,
  	"url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_cta_banner_tone" DEFAULT 'notice',
  	"block_name" varchar
  );

  CREATE TABLE "pages_blocks_cta_banner_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "pages_blocks_spacer_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_pages_blocks_spacer_divider_size" DEFAULT 'md',
  	"rule" "enum_pages_blocks_spacer_divider_rule" DEFAULT 'hairline',
  	"block_name" varchar
  );

  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"is_home" boolean DEFAULT false,
  	"seo_og_image" jsonb,
  	"seo_no_index" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );

  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"slug" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_hero_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__pages_v_blocks_hero_ctas_type" DEFAULT 'page',
  	"page_id" integer,
  	"catalog_id" integer,
  	"entry_id" integer,
  	"query" varchar,
  	"new_tab" boolean,
  	"variant" "enum__pages_v_blocks_hero_ctas_variant" DEFAULT 'primary',
  	"_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_hero_ctas_locales" (
  	"label" varchar,
  	"url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_hero_panel_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_hero_panel_items_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_hero_variant" DEFAULT 'institutional-editorial',
  	"panel_kind" "enum__pages_v_blocks_hero_panel_kind" DEFAULT 'none',
  	"panel_image" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"headline" varchar,
  	"subtitle" varchar,
  	"panel_title" varchar,
  	"panel_body_mdx" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_mdx_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" "enum__pages_v_blocks_mdx_section_width" DEFAULT 'prose',
  	"show_toc" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_mdx_section_locales" (
  	"eyebrow" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_catalog_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"catalog_id" integer,
  	"taxonomy_term" varchar,
  	"metadata_field" varchar,
  	"metadata_value" varchar,
  	"limit" numeric DEFAULT 6,
  	"layout" "enum__pages_v_blocks_catalog_feed_layout" DEFAULT 'auto',
  	"featured_only" boolean,
  	"show_view_all" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_catalog_feed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_stats_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_stats_variant" DEFAULT 'strip',
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_stats_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum__pages_v_blocks_timeline_items_status",
  	"link_type" "enum__pages_v_blocks_timeline_items_link_type",
  	"link_page_id" integer,
  	"link_catalog_id" integer,
  	"link_entry_id" integer,
  	"link_query" varchar,
  	"link_new_tab" boolean,
  	"_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_timeline_items_locales" (
  	"date_label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"link_url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"orientation" "enum__pages_v_blocks_timeline_orientation" DEFAULT 'vertical',
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_timeline_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_people_grid_people" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"avatar" jsonb,
  	"profile_url" varchar,
  	"_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_people_grid_people_locales" (
  	"name" varchar,
  	"role" varchar,
  	"affiliation" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_people_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__pages_v_blocks_people_grid_source" DEFAULT 'manual',
  	"columns" "enum__pages_v_blocks_people_grid_columns" DEFAULT '4',
  	"catalog_id" integer,
  	"metadata_field" varchar,
  	"metadata_value" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_people_grid_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_downloads_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset" jsonb,
  	"url" varchar,
  	"format" varchar,
  	"size" varchar,
  	"_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_downloads_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"date_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_downloads" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_downloads_variant" DEFAULT 'table',
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_downloads_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer_mdx" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"emit_json_ld" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_faq_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_cta_banner_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum__pages_v_blocks_cta_banner_ctas_type" DEFAULT 'page',
  	"page_id" integer,
  	"catalog_id" integer,
  	"entry_id" integer,
  	"query" varchar,
  	"new_tab" boolean,
  	"variant" "enum__pages_v_blocks_cta_banner_ctas_variant" DEFAULT 'primary',
  	"_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_cta_banner_ctas_locales" (
  	"label" varchar,
  	"url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_cta_banner_tone" DEFAULT 'notice',
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_cta_banner_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_pages_v_blocks_spacer_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "enum__pages_v_blocks_spacer_divider_size" DEFAULT 'md',
  	"rule" "enum__pages_v_blocks_spacer_divider_rule" DEFAULT 'hairline',
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_is_home" boolean DEFAULT false,
  	"version_seo_og_image" jsonb,
  	"version_seo_no_index" boolean,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pages_v_published_locale",
  	"latest" boolean
  );

  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "entries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"catalog_id" integer,
  	"cover_asset" jsonb,
  	"metadata" jsonb DEFAULT '{}'::jsonb,
  	"seo_og_image" jsonb,
  	"seo_no_index" boolean,
  	"workflow_status" "enum_entries_workflow_status" DEFAULT 'draft',
  	"published_at" timestamp(3) with time zone,
  	"sort_order" numeric,
  	"featured" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_entries_status" DEFAULT 'draft'
  );

  CREATE TABLE "entries_locales" (
  	"title" varchar,
  	"slug" varchar,
  	"excerpt" varchar,
  	"body_mdx" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "entries_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );

  CREATE TABLE "_entries_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_catalog_id" integer,
  	"version_cover_asset" jsonb,
  	"version_metadata" jsonb DEFAULT '{}'::jsonb,
  	"version_seo_og_image" jsonb,
  	"version_seo_no_index" boolean,
  	"version_workflow_status" "enum__entries_v_version_workflow_status" DEFAULT 'draft',
  	"version_published_at" timestamp(3) with time zone,
  	"version_sort_order" numeric,
  	"version_featured" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__entries_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__entries_v_published_locale",
  	"latest" boolean
  );

  CREATE TABLE "_entries_v_locales" (
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_excerpt" varchar,
  	"version_body_mdx" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_entries_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );

  CREATE TABLE "catalogs_field_schema_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );

  CREATE TABLE "catalogs_field_schema_options_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "catalogs_field_schema" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"type" "enum_catalogs_field_schema_type" DEFAULT 'text' NOT NULL,
  	"required" boolean DEFAULT false,
  	"filterable" boolean DEFAULT false,
  	"sortable" boolean DEFAULT false,
  	"show_in_list_card" boolean DEFAULT false
  );

  CREATE TABLE "catalogs_field_schema_locales" (
  	"label" varchar NOT NULL,
  	"help_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "catalogs_taxonomy" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );

  CREATE TABLE "catalogs_taxonomy_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "catalogs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"list_layout" "enum_catalogs_list_layout" DEFAULT 'cards' NOT NULL,
  	"page_size" numeric DEFAULT 20,
  	"default_group_by_field" varchar,
  	"default_sort_field" varchar DEFAULT 'publishedAt',
  	"default_sort_direction" "enum_catalogs_default_sort_direction" DEFAULT 'desc',
  	"enable_detail_page" boolean DEFAULT true,
  	"enable_sibling_nav" boolean DEFAULT false,
  	"committee_editable" boolean DEFAULT false,
  	"enable_rss" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "catalogs_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"seo_defaults_title_template" varchar,
  	"seo_defaults_description" varchar,
  	"slug" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "assets" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar
  );

  CREATE TABLE "assets_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to" varchar NOT NULL,
  	"status_code" "enum_redirects_status_code" DEFAULT '301' NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );

  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" "enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );

  CREATE TABLE "audit_logs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"actor_id" integer,
  	"actor_email" varchar,
  	"action" "enum_audit_logs_action" NOT NULL,
  	"resource" varchar NOT NULL,
  	"resource_id" varchar,
  	"summary" varchar,
  	"diff" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );

  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"entries_id" integer,
  	"catalogs_id" integer,
  	"assets_id" integer,
  	"redirects_id" integer,
  	"users_id" integer,
  	"audit_logs_id" integer
  );

  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );

  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "theme_config" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"light_bg" varchar DEFAULT '#FAFAF9' NOT NULL,
  	"light_surface" varchar DEFAULT '#FFFFFF' NOT NULL,
  	"light_surface_elevated" varchar DEFAULT '#F4F4F5' NOT NULL,
  	"light_border" varchar DEFAULT '#E4E4E7' NOT NULL,
  	"light_border_strong" varchar DEFAULT '#C4C4CC' NOT NULL,
  	"light_fg" varchar DEFAULT '#18181B' NOT NULL,
  	"light_muted" varchar DEFAULT '#52525B' NOT NULL,
  	"light_primary" varchar DEFAULT '#1F2937' NOT NULL,
  	"light_primary_fg" varchar DEFAULT '#FFFFFF' NOT NULL,
  	"light_accent" varchar DEFAULT '#0E7490' NOT NULL,
  	"light_accent_fg" varchar DEFAULT '#FFFFFF' NOT NULL,
  	"light_ceremonial_green" varchar DEFAULT '#15803D' NOT NULL,
  	"light_ceremonial_red" varchar DEFAULT '#B91C1C' NOT NULL,
  	"light_honor_gold" varchar DEFAULT '#A16207' NOT NULL,
  	"dark_bg" varchar DEFAULT '#0F1115' NOT NULL,
  	"dark_surface" varchar DEFAULT '#16191F' NOT NULL,
  	"dark_surface_elevated" varchar DEFAULT '#1D2129' NOT NULL,
  	"dark_border" varchar DEFAULT '#2A2F3A' NOT NULL,
  	"dark_border_strong" varchar DEFAULT '#3A4150' NOT NULL,
  	"dark_fg" varchar DEFAULT '#F4F4F5' NOT NULL,
  	"dark_muted" varchar DEFAULT '#A1A1AA' NOT NULL,
  	"dark_primary" varchar DEFAULT '#F4F4F5' NOT NULL,
  	"dark_primary_fg" varchar DEFAULT '#0F1115' NOT NULL,
  	"dark_accent" varchar DEFAULT '#22B8CF' NOT NULL,
  	"dark_accent_fg" varchar DEFAULT '#0F1115' NOT NULL,
  	"dark_ceremonial_green" varchar DEFAULT '#22C55E' NOT NULL,
  	"dark_ceremonial_red" varchar DEFAULT '#EF4444' NOT NULL,
  	"dark_honor_gold" varchar DEFAULT '#CA8A04' NOT NULL,
  	"default_color_scheme" "enum_theme_config_default_color_scheme" DEFAULT 'system' NOT NULL,
  	"fonts_fa" "enum_theme_config_fonts_fa" DEFAULT 'vazirmatn' NOT NULL,
  	"fonts_en" "enum_theme_config_fonts_en" DEFAULT 'ibm-plex-sans' NOT NULL,
  	"fonts_mono" "enum_theme_config_fonts_mono" DEFAULT 'jetbrains-mono' NOT NULL,
  	"radius_preset" "enum_theme_config_radius_preset" DEFAULT 'balanced' NOT NULL,
  	"container_width" varchar DEFAULT '1240px' NOT NULL,
  	"prose_width" varchar DEFAULT '72ch' NOT NULL,
  	"header_variant" "enum_theme_config_header_variant" DEFAULT 'institutional' NOT NULL,
  	"footer_variant" "enum_theme_config_footer_variant" DEFAULT 'institutional-multi' NOT NULL,
  	"top_accent_rule" "enum_theme_config_top_accent_rule" DEFAULT 'none' NOT NULL,
  	"show_governing_body_top_bar" boolean DEFAULT false,
  	"show_governing_body_in_footer" boolean DEFAULT false,
  	"logos_primary_light" jsonb,
  	"logos_primary_dark" jsonb,
  	"logos_secondary_light" jsonb,
  	"logos_secondary_dark" jsonb,
  	"logos_favicon" jsonb,
  	"logos_og_image" jsonb,
  	"announcement_enabled" boolean DEFAULT false,
  	"announcement_href" varchar,
  	"announcement_tone" "enum_theme_config_announcement_tone" DEFAULT 'notice',
  	"custom_css" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );

  CREATE TABLE "theme_config_locales" (
  	"announcement_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "navigation_header_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_navigation_header_children_type" DEFAULT 'page' NOT NULL,
  	"page_id" integer,
  	"catalog_id" integer,
  	"entry_id" integer,
  	"query" varchar,
  	"new_tab" boolean
  );

  CREATE TABLE "navigation_header_children_locales" (
  	"label" varchar NOT NULL,
  	"url" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "navigation_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_navigation_header_type" DEFAULT 'page' NOT NULL,
  	"page_id" integer,
  	"catalog_id" integer,
  	"entry_id" integer,
  	"query" varchar,
  	"new_tab" boolean
  );

  CREATE TABLE "navigation_header_locales" (
  	"label" varchar NOT NULL,
  	"url" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "navigation_footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_navigation_footer_columns_links_type" DEFAULT 'page' NOT NULL,
  	"page_id" integer,
  	"catalog_id" integer,
  	"entry_id" integer,
  	"query" varchar,
  	"new_tab" boolean
  );

  CREATE TABLE "navigation_footer_columns_links_locales" (
  	"label" varchar NOT NULL,
  	"url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "navigation_footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );

  CREATE TABLE "navigation_footer_columns_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "navigation_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_navigation_social_platform" NOT NULL,
  	"url" varchar NOT NULL,
  	"label" varchar
  );

  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"contact_email" varchar,
  	"contact_phone" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );

  CREATE TABLE "navigation_locales" (
  	"contact_address" varchar,
  	"contact_hours" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"default_locale" "enum_site_settings_default_locale" DEFAULT 'fa' NOT NULL,
  	"site_url" varchar,
  	"last_updated_notice" boolean DEFAULT false,
  	"seo_default_og_image" jsonb,
  	"analytics_provider" "enum_site_settings_analytics_provider" DEFAULT 'none',
  	"analytics_site_id" varchar,
  	"analytics_script_url" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );

  CREATE TABLE "site_settings_locales" (
  	"site_name" varchar DEFAULT 'Portal' NOT NULL,
  	"site_short_name" varchar,
  	"tagline" varchar,
  	"organization_name" varchar,
  	"governing_body_name" varchar,
  	"fallback_notice" varchar,
  	"footer_note" varchar,
  	"seo_title_template" varchar,
  	"seo_default_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  ALTER TABLE "pages_blocks_hero_ctas" ADD CONSTRAINT "pages_blocks_hero_ctas_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_ctas" ADD CONSTRAINT "pages_blocks_hero_ctas_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_ctas" ADD CONSTRAINT "pages_blocks_hero_ctas_entry_id_entries_id_fk" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_ctas" ADD CONSTRAINT "pages_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_ctas_locales" ADD CONSTRAINT "pages_blocks_hero_ctas_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_ctas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_panel_items" ADD CONSTRAINT "pages_blocks_hero_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_panel_items_locales" ADD CONSTRAINT "pages_blocks_hero_panel_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_panel_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_locales" ADD CONSTRAINT "pages_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mdx_section" ADD CONSTRAINT "pages_blocks_mdx_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mdx_section_locales" ADD CONSTRAINT "pages_blocks_mdx_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mdx_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalog_feed" ADD CONSTRAINT "pages_blocks_catalog_feed_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalog_feed" ADD CONSTRAINT "pages_blocks_catalog_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalog_feed_locales" ADD CONSTRAINT "pages_blocks_catalog_feed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalog_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_items" ADD CONSTRAINT "pages_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_items_locales" ADD CONSTRAINT "pages_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats" ADD CONSTRAINT "pages_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_locales" ADD CONSTRAINT "pages_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_items" ADD CONSTRAINT "pages_blocks_timeline_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_items" ADD CONSTRAINT "pages_blocks_timeline_items_link_catalog_id_catalogs_id_fk" FOREIGN KEY ("link_catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_items" ADD CONSTRAINT "pages_blocks_timeline_items_link_entry_id_entries_id_fk" FOREIGN KEY ("link_entry_id") REFERENCES "public"."entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_items" ADD CONSTRAINT "pages_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_items_locales" ADD CONSTRAINT "pages_blocks_timeline_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_timeline_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline" ADD CONSTRAINT "pages_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_locales" ADD CONSTRAINT "pages_blocks_timeline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_people_grid_people" ADD CONSTRAINT "pages_blocks_people_grid_people_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_people_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_people_grid_people_locales" ADD CONSTRAINT "pages_blocks_people_grid_people_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_people_grid_people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_people_grid" ADD CONSTRAINT "pages_blocks_people_grid_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_people_grid" ADD CONSTRAINT "pages_blocks_people_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_people_grid_locales" ADD CONSTRAINT "pages_blocks_people_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_people_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_downloads_items" ADD CONSTRAINT "pages_blocks_downloads_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_downloads_items_locales" ADD CONSTRAINT "pages_blocks_downloads_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_downloads_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_downloads" ADD CONSTRAINT "pages_blocks_downloads_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_downloads_locales" ADD CONSTRAINT "pages_blocks_downloads_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items_locales" ADD CONSTRAINT "pages_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_locales" ADD CONSTRAINT "pages_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner_ctas" ADD CONSTRAINT "pages_blocks_cta_banner_ctas_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner_ctas" ADD CONSTRAINT "pages_blocks_cta_banner_ctas_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner_ctas" ADD CONSTRAINT "pages_blocks_cta_banner_ctas_entry_id_entries_id_fk" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner_ctas" ADD CONSTRAINT "pages_blocks_cta_banner_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner_ctas_locales" ADD CONSTRAINT "pages_blocks_cta_banner_ctas_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta_banner_ctas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner" ADD CONSTRAINT "pages_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner_locales" ADD CONSTRAINT "pages_blocks_cta_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_spacer_divider" ADD CONSTRAINT "pages_blocks_spacer_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_ctas" ADD CONSTRAINT "_pages_v_blocks_hero_ctas_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_ctas" ADD CONSTRAINT "_pages_v_blocks_hero_ctas_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_ctas" ADD CONSTRAINT "_pages_v_blocks_hero_ctas_entry_id_entries_id_fk" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_ctas" ADD CONSTRAINT "_pages_v_blocks_hero_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_ctas_locales" ADD CONSTRAINT "_pages_v_blocks_hero_ctas_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_ctas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_panel_items" ADD CONSTRAINT "_pages_v_blocks_hero_panel_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_panel_items_locales" ADD CONSTRAINT "_pages_v_blocks_hero_panel_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_panel_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_locales" ADD CONSTRAINT "_pages_v_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mdx_section" ADD CONSTRAINT "_pages_v_blocks_mdx_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mdx_section_locales" ADD CONSTRAINT "_pages_v_blocks_mdx_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mdx_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalog_feed" ADD CONSTRAINT "_pages_v_blocks_catalog_feed_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalog_feed" ADD CONSTRAINT "_pages_v_blocks_catalog_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalog_feed_locales" ADD CONSTRAINT "_pages_v_blocks_catalog_feed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalog_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_items" ADD CONSTRAINT "_pages_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_items_locales" ADD CONSTRAINT "_pages_v_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats" ADD CONSTRAINT "_pages_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_locales" ADD CONSTRAINT "_pages_v_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_items" ADD CONSTRAINT "_pages_v_blocks_timeline_items_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_items" ADD CONSTRAINT "_pages_v_blocks_timeline_items_link_catalog_id_catalogs_id_fk" FOREIGN KEY ("link_catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_items" ADD CONSTRAINT "_pages_v_blocks_timeline_items_link_entry_id_entries_id_fk" FOREIGN KEY ("link_entry_id") REFERENCES "public"."entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_items" ADD CONSTRAINT "_pages_v_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_items_locales" ADD CONSTRAINT "_pages_v_blocks_timeline_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_timeline_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline" ADD CONSTRAINT "_pages_v_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_locales" ADD CONSTRAINT "_pages_v_blocks_timeline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_people_grid_people" ADD CONSTRAINT "_pages_v_blocks_people_grid_people_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_people_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_people_grid_people_locales" ADD CONSTRAINT "_pages_v_blocks_people_grid_people_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_people_grid_people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_people_grid" ADD CONSTRAINT "_pages_v_blocks_people_grid_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_people_grid" ADD CONSTRAINT "_pages_v_blocks_people_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_people_grid_locales" ADD CONSTRAINT "_pages_v_blocks_people_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_people_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_downloads_items" ADD CONSTRAINT "_pages_v_blocks_downloads_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_downloads_items_locales" ADD CONSTRAINT "_pages_v_blocks_downloads_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_downloads_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_downloads" ADD CONSTRAINT "_pages_v_blocks_downloads_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_downloads_locales" ADD CONSTRAINT "_pages_v_blocks_downloads_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items_locales" ADD CONSTRAINT "_pages_v_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_locales" ADD CONSTRAINT "_pages_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner_ctas" ADD CONSTRAINT "_pages_v_blocks_cta_banner_ctas_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner_ctas" ADD CONSTRAINT "_pages_v_blocks_cta_banner_ctas_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner_ctas" ADD CONSTRAINT "_pages_v_blocks_cta_banner_ctas_entry_id_entries_id_fk" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner_ctas" ADD CONSTRAINT "_pages_v_blocks_cta_banner_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner_ctas_locales" ADD CONSTRAINT "_pages_v_blocks_cta_banner_ctas_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta_banner_ctas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner" ADD CONSTRAINT "_pages_v_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner_locales" ADD CONSTRAINT "_pages_v_blocks_cta_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spacer_divider" ADD CONSTRAINT "_pages_v_blocks_spacer_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "entries" ADD CONSTRAINT "entries_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "entries_locales" ADD CONSTRAINT "entries_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."entries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "entries_texts" ADD CONSTRAINT "entries_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."entries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_entries_v" ADD CONSTRAINT "_entries_v_parent_id_entries_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_entries_v" ADD CONSTRAINT "_entries_v_version_catalog_id_catalogs_id_fk" FOREIGN KEY ("version_catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_entries_v_locales" ADD CONSTRAINT "_entries_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_entries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_entries_v_texts" ADD CONSTRAINT "_entries_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_entries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "catalogs_field_schema_options" ADD CONSTRAINT "catalogs_field_schema_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."catalogs_field_schema"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "catalogs_field_schema_options_locales" ADD CONSTRAINT "catalogs_field_schema_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."catalogs_field_schema_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "catalogs_field_schema" ADD CONSTRAINT "catalogs_field_schema_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."catalogs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "catalogs_field_schema_locales" ADD CONSTRAINT "catalogs_field_schema_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."catalogs_field_schema"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "catalogs_taxonomy" ADD CONSTRAINT "catalogs_taxonomy_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."catalogs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "catalogs_taxonomy_locales" ADD CONSTRAINT "catalogs_taxonomy_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."catalogs_taxonomy"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "catalogs_locales" ADD CONSTRAINT "catalogs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."catalogs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "assets_locales" ADD CONSTRAINT "assets_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."assets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_actor_id_users_id_fk" FOREIGN KEY ("actor_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_entries_fk" FOREIGN KEY ("entries_id") REFERENCES "public"."entries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_catalogs_fk" FOREIGN KEY ("catalogs_id") REFERENCES "public"."catalogs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_assets_fk" FOREIGN KEY ("assets_id") REFERENCES "public"."assets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_audit_logs_fk" FOREIGN KEY ("audit_logs_id") REFERENCES "public"."audit_logs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "theme_config_locales" ADD CONSTRAINT "theme_config_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."theme_config"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header_children" ADD CONSTRAINT "navigation_header_children_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_header_children" ADD CONSTRAINT "navigation_header_children_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_header_children" ADD CONSTRAINT "navigation_header_children_entry_id_entries_id_fk" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_header_children" ADD CONSTRAINT "navigation_header_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header_children_locales" ADD CONSTRAINT "navigation_header_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_header_children"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header" ADD CONSTRAINT "navigation_header_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_header" ADD CONSTRAINT "navigation_header_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_header" ADD CONSTRAINT "navigation_header_entry_id_entries_id_fk" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_header" ADD CONSTRAINT "navigation_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header_locales" ADD CONSTRAINT "navigation_header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns_links" ADD CONSTRAINT "navigation_footer_columns_links_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns_links" ADD CONSTRAINT "navigation_footer_columns_links_catalog_id_catalogs_id_fk" FOREIGN KEY ("catalog_id") REFERENCES "public"."catalogs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns_links" ADD CONSTRAINT "navigation_footer_columns_links_entry_id_entries_id_fk" FOREIGN KEY ("entry_id") REFERENCES "public"."entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns_links" ADD CONSTRAINT "navigation_footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns_links_locales" ADD CONSTRAINT "navigation_footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns" ADD CONSTRAINT "navigation_footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns_locales" ADD CONSTRAINT "navigation_footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_social" ADD CONSTRAINT "navigation_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_locales" ADD CONSTRAINT "navigation_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_ctas_order_idx" ON "pages_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_ctas_parent_id_idx" ON "pages_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_ctas_page_idx" ON "pages_blocks_hero_ctas" USING btree ("page_id");
  CREATE INDEX "pages_blocks_hero_ctas_catalog_idx" ON "pages_blocks_hero_ctas" USING btree ("catalog_id");
  CREATE INDEX "pages_blocks_hero_ctas_entry_idx" ON "pages_blocks_hero_ctas" USING btree ("entry_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_ctas_locales_locale_parent_id_unique" ON "pages_blocks_hero_ctas_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_ctas_locales_parent_id_idx" ON "pages_blocks_hero_ctas_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_panel_items_order_idx" ON "pages_blocks_hero_panel_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_panel_items_parent_id_idx" ON "pages_blocks_hero_panel_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_panel_items_locales_locale_parent_id_uniqu" ON "pages_blocks_hero_panel_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_panel_items_locales_parent_id_idx" ON "pages_blocks_hero_panel_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_hero_locales_locale_parent_id_unique" ON "pages_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_locales_parent_id_idx" ON "pages_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mdx_section_order_idx" ON "pages_blocks_mdx_section" USING btree ("_order");
  CREATE INDEX "pages_blocks_mdx_section_parent_id_idx" ON "pages_blocks_mdx_section" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mdx_section_path_idx" ON "pages_blocks_mdx_section" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_mdx_section_locales_locale_parent_id_unique" ON "pages_blocks_mdx_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_mdx_section_locales_parent_id_idx" ON "pages_blocks_mdx_section_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalog_feed_order_idx" ON "pages_blocks_catalog_feed" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalog_feed_parent_id_idx" ON "pages_blocks_catalog_feed" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalog_feed_path_idx" ON "pages_blocks_catalog_feed" USING btree ("_path");
  CREATE INDEX "pages_blocks_catalog_feed_catalog_idx" ON "pages_blocks_catalog_feed" USING btree ("catalog_id");
  CREATE UNIQUE INDEX "pages_blocks_catalog_feed_locales_locale_parent_id_unique" ON "pages_blocks_catalog_feed_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalog_feed_locales_parent_id_idx" ON "pages_blocks_catalog_feed_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_items_order_idx" ON "pages_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_items_parent_id_idx" ON "pages_blocks_stats_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_stats_items_locales_locale_parent_id_unique" ON "pages_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_stats_items_locales_parent_id_idx" ON "pages_blocks_stats_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_order_idx" ON "pages_blocks_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_parent_id_idx" ON "pages_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_path_idx" ON "pages_blocks_stats" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_stats_locales_locale_parent_id_unique" ON "pages_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_stats_locales_parent_id_idx" ON "pages_blocks_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_items_order_idx" ON "pages_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_items_parent_id_idx" ON "pages_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_items_link_link_page_idx" ON "pages_blocks_timeline_items" USING btree ("link_page_id");
  CREATE INDEX "pages_blocks_timeline_items_link_link_catalog_idx" ON "pages_blocks_timeline_items" USING btree ("link_catalog_id");
  CREATE INDEX "pages_blocks_timeline_items_link_link_entry_idx" ON "pages_blocks_timeline_items" USING btree ("link_entry_id");
  CREATE UNIQUE INDEX "pages_blocks_timeline_items_locales_locale_parent_id_unique" ON "pages_blocks_timeline_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_timeline_items_locales_parent_id_idx" ON "pages_blocks_timeline_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_order_idx" ON "pages_blocks_timeline" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_parent_id_idx" ON "pages_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_path_idx" ON "pages_blocks_timeline" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_timeline_locales_locale_parent_id_unique" ON "pages_blocks_timeline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_timeline_locales_parent_id_idx" ON "pages_blocks_timeline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_people_grid_people_order_idx" ON "pages_blocks_people_grid_people" USING btree ("_order");
  CREATE INDEX "pages_blocks_people_grid_people_parent_id_idx" ON "pages_blocks_people_grid_people" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_people_grid_people_locales_locale_parent_id_uni" ON "pages_blocks_people_grid_people_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_people_grid_people_locales_parent_id_idx" ON "pages_blocks_people_grid_people_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_people_grid_order_idx" ON "pages_blocks_people_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_people_grid_parent_id_idx" ON "pages_blocks_people_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_people_grid_path_idx" ON "pages_blocks_people_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_people_grid_catalog_idx" ON "pages_blocks_people_grid" USING btree ("catalog_id");
  CREATE UNIQUE INDEX "pages_blocks_people_grid_locales_locale_parent_id_unique" ON "pages_blocks_people_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_people_grid_locales_parent_id_idx" ON "pages_blocks_people_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_downloads_items_order_idx" ON "pages_blocks_downloads_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_downloads_items_parent_id_idx" ON "pages_blocks_downloads_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_downloads_items_locales_locale_parent_id_unique" ON "pages_blocks_downloads_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_downloads_items_locales_parent_id_idx" ON "pages_blocks_downloads_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_downloads_order_idx" ON "pages_blocks_downloads" USING btree ("_order");
  CREATE INDEX "pages_blocks_downloads_parent_id_idx" ON "pages_blocks_downloads" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_downloads_path_idx" ON "pages_blocks_downloads" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_downloads_locales_locale_parent_id_unique" ON "pages_blocks_downloads_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_downloads_locales_parent_id_idx" ON "pages_blocks_downloads_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_faq_items_locales_locale_parent_id_unique" ON "pages_blocks_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_faq_items_locales_parent_id_idx" ON "pages_blocks_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_faq_locales_locale_parent_id_unique" ON "pages_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_faq_locales_parent_id_idx" ON "pages_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_ctas_order_idx" ON "pages_blocks_cta_banner_ctas" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_banner_ctas_parent_id_idx" ON "pages_blocks_cta_banner_ctas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_ctas_page_idx" ON "pages_blocks_cta_banner_ctas" USING btree ("page_id");
  CREATE INDEX "pages_blocks_cta_banner_ctas_catalog_idx" ON "pages_blocks_cta_banner_ctas" USING btree ("catalog_id");
  CREATE INDEX "pages_blocks_cta_banner_ctas_entry_idx" ON "pages_blocks_cta_banner_ctas" USING btree ("entry_id");
  CREATE UNIQUE INDEX "pages_blocks_cta_banner_ctas_locales_locale_parent_id_unique" ON "pages_blocks_cta_banner_ctas_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_ctas_locales_parent_id_idx" ON "pages_blocks_cta_banner_ctas_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_order_idx" ON "pages_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_banner_parent_id_idx" ON "pages_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_path_idx" ON "pages_blocks_cta_banner" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_cta_banner_locales_locale_parent_id_unique" ON "pages_blocks_cta_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_locales_parent_id_idx" ON "pages_blocks_cta_banner_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_spacer_divider_order_idx" ON "pages_blocks_spacer_divider" USING btree ("_order");
  CREATE INDEX "pages_blocks_spacer_divider_parent_id_idx" ON "pages_blocks_spacer_divider" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_spacer_divider_path_idx" ON "pages_blocks_spacer_divider" USING btree ("_path");
  CREATE INDEX "pages_is_home_idx" ON "pages" USING btree ("is_home");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_slug_idx" ON "pages_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_ctas_order_idx" ON "_pages_v_blocks_hero_ctas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_ctas_parent_id_idx" ON "_pages_v_blocks_hero_ctas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_ctas_page_idx" ON "_pages_v_blocks_hero_ctas" USING btree ("page_id");
  CREATE INDEX "_pages_v_blocks_hero_ctas_catalog_idx" ON "_pages_v_blocks_hero_ctas" USING btree ("catalog_id");
  CREATE INDEX "_pages_v_blocks_hero_ctas_entry_idx" ON "_pages_v_blocks_hero_ctas" USING btree ("entry_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_ctas_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_ctas_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_ctas_locales_parent_id_idx" ON "_pages_v_blocks_hero_ctas_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_panel_items_order_idx" ON "_pages_v_blocks_hero_panel_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_panel_items_parent_id_idx" ON "_pages_v_blocks_hero_panel_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_panel_items_locales_locale_parent_id_un" ON "_pages_v_blocks_hero_panel_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_panel_items_locales_parent_id_idx" ON "_pages_v_blocks_hero_panel_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_locales_parent_id_idx" ON "_pages_v_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mdx_section_order_idx" ON "_pages_v_blocks_mdx_section" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mdx_section_parent_id_idx" ON "_pages_v_blocks_mdx_section" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mdx_section_path_idx" ON "_pages_v_blocks_mdx_section" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_mdx_section_locales_locale_parent_id_unique" ON "_pages_v_blocks_mdx_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_mdx_section_locales_parent_id_idx" ON "_pages_v_blocks_mdx_section_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalog_feed_order_idx" ON "_pages_v_blocks_catalog_feed" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalog_feed_parent_id_idx" ON "_pages_v_blocks_catalog_feed" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalog_feed_path_idx" ON "_pages_v_blocks_catalog_feed" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_catalog_feed_catalog_idx" ON "_pages_v_blocks_catalog_feed" USING btree ("catalog_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalog_feed_locales_locale_parent_id_unique" ON "_pages_v_blocks_catalog_feed_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalog_feed_locales_parent_id_idx" ON "_pages_v_blocks_catalog_feed_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_items_order_idx" ON "_pages_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_items_parent_id_idx" ON "_pages_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_stats_items_locales_locale_parent_id_unique" ON "_pages_v_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_items_locales_parent_id_idx" ON "_pages_v_blocks_stats_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_order_idx" ON "_pages_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_parent_id_idx" ON "_pages_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_path_idx" ON "_pages_v_blocks_stats" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_stats_locales_locale_parent_id_unique" ON "_pages_v_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_locales_parent_id_idx" ON "_pages_v_blocks_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_items_order_idx" ON "_pages_v_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_items_parent_id_idx" ON "_pages_v_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_items_link_link_page_idx" ON "_pages_v_blocks_timeline_items" USING btree ("link_page_id");
  CREATE INDEX "_pages_v_blocks_timeline_items_link_link_catalog_idx" ON "_pages_v_blocks_timeline_items" USING btree ("link_catalog_id");
  CREATE INDEX "_pages_v_blocks_timeline_items_link_link_entry_idx" ON "_pages_v_blocks_timeline_items" USING btree ("link_entry_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_timeline_items_locales_locale_parent_id_uniq" ON "_pages_v_blocks_timeline_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_items_locales_parent_id_idx" ON "_pages_v_blocks_timeline_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_order_idx" ON "_pages_v_blocks_timeline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_parent_id_idx" ON "_pages_v_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_path_idx" ON "_pages_v_blocks_timeline" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_timeline_locales_locale_parent_id_unique" ON "_pages_v_blocks_timeline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_locales_parent_id_idx" ON "_pages_v_blocks_timeline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_people_grid_people_order_idx" ON "_pages_v_blocks_people_grid_people" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_people_grid_people_parent_id_idx" ON "_pages_v_blocks_people_grid_people" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_people_grid_people_locales_locale_parent_id_" ON "_pages_v_blocks_people_grid_people_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_people_grid_people_locales_parent_id_idx" ON "_pages_v_blocks_people_grid_people_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_people_grid_order_idx" ON "_pages_v_blocks_people_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_people_grid_parent_id_idx" ON "_pages_v_blocks_people_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_people_grid_path_idx" ON "_pages_v_blocks_people_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_people_grid_catalog_idx" ON "_pages_v_blocks_people_grid" USING btree ("catalog_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_people_grid_locales_locale_parent_id_unique" ON "_pages_v_blocks_people_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_people_grid_locales_parent_id_idx" ON "_pages_v_blocks_people_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_downloads_items_order_idx" ON "_pages_v_blocks_downloads_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_downloads_items_parent_id_idx" ON "_pages_v_blocks_downloads_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_downloads_items_locales_locale_parent_id_uni" ON "_pages_v_blocks_downloads_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_downloads_items_locales_parent_id_idx" ON "_pages_v_blocks_downloads_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_downloads_order_idx" ON "_pages_v_blocks_downloads" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_downloads_parent_id_idx" ON "_pages_v_blocks_downloads" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_downloads_path_idx" ON "_pages_v_blocks_downloads" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_downloads_locales_locale_parent_id_unique" ON "_pages_v_blocks_downloads_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_downloads_locales_parent_id_idx" ON "_pages_v_blocks_downloads_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_faq_items_locales_locale_parent_id_unique" ON "_pages_v_blocks_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_items_locales_parent_id_idx" ON "_pages_v_blocks_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_faq_locales_locale_parent_id_unique" ON "_pages_v_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_locales_parent_id_idx" ON "_pages_v_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_ctas_order_idx" ON "_pages_v_blocks_cta_banner_ctas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_banner_ctas_parent_id_idx" ON "_pages_v_blocks_cta_banner_ctas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_ctas_page_idx" ON "_pages_v_blocks_cta_banner_ctas" USING btree ("page_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_ctas_catalog_idx" ON "_pages_v_blocks_cta_banner_ctas" USING btree ("catalog_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_ctas_entry_idx" ON "_pages_v_blocks_cta_banner_ctas" USING btree ("entry_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_cta_banner_ctas_locales_locale_parent_id_uni" ON "_pages_v_blocks_cta_banner_ctas_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_ctas_locales_parent_id_idx" ON "_pages_v_blocks_cta_banner_ctas_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_order_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_banner_parent_id_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_path_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_cta_banner_locales_locale_parent_id_unique" ON "_pages_v_blocks_cta_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_locales_parent_id_idx" ON "_pages_v_blocks_cta_banner_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_spacer_divider_order_idx" ON "_pages_v_blocks_spacer_divider" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_spacer_divider_parent_id_idx" ON "_pages_v_blocks_spacer_divider" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_spacer_divider_path_idx" ON "_pages_v_blocks_spacer_divider" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_is_home_idx" ON "_pages_v" USING btree ("version_is_home");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "entries_catalog_idx" ON "entries" USING btree ("catalog_id");
  CREATE INDEX "entries_workflow_status_idx" ON "entries" USING btree ("workflow_status");
  CREATE INDEX "entries_published_at_idx" ON "entries" USING btree ("published_at");
  CREATE INDEX "entries_updated_at_idx" ON "entries" USING btree ("updated_at");
  CREATE INDEX "entries_created_at_idx" ON "entries" USING btree ("created_at");
  CREATE INDEX "entries__status_idx" ON "entries" USING btree ("_status");
  CREATE INDEX "entries_slug_idx" ON "entries_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "entries_locales_locale_parent_id_unique" ON "entries_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "entries_locales_parent_id_idx" ON "entries_locales" USING btree ("_parent_id");
  CREATE INDEX "entries_texts_order_parent" ON "entries_texts" USING btree ("order","parent_id");
  CREATE INDEX "_entries_v_parent_idx" ON "_entries_v" USING btree ("parent_id");
  CREATE INDEX "_entries_v_version_version_catalog_idx" ON "_entries_v" USING btree ("version_catalog_id");
  CREATE INDEX "_entries_v_version_version_workflow_status_idx" ON "_entries_v" USING btree ("version_workflow_status");
  CREATE INDEX "_entries_v_version_version_published_at_idx" ON "_entries_v" USING btree ("version_published_at");
  CREATE INDEX "_entries_v_version_version_updated_at_idx" ON "_entries_v" USING btree ("version_updated_at");
  CREATE INDEX "_entries_v_version_version_created_at_idx" ON "_entries_v" USING btree ("version_created_at");
  CREATE INDEX "_entries_v_version_version__status_idx" ON "_entries_v" USING btree ("version__status");
  CREATE INDEX "_entries_v_created_at_idx" ON "_entries_v" USING btree ("created_at");
  CREATE INDEX "_entries_v_updated_at_idx" ON "_entries_v" USING btree ("updated_at");
  CREATE INDEX "_entries_v_snapshot_idx" ON "_entries_v" USING btree ("snapshot");
  CREATE INDEX "_entries_v_published_locale_idx" ON "_entries_v" USING btree ("published_locale");
  CREATE INDEX "_entries_v_latest_idx" ON "_entries_v" USING btree ("latest");
  CREATE INDEX "_entries_v_version_version_slug_idx" ON "_entries_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_entries_v_locales_locale_parent_id_unique" ON "_entries_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_entries_v_locales_parent_id_idx" ON "_entries_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_entries_v_texts_order_parent" ON "_entries_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "catalogs_field_schema_options_order_idx" ON "catalogs_field_schema_options" USING btree ("_order");
  CREATE INDEX "catalogs_field_schema_options_parent_id_idx" ON "catalogs_field_schema_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "catalogs_field_schema_options_locales_locale_parent_id_uniqu" ON "catalogs_field_schema_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "catalogs_field_schema_options_locales_parent_id_idx" ON "catalogs_field_schema_options_locales" USING btree ("_parent_id");
  CREATE INDEX "catalogs_field_schema_order_idx" ON "catalogs_field_schema" USING btree ("_order");
  CREATE INDEX "catalogs_field_schema_parent_id_idx" ON "catalogs_field_schema" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "catalogs_field_schema_locales_locale_parent_id_unique" ON "catalogs_field_schema_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "catalogs_field_schema_locales_parent_id_idx" ON "catalogs_field_schema_locales" USING btree ("_parent_id");
  CREATE INDEX "catalogs_taxonomy_order_idx" ON "catalogs_taxonomy" USING btree ("_order");
  CREATE INDEX "catalogs_taxonomy_parent_id_idx" ON "catalogs_taxonomy" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "catalogs_taxonomy_locales_locale_parent_id_unique" ON "catalogs_taxonomy_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "catalogs_taxonomy_locales_parent_id_idx" ON "catalogs_taxonomy_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "catalogs_key_idx" ON "catalogs" USING btree ("key");
  CREATE INDEX "catalogs_updated_at_idx" ON "catalogs" USING btree ("updated_at");
  CREATE INDEX "catalogs_created_at_idx" ON "catalogs" USING btree ("created_at");
  CREATE INDEX "catalogs_slug_idx" ON "catalogs_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "catalogs_locales_locale_parent_id_unique" ON "catalogs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "catalogs_locales_parent_id_idx" ON "catalogs_locales" USING btree ("_parent_id");
  CREATE INDEX "assets_updated_at_idx" ON "assets" USING btree ("updated_at");
  CREATE INDEX "assets_created_at_idx" ON "assets" USING btree ("created_at");
  CREATE UNIQUE INDEX "assets_filename_idx" ON "assets" USING btree ("filename");
  CREATE INDEX "assets_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "assets" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "assets_sizes_card_sizes_card_filename_idx" ON "assets" USING btree ("sizes_card_filename");
  CREATE UNIQUE INDEX "assets_locales_locale_parent_id_unique" ON "assets_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "assets_locales_parent_id_idx" ON "assets_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "audit_logs_actor_idx" ON "audit_logs" USING btree ("actor_id");
  CREATE INDEX "audit_logs_action_idx" ON "audit_logs" USING btree ("action");
  CREATE INDEX "audit_logs_resource_idx" ON "audit_logs" USING btree ("resource");
  CREATE INDEX "audit_logs_resource_id_idx" ON "audit_logs" USING btree ("resource_id");
  CREATE INDEX "audit_logs_updated_at_idx" ON "audit_logs" USING btree ("updated_at");
  CREATE INDEX "audit_logs_created_at_idx" ON "audit_logs" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_entries_id_idx" ON "payload_locked_documents_rels" USING btree ("entries_id");
  CREATE INDEX "payload_locked_documents_rels_catalogs_id_idx" ON "payload_locked_documents_rels" USING btree ("catalogs_id");
  CREATE INDEX "payload_locked_documents_rels_assets_id_idx" ON "payload_locked_documents_rels" USING btree ("assets_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_audit_logs_id_idx" ON "payload_locked_documents_rels" USING btree ("audit_logs_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE UNIQUE INDEX "theme_config_locales_locale_parent_id_unique" ON "theme_config_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "theme_config_locales_parent_id_idx" ON "theme_config_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_header_children_order_idx" ON "navigation_header_children" USING btree ("_order");
  CREATE INDEX "navigation_header_children_parent_id_idx" ON "navigation_header_children" USING btree ("_parent_id");
  CREATE INDEX "navigation_header_children_page_idx" ON "navigation_header_children" USING btree ("page_id");
  CREATE INDEX "navigation_header_children_catalog_idx" ON "navigation_header_children" USING btree ("catalog_id");
  CREATE INDEX "navigation_header_children_entry_idx" ON "navigation_header_children" USING btree ("entry_id");
  CREATE UNIQUE INDEX "navigation_header_children_locales_locale_parent_id_unique" ON "navigation_header_children_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_header_children_locales_parent_id_idx" ON "navigation_header_children_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_header_order_idx" ON "navigation_header" USING btree ("_order");
  CREATE INDEX "navigation_header_parent_id_idx" ON "navigation_header" USING btree ("_parent_id");
  CREATE INDEX "navigation_header_page_idx" ON "navigation_header" USING btree ("page_id");
  CREATE INDEX "navigation_header_catalog_idx" ON "navigation_header" USING btree ("catalog_id");
  CREATE INDEX "navigation_header_entry_idx" ON "navigation_header" USING btree ("entry_id");
  CREATE UNIQUE INDEX "navigation_header_locales_locale_parent_id_unique" ON "navigation_header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_header_locales_parent_id_idx" ON "navigation_header_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_columns_links_order_idx" ON "navigation_footer_columns_links" USING btree ("_order");
  CREATE INDEX "navigation_footer_columns_links_parent_id_idx" ON "navigation_footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_columns_links_page_idx" ON "navigation_footer_columns_links" USING btree ("page_id");
  CREATE INDEX "navigation_footer_columns_links_catalog_idx" ON "navigation_footer_columns_links" USING btree ("catalog_id");
  CREATE INDEX "navigation_footer_columns_links_entry_idx" ON "navigation_footer_columns_links" USING btree ("entry_id");
  CREATE UNIQUE INDEX "navigation_footer_columns_links_locales_locale_parent_id_uni" ON "navigation_footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_footer_columns_links_locales_parent_id_idx" ON "navigation_footer_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_columns_order_idx" ON "navigation_footer_columns" USING btree ("_order");
  CREATE INDEX "navigation_footer_columns_parent_id_idx" ON "navigation_footer_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_footer_columns_locales_locale_parent_id_unique" ON "navigation_footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_footer_columns_locales_parent_id_idx" ON "navigation_footer_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_social_order_idx" ON "navigation_social" USING btree ("_order");
  CREATE INDEX "navigation_social_parent_id_idx" ON "navigation_social" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_locales_locale_parent_id_unique" ON "navigation_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_locales_parent_id_idx" ON "navigation_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero_ctas" CASCADE;
  DROP TABLE "pages_blocks_hero_ctas_locales" CASCADE;
  DROP TABLE "pages_blocks_hero_panel_items" CASCADE;
  DROP TABLE "pages_blocks_hero_panel_items_locales" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_mdx_section" CASCADE;
  DROP TABLE "pages_blocks_mdx_section_locales" CASCADE;
  DROP TABLE "pages_blocks_catalog_feed" CASCADE;
  DROP TABLE "pages_blocks_catalog_feed_locales" CASCADE;
  DROP TABLE "pages_blocks_stats_items" CASCADE;
  DROP TABLE "pages_blocks_stats_items_locales" CASCADE;
  DROP TABLE "pages_blocks_stats" CASCADE;
  DROP TABLE "pages_blocks_stats_locales" CASCADE;
  DROP TABLE "pages_blocks_timeline_items" CASCADE;
  DROP TABLE "pages_blocks_timeline_items_locales" CASCADE;
  DROP TABLE "pages_blocks_timeline" CASCADE;
  DROP TABLE "pages_blocks_timeline_locales" CASCADE;
  DROP TABLE "pages_blocks_people_grid_people" CASCADE;
  DROP TABLE "pages_blocks_people_grid_people_locales" CASCADE;
  DROP TABLE "pages_blocks_people_grid" CASCADE;
  DROP TABLE "pages_blocks_people_grid_locales" CASCADE;
  DROP TABLE "pages_blocks_downloads_items" CASCADE;
  DROP TABLE "pages_blocks_downloads_items_locales" CASCADE;
  DROP TABLE "pages_blocks_downloads" CASCADE;
  DROP TABLE "pages_blocks_downloads_locales" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq_items_locales" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_faq_locales" CASCADE;
  DROP TABLE "pages_blocks_cta_banner_ctas" CASCADE;
  DROP TABLE "pages_blocks_cta_banner_ctas_locales" CASCADE;
  DROP TABLE "pages_blocks_cta_banner" CASCADE;
  DROP TABLE "pages_blocks_cta_banner_locales" CASCADE;
  DROP TABLE "pages_blocks_spacer_divider" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_ctas" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_ctas_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_panel_items" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_panel_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_mdx_section" CASCADE;
  DROP TABLE "_pages_v_blocks_mdx_section_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalog_feed" CASCADE;
  DROP TABLE "_pages_v_blocks_catalog_feed_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_items" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline_items" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_people_grid_people" CASCADE;
  DROP TABLE "_pages_v_blocks_people_grid_people_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_people_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_people_grid_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_downloads_items" CASCADE;
  DROP TABLE "_pages_v_blocks_downloads_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_downloads" CASCADE;
  DROP TABLE "_pages_v_blocks_downloads_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_banner_ctas" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_banner_ctas_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_banner" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_banner_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_spacer_divider" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "entries" CASCADE;
  DROP TABLE "entries_locales" CASCADE;
  DROP TABLE "entries_texts" CASCADE;
  DROP TABLE "_entries_v" CASCADE;
  DROP TABLE "_entries_v_locales" CASCADE;
  DROP TABLE "_entries_v_texts" CASCADE;
  DROP TABLE "catalogs_field_schema_options" CASCADE;
  DROP TABLE "catalogs_field_schema_options_locales" CASCADE;
  DROP TABLE "catalogs_field_schema" CASCADE;
  DROP TABLE "catalogs_field_schema_locales" CASCADE;
  DROP TABLE "catalogs_taxonomy" CASCADE;
  DROP TABLE "catalogs_taxonomy_locales" CASCADE;
  DROP TABLE "catalogs" CASCADE;
  DROP TABLE "catalogs_locales" CASCADE;
  DROP TABLE "assets" CASCADE;
  DROP TABLE "assets_locales" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "audit_logs" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "theme_config" CASCADE;
  DROP TABLE "theme_config_locales" CASCADE;
  DROP TABLE "navigation_header_children" CASCADE;
  DROP TABLE "navigation_header_children_locales" CASCADE;
  DROP TABLE "navigation_header" CASCADE;
  DROP TABLE "navigation_header_locales" CASCADE;
  DROP TABLE "navigation_footer_columns_links" CASCADE;
  DROP TABLE "navigation_footer_columns_links_locales" CASCADE;
  DROP TABLE "navigation_footer_columns" CASCADE;
  DROP TABLE "navigation_footer_columns_locales" CASCADE;
  DROP TABLE "navigation_social" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "navigation_locales" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_pages_blocks_hero_ctas_type";
  DROP TYPE "public"."enum_pages_blocks_hero_ctas_variant";
  DROP TYPE "public"."enum_pages_blocks_hero_variant";
  DROP TYPE "public"."enum_pages_blocks_hero_panel_kind";
  DROP TYPE "public"."enum_pages_blocks_mdx_section_width";
  DROP TYPE "public"."enum_pages_blocks_catalog_feed_layout";
  DROP TYPE "public"."enum_pages_blocks_stats_variant";
  DROP TYPE "public"."enum_pages_blocks_timeline_items_status";
  DROP TYPE "public"."enum_pages_blocks_timeline_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_timeline_orientation";
  DROP TYPE "public"."enum_pages_blocks_people_grid_source";
  DROP TYPE "public"."enum_pages_blocks_people_grid_columns";
  DROP TYPE "public"."enum_pages_blocks_downloads_variant";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_ctas_type";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_ctas_variant";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_tone";
  DROP TYPE "public"."enum_pages_blocks_spacer_divider_size";
  DROP TYPE "public"."enum_pages_blocks_spacer_divider_rule";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_ctas_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_ctas_variant";
  DROP TYPE "public"."enum__pages_v_blocks_hero_variant";
  DROP TYPE "public"."enum__pages_v_blocks_hero_panel_kind";
  DROP TYPE "public"."enum__pages_v_blocks_mdx_section_width";
  DROP TYPE "public"."enum__pages_v_blocks_catalog_feed_layout";
  DROP TYPE "public"."enum__pages_v_blocks_stats_variant";
  DROP TYPE "public"."enum__pages_v_blocks_timeline_items_status";
  DROP TYPE "public"."enum__pages_v_blocks_timeline_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_timeline_orientation";
  DROP TYPE "public"."enum__pages_v_blocks_people_grid_source";
  DROP TYPE "public"."enum__pages_v_blocks_people_grid_columns";
  DROP TYPE "public"."enum__pages_v_blocks_downloads_variant";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_ctas_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_ctas_variant";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_tone";
  DROP TYPE "public"."enum__pages_v_blocks_spacer_divider_size";
  DROP TYPE "public"."enum__pages_v_blocks_spacer_divider_rule";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_entries_workflow_status";
  DROP TYPE "public"."enum_entries_status";
  DROP TYPE "public"."enum__entries_v_version_workflow_status";
  DROP TYPE "public"."enum__entries_v_version_status";
  DROP TYPE "public"."enum__entries_v_published_locale";
  DROP TYPE "public"."enum_catalogs_field_schema_type";
  DROP TYPE "public"."enum_catalogs_list_layout";
  DROP TYPE "public"."enum_catalogs_default_sort_direction";
  DROP TYPE "public"."enum_redirects_status_code";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_audit_logs_action";
  DROP TYPE "public"."enum_theme_config_default_color_scheme";
  DROP TYPE "public"."enum_theme_config_fonts_fa";
  DROP TYPE "public"."enum_theme_config_fonts_en";
  DROP TYPE "public"."enum_theme_config_fonts_mono";
  DROP TYPE "public"."enum_theme_config_radius_preset";
  DROP TYPE "public"."enum_theme_config_header_variant";
  DROP TYPE "public"."enum_theme_config_footer_variant";
  DROP TYPE "public"."enum_theme_config_top_accent_rule";
  DROP TYPE "public"."enum_theme_config_announcement_tone";
  DROP TYPE "public"."enum_navigation_header_children_type";
  DROP TYPE "public"."enum_navigation_header_type";
  DROP TYPE "public"."enum_navigation_footer_columns_links_type";
  DROP TYPE "public"."enum_navigation_social_platform";
  DROP TYPE "public"."enum_site_settings_default_locale";
  DROP TYPE "public"."enum_site_settings_analytics_provider";`)
}
