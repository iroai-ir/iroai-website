import type { CatalogFieldType, ListLayout } from '../../src/contracts/catalog'
import { type SeedContext, tally } from './lib/context'
import { type Loc, t } from './lib/l10n'
import { upsertBilingual } from './lib/upsert'

interface FieldDef {
  name: string
  label: Loc
  type: CatalogFieldType
  options?: { value: string; label: Loc }[]
  required?: boolean
  filterable?: boolean
  sortable?: boolean
  showInListCard?: boolean
  helpText?: Loc
}

export interface CatalogSeed {
  key: string
  slug: Loc
  title: Loc
  description: Loc
  listLayout: ListLayout
  enableDetailPage: boolean
  enableSiblingNav: boolean
  defaultGroupByField?: string | null
  defaultSort?: { field: string; direction: 'asc' | 'desc' } | null
  pageSize?: number | null
  fieldSchema: FieldDef[]
  taxonomy: { value: string; label: Loc }[]
  committeeEditable: boolean
  enableRss: boolean
  seoDefaults: { titleTemplate: Loc; description: Loc }
}

const opt = (value: string, fa: string, en: string) => ({ value, label: t(fa, en) })

export const STAGE_OPTIONS = [
  opt('stage_1', 'مرحلهٔ اول', 'Stage 1'),
  opt('stage_2', 'مرحلهٔ دوم', 'Stage 2'),
  opt('stage_3', 'مرحلهٔ سوم / دورهٔ تابستان', 'Stage 3 / Summer Camp'),
  opt('team_selection', 'انتخاب تیم', 'Team Selection'),
  opt('practice', 'تمرینی', 'Practice'),
]

export const DOMAIN_OPTIONS = [
  opt('ML', 'یادگیری ماشین', 'Machine Learning'),
  opt('DL', 'یادگیری عمیق', 'Deep Learning'),
  opt('CV', 'بینایی ماشین', 'Computer Vision'),
  opt('NLP', 'پردازش زبان طبیعی', 'Natural Language Processing'),
  opt('Math', 'مبانی ریاضی', 'Mathematical Foundations'),
  opt('Tabular', 'داده‌های جدولی', 'Tabular Data'),
  opt('RL', 'یادگیری تقویتی', 'Reinforcement Learning'),
]

export const FORMAT_OPTIONS = [
  opt('written', 'کتبی', 'Written'),
  opt('coding_notebook', 'برنامه‌نویسی (دفترچهٔ کد)', 'Coding notebook'),
  opt('hybrid', 'ترکیبی', 'Hybrid'),
]

export const SYLLABUS_AREA_OPTIONS = [
  opt('probability_statistics', 'احتمال و آمار', 'Probability and Statistics'),
  opt('linear_algebra', 'جبر خطی', 'Linear Algebra'),
  opt('calculus_optimization', 'حسابان و بهینه‌سازی', 'Calculus and Optimization'),
  opt('programming', 'برنامه‌نویسی و ابزارها', 'Programming and Tools'),
  opt('machine_learning', 'یادگیری ماشین', 'Machine Learning'),
  opt('deep_learning', 'یادگیری عمیق', 'Deep Learning'),
  opt('computer_vision', 'بینایی ماشین', 'Computer Vision'),
  opt('nlp', 'پردازش زبان طبیعی', 'Natural Language Processing'),
  opt('general', 'عمومی', 'General'),
]

export const TRACK_OPTIONS = [
  opt('theory', 'نظری', 'Theory'),
  opt('practice', 'عملی', 'Practice'),
  opt('both', 'نظری و عملی', 'Both'),
]

export const LEVEL_OPTIONS = [
  opt('intro', 'مقدماتی', 'Introductory'),
  opt('intermediate', 'متوسط', 'Intermediate'),
  opt('advanced', 'پیشرفته', 'Advanced'),
]

export const RESOURCE_TYPE_OPTIONS = [
  opt('lecture_notes', 'جزوهٔ آموزشی', 'Lecture notes'),
  opt('course', 'دورهٔ آموزشی', 'Course'),
  opt('book', 'کتاب', 'Book'),
  opt('notebook', 'دفترچهٔ کد', 'Notebook'),
  opt('video', 'ویدئو', 'Video'),
  opt('website', 'وب‌سایت', 'Website'),
]

export const CATALOG_SEEDS: CatalogSeed[] = [
  {
    key: 'news',
    slug: t('akhbar', 'news'),
    title: t('اخبار و اطلاعیه‌ها', 'News & Notices'),
    description: t(
      'اطلاعیه‌های رسمی، زمان‌بندی آزمون‌ها، فراخوان‌ها و اعلام نتایج کمیتهٔ ملی المپیاد هوش مصنوعی.',
      'Official notices, exam schedules, calls and results announcements of the IrOAI National Committee.',
    ),
    listLayout: 'list',
    enableDetailPage: true,
    enableSiblingNav: false,
    defaultGroupByField: null,
    defaultSort: { field: 'publishedAt', direction: 'desc' },
    pageSize: 12,
    fieldSchema: [
      {
        name: 'noticeNumber',
        label: t('شمارهٔ اطلاعیه', 'Notice number'),
        type: 'text',
        showInListCard: true,
        helpText: t('شمارهٔ ثبت دبیرخانه، مانند ۱۴۰۵/۰۱۲', 'Secretariat registry number, e.g. 1405/012'),
      },
      {
        name: 'editionNumber',
        label: t('دوره', 'Edition'),
        type: 'number',
        filterable: true,
        sortable: true,
      },
      {
        name: 'deadline',
        label: t('مهلت', 'Deadline'),
        type: 'date',
        showInListCard: true,
        sortable: true,
      },
      {
        name: 'attachment',
        label: t('پیوست', 'Attachment'),
        type: 'asset',
      },
    ],
    taxonomy: [
      opt('official_notice', 'اطلاعیهٔ رسمی', 'Official Notice'),
      opt('exam_schedule', 'زمان‌بندی آزمون', 'Exam Schedule'),
      opt('call_for_tasks', 'فراخوان طراحی سؤال', 'Call for Tasks'),
      opt('results', 'اعلام نتایج', 'Results'),
    ],
    committeeEditable: false,
    enableRss: true,
    seoDefaults: {
      titleTemplate: t('%s | اخبار المپیاد ملی هوش مصنوعی', '%s | IrOAI News'),
      description: t(
        'آخرین اطلاعیه‌ها و اخبار رسمی المپیاد ملی هوش مصنوعی ایران.',
        'The latest official notices and news of IrOAI.',
      ),
    },
  },
  {
    key: 'problems',
    slug: t('soalat', 'problems'),
    title: t('بایگانی سؤال‌ها', 'Problem Archive'),
    description: t(
      'سؤال‌های مراحل مختلف المپیاد به تفکیک مرحله و دوره، همراه با راهنمایی و پاسخ تشریحی.',
      'Olympiad problems by stage and edition, with hints and worked solutions.',
    ),
    listLayout: 'table',
    enableDetailPage: true,
    enableSiblingNav: true,
    defaultGroupByField: 'stage,editionNumber',
    defaultSort: { field: 'problemIndex', direction: 'asc' },
    pageSize: 50,
    fieldSchema: [
      {
        name: 'stage',
        label: t('مرحله', 'Stage'),
        type: 'select',
        options: STAGE_OPTIONS,
        required: true,
        filterable: true,
        sortable: true,
        showInListCard: true,
      },
      {
        name: 'editionNumber',
        label: t('دوره', 'Edition'),
        type: 'number',
        filterable: true,
        sortable: true,
        showInListCard: true,
      },
      {
        name: 'examDate',
        label: t('تاریخ آزمون', 'Exam date'),
        type: 'date',
        sortable: true,
        showInListCard: true,
      },
      {
        name: 'problemIndex',
        label: t('شمارهٔ سؤال', 'Problem number'),
        type: 'number',
        required: true,
        sortable: true,
        showInListCard: true,
      },
      {
        name: 'domain',
        label: t('حوزه', 'Domain'),
        type: 'select',
        options: DOMAIN_OPTIONS,
        filterable: true,
        showInListCard: true,
      },
      {
        name: 'format',
        label: t('قالب', 'Format'),
        type: 'select',
        options: FORMAT_OPTIONS,
        filterable: true,
        showInListCard: true,
      },
      {
        name: 'datasetAsset',
        label: t('دادگان', 'Dataset'),
        type: 'asset',
        helpText: t('فایل دادگان سؤال (در صورت وجود)', 'Task dataset file, if any'),
      },
      {
        name: 'starterNotebookAsset',
        label: t('دفترچهٔ آغازین', 'Starter notebook'),
        type: 'asset',
      },
    ],
    taxonomy: [],
    committeeEditable: true,
    enableRss: false,
    seoDefaults: {
      titleTemplate: t('%s | بایگانی سؤال‌های المپیاد هوش مصنوعی', '%s | IrOAI Problem Archive'),
      description: t(
        'بایگانی سؤال‌های المپیاد ملی هوش مصنوعی ایران به تفکیک مرحله و دوره.',
        'Archive of IrOAI problems by stage and edition.',
      ),
    },
  },
  {
    key: 'resources',
    slug: t('manabe', 'resources'),
    title: t('منابع آموزشی', 'Learning Resources'),
    description: t(
      'جزوه‌های آموزشی کمیته و منابع معتبر آزاد برای آمادگی، مرتب‌شده بر اساس سرفصل رسمی.',
      'Committee lecture notes and reputable open resources for preparation, organised by the official syllabus.',
    ),
    listLayout: 'table',
    enableDetailPage: true,
    enableSiblingNav: false,
    defaultGroupByField: 'syllabusArea',
    defaultSort: { field: 'sortOrder', direction: 'asc' },
    pageSize: 60,
    fieldSchema: [
      {
        name: 'syllabusArea',
        label: t('سرفصل', 'Syllabus area'),
        type: 'select',
        options: SYLLABUS_AREA_OPTIONS,
        required: true,
        filterable: true,
        showInListCard: true,
      },
      {
        name: 'track',
        label: t('بخش', 'Track'),
        type: 'select',
        options: TRACK_OPTIONS,
        required: true,
        filterable: true,
        showInListCard: true,
      },
      {
        name: 'level',
        label: t('سطح', 'Level'),
        type: 'select',
        options: LEVEL_OPTIONS,
        filterable: true,
        showInListCard: true,
      },
      {
        name: 'resourceType',
        label: t('نوع منبع', 'Resource type'),
        type: 'select',
        options: RESOURCE_TYPE_OPTIONS,
        filterable: true,
        showInListCard: true,
      },
      {
        name: 'externalUrl',
        label: t('پیوند', 'Link'),
        type: 'url',
        showInListCard: true,
      },
      {
        name: 'fileAsset',
        label: t('فایل', 'File'),
        type: 'asset',
      },
    ],
    taxonomy: [
      opt('committee_notes', 'جزوهٔ کمیته', 'Committee notes'),
      opt('open_resource', 'منبع آزاد', 'Open resource'),
    ],
    committeeEditable: true,
    enableRss: false,
    seoDefaults: {
      titleTemplate: t('%s | منابع آموزشی المپیاد هوش مصنوعی', '%s | IrOAI Resources'),
      description: t(
        'منابع آموزشی آمادگی برای المپیاد ملی هوش مصنوعی ایران.',
        'Learning resources for IrOAI.',
      ),
    },
  },
  {
    key: 'editions',
    slug: t('dorehha', 'editions'),
    title: t('دوره‌های المپیاد', 'Olympiad Editions'),
    description: t(
      'گاه‌شمار دوره‌های المپیاد ملی هوش مصنوعی: زمان‌بندی، آیین‌نامه و آمار هر دوره.',
      'IrOAI schedules, rules and statistics by edition.',
    ),
    listLayout: 'timeline',
    enableDetailPage: true,
    enableSiblingNav: true,
    defaultGroupByField: null,
    defaultSort: { field: 'editionNumber', direction: 'desc' },
    pageSize: 20,
    fieldSchema: [
      {
        name: 'editionNumber',
        label: t('شمارهٔ دوره', 'Edition number'),
        type: 'number',
        required: true,
        sortable: true,
        showInListCard: true,
      },
      {
        name: 'shamsiYear',
        label: t('سال تحصیلی (شمسی)', 'Academic year (Solar Hijri)'),
        type: 'text',
        showInListCard: true,
      },
      {
        name: 'gregorianYear',
        label: t('سال میلادی', 'Gregorian year'),
        type: 'text',
        showInListCard: true,
      },
      {
        name: 'hostCity',
        label: t('محل برگزاری مرحلهٔ نهایی', 'Final stage host city'),
        type: 'localized_text',
      },
      {
        name: 'status',
        label: t('وضعیت', 'Status'),
        type: 'select',
        options: [
          opt('upcoming', 'پیش رو', 'Upcoming'),
          opt('ongoing', 'در حال برگزاری', 'Ongoing'),
          opt('completed', 'برگزارشده', 'Completed'),
        ],
        required: true,
        filterable: true,
        showInListCard: true,
      },
      {
        name: 'rulesPdfAsset',
        label: t('آیین‌نامهٔ دوره (PDF)', 'Edition rules (PDF)'),
        type: 'asset',
      },
      {
        name: 'statisticsSummary',
        label: t('خلاصهٔ آمار', 'Statistics summary'),
        type: 'localized_text',
        showInListCard: true,
      },
    ],
    taxonomy: [],
    committeeEditable: true,
    enableRss: false,
    seoDefaults: {
      titleTemplate: t('%s | دوره‌های المپیاد ملی هوش مصنوعی', '%s | IrOAI Editions'),
      description: t(
        'دوره‌های برگزارشده و پیش روی المپیاد ملی هوش مصنوعی ایران.',
        'Past and upcoming editions of IrOAI.',
      ),
    },
  },
  {
    key: 'honors',
    slug: t('eftekharat', 'honors'),
    title: t('افتخارات و برگزیدگان', 'Honors & Medalists'),
    description: t(
      'برگزیدگان دوره‌های ملی و نتایج تیم ایران در المپیاد بین‌المللی هوش مصنوعی (IOAI).',
      'National medalists and the results of Team Iran at the International Olympiad in Artificial Intelligence (IOAI).',
    ),
    listLayout: 'table',
    enableDetailPage: false,
    enableSiblingNav: false,
    defaultGroupByField: 'editionNumber',
    defaultSort: { field: 'sortOrder', direction: 'asc' },
    pageSize: 100,
    fieldSchema: [
      {
        name: 'scope',
        label: t('سطح', 'Scope'),
        type: 'select',
        options: [opt('national', 'ملی', 'National'), opt('ioai', 'بین‌المللی (IOAI)', 'International (IOAI)')],
        required: true,
        filterable: true,
        showInListCard: true,
      },
      {
        name: 'editionNumber',
        label: t('دوره', 'Edition'),
        type: 'number',
        filterable: true,
        sortable: true,
        showInListCard: true,
      },
      {
        name: 'year',
        label: t('سال', 'Year'),
        type: 'text',
        sortable: true,
        showInListCard: true,
      },
      {
        name: 'medal',
        label: t('مدال', 'Medal'),
        type: 'select',
        options: [
          opt('gold', 'طلا', 'Gold'),
          opt('silver', 'نقره', 'Silver'),
          opt('bronze', 'برنز', 'Bronze'),
          opt('honorable', 'دیپلم افتخار', 'Honorable mention'),
        ],
        required: true,
        filterable: true,
        sortable: true,
        showInListCard: true,
      },
      {
        name: 'studentName',
        label: t('نام دانش‌آموز', 'Student name'),
        type: 'localized_text',
        required: true,
        showInListCard: true,
      },
      {
        name: 'affiliation',
        label: t('استان / مدرسه', 'Province / school'),
        type: 'localized_text',
        showInListCard: true,
      },
    ],
    taxonomy: [],
    committeeEditable: false,
    enableRss: false,
    seoDefaults: {
      titleTemplate: t('%s | افتخارات المپیاد ملی هوش مصنوعی', '%s | IrOAI Honors'),
      description: t(
        'برگزیدگان المپیاد ملی هوش مصنوعی ایران.',
        'Medalists of IrOAI.',
      ),
    },
  },
  {
    key: 'committee',
    slug: t('komite', 'committee'),
    title: t('کمیته‌ها و همکاران', 'Committees & Collaborators'),
    description: t(
      'کمیتهٔ علمی، کمیتهٔ فنی و نهادهای همکار المپیاد ملی هوش مصنوعی ایران.',
      'Scientific Committee, Technical Committee and collaborating institutions of IrOAI.',
    ),
    listLayout: 'people-grid',
    enableDetailPage: false,
    enableSiblingNav: false,
    defaultGroupByField: 'group',
    defaultSort: { field: 'sortOrder', direction: 'asc' },
    pageSize: 60,
    fieldSchema: [
      {
        name: 'group',
        label: t('گروه', 'Group'),
        type: 'select',
        options: [
          opt('scientific_committee', 'کمیتهٔ علمی', 'Scientific Committee'),
          opt('technical_committee', 'کمیتهٔ فنی', 'Technical Committee'),
          opt('collaborators', 'همکاران', 'Collaborators'),
        ],
        required: true,
        filterable: true,
        showInListCard: true,
      },
      {
        name: 'academicTitle',
        label: t('عنوان علمی', 'Academic title'),
        type: 'localized_text',
        showInListCard: true,
      },
      {
        name: 'affiliation',
        label: t('وابستگی سازمانی', 'Affiliation'),
        type: 'localized_text',
        showInListCard: true,
      },
      {
        name: 'profileUrl',
        label: t('صفحهٔ معرفی', 'Profile URL'),
        type: 'url',
      },
      {
        name: 'avatarAsset',
        label: t('تصویر', 'Photo'),
        type: 'asset',
      },
    ],
    taxonomy: [],
    committeeEditable: false,
    enableRss: false,
    seoDefaults: {
      titleTemplate: t('%s | کمیته‌های المپیاد ملی هوش مصنوعی', '%s | IrOAI Committees'),
      description: t(
        'معرفی کمیته‌های علمی و فنی المپیاد ملی هوش مصنوعی ایران.',
        'The scientific and technical committees of IrOAI.',
      ),
    },
  },
]

export async function seedCatalogs(ctx: SeedContext): Promise<void> {
  for (const raw of CATALOG_SEEDS) {
    const catalog = {
      ...raw,
      fieldSchema: raw.fieldSchema.map((f) => ({
        ...f,
        required: Boolean(f.required),
        filterable: Boolean(f.filterable),
        sortable: Boolean(f.sortable),
        showInListCard: Boolean(f.showInListCard),
      })),
    }
    const { doc, created } = await upsertBilingual(
      ctx.payload,
      'catalogs' as never,
      { key: { equals: catalog.key } },
      catalog,
    )
    ctx.catalogs.set(catalog.key, doc.id)
    tally(ctx, 'catalogs', created)
  }
}
