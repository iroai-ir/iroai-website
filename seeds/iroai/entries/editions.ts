import type { SeedContext } from '../lib/context'
import { optionalAsset } from '../lib/context'
import { both, t } from '../lib/l10n'
import { md } from '../lib/mdx'
import type { EntrySeed } from './types'

export function editionEntries(ctx: SeedContext): EntrySeed[] {
  const regulationsPdf = optionalAsset(ctx, 'iroai-regulations-sample.pdf')

  return [
    {
      catalog: 'editions',
      slug: t('doreh-3-1405', 'edition-3-2026'),
      title: t('دورهٔ سوم المپیاد ملی هوش مصنوعی (۱۴۰۵–۱۴۰۶)', '3rd IrOAI (1405–1406 / 2026–2027)'),
      excerpt: t(
        'دورهٔ جاری المپیاد ملی هوش مصنوعی؛ ثبت‌نام مرحلهٔ اول و آماده‌سازی تیم اعزامی به IOAI 2027.',
        'Current national cycle: Stage 1 registration, nationwide selection stages, and preparation for IOAI 2027.',
      ),
      bodyMdx: t(
        md`<Callout type="official" title="وضعیت دورهٔ سوم">
ثبت‌نام مرحلهٔ اول دورهٔ سوم از ۱۵ مهر ۱۴۰۵ آغاز می‌شود. تمامی تاریخ‌های قطعی آزمون‌ها و آیین‌نامهٔ به‌روز در این صفحه منتشر خواهد شد.
</Callout>

## گاه‌شمار دورهٔ سوم

| مرحله | بازهٔ زمانی پیش‌بینی‌شده | قالب آزمون |
| --- | --- | --- |
| ثبت‌نام سراسری | مهر تا آبان ۱۴۰۵ | سامانهٔ رسمی باشگاه دانش‌پژوهان جوان |
| آزمون مرحلهٔ اول | بهمن ۱۴۰۵ | چندگزینه‌ای و تحلیل ریاضی |
| آزمون مرحلهٔ دوم | اردیبهشت ۱۴۰۶ | تشریحی و دفترچهٔ کد |
| دورهٔ تابستان و مرحلهٔ سوم | تابستان ۱۴۰۶ | دورهٔ آموزشی حضوری و آزمون‌های عملی/نظری |

${regulationsPdf ? `<DownloadBox title="پیش‌نویس آیین‌نامهٔ اجرایی دوره" url="${regulationsPdf.url}" format="PDF" />` : ''}`,
        md`<Callout type="official" title="Current cycle status">
Registration for Stage 1 of the 3rd National Olympiad opens on October 7, 2026. All finalized exam dates and updated regulations will be published on this page.
</Callout>

## Schedule of the 3rd Edition

| Stage | Target Window | Exam Format |
| --- | --- | --- |
| Nationwide registration | Oct – Nov 2026 | Official YSC registration portal |
| Stage 1 exam | Feb 2027 | Written multiple-choice & analytical reasoning |
| Stage 2 exam | May 2027 | Written open-ended & coding notebooks |
| Stage 3 / Summer Camp | Summer 2027 | Residential lectures, labs & final selection exams |

${regulationsPdf ? `<DownloadBox title="Draft Executive Regulations" url="${regulationsPdf.url}" format="PDF" />` : ''}`,
      ),
      metadata: {
        editionNumber: 3,
        shamsiYear: '۱۴۰۵–۱۴۰۶',
        gregorianYear: '2026–2027',
        hostCity: both('تهران — باشگاه دانش‌پژوهان جوان', 'Tehran — Young Scholars Club'),
        status: 'ongoing',
        rulesPdfAsset: regulationsPdf ?? null,
        statisticsSummary: both('ثبت‌نام در جریان (چهار مرحلهٔ کشوری)', 'Registration open (4 national stages)'),
      },
      sortOrder: 1,
      featured: true,
      publishedAt: '2026-09-23T08:00:00.000Z',
    },
    {
      catalog: 'editions',
      slug: t('doreh-2-1404', 'edition-2-2025'),
      title: t('دورهٔ دوم المپیاد ملی هوش مصنوعی (۱۴۰۴–۱۴۰۵)', '2nd IrOAI (1404–1405 / 2025–2026)'),
      excerpt: t(
        'دومین دورهٔ سراسری با برگزاری چهار مرحله، دورهٔ تابستان در تهران و اعزام تیم به IOAI 2026.',
        'Second nationwide cycle spanning four selection stages, Summer Camp in Tehran, and team selection for IOAI 2026.',
      ),
      bodyMdx: t(
        md`دورهٔ دوم المپیاد ملی هوش مصنوعی با مشارکت دانش‌آموزان سراسر کشور در سه مرحلهٔ مقدماتی، نیمه‌نهایی و دورهٔ تابستان برگزار شد و برگزیدگان مدال‌های طلا، نقره و برنز معرفی شدند.

## آمار خلاصهٔ دوره

- **شرکت‌کنندگان مرحلهٔ اول:** بیش از ۱۲٬۰۰۰ دانش‌آموز از سراسر کشور
- **راه‌یافتگان به مرحلهٔ دوم:** ۵۲۰ نفر
- **اعضای دورهٔ تابستان (مرحلهٔ سوم):** ۴۰ دانش‌آموز
- **مدال‌های دورهٔ تابستان:** ۱۲ طلا، ۱۴ نقره، ۱۴ برنز

${regulationsPdf ? `<PdfViewer url="${regulationsPdf.url}" title="آیین‌نامهٔ نمونهٔ المپیاد ملی هوش مصنوعی" height={480} />` : ''}`,
        md`The second edition of IrOAI brought together high-school students across all provinces through Stage 1, Stage 2, and the Summer Camp, culminating in the national medal awards and IOAI 2026 team selection.

## Edition Summary

- **Stage 1 participants:** Over 12,000 students nationwide
- **Stage 2 qualifiers:** 520 finalists
- **Summer Camp (Stage 3):** 40 selected students
- **Final medals awarded:** 12 Gold, 14 Silver, 14 Bronze

${regulationsPdf ? `<PdfViewer url="${regulationsPdf.url}" title="Sample Olympiad Regulations" height={480} />` : ''}`,
      ),
      metadata: {
        editionNumber: 2,
        shamsiYear: '۱۴۰۴–۱۴۰۵',
        gregorianYear: '2025–2026',
        hostCity: both('تهران', 'Tehran'),
        status: 'completed',
        rulesPdfAsset: regulationsPdf ?? null,
        statisticsSummary: both('۱۲٬۰۰۰+ شرکت‌کننده · ۴۰ نفر دورهٔ تابستان', '12,000+ entrants · 40 Summer Camp finalists'),
      },
      sortOrder: 2,
      publishedAt: '2026-08-22T08:00:00.000Z',
    },
    {
      catalog: 'editions',
      slug: t('doreh-1-1403', 'edition-1-2024'),
      title: t('نخستین دورهٔ المپیاد ملی هوش مصنوعی (۱۴۰۳–۱۴۰۴)', '1st IrOAI (1403–1404 / 2024–2025)'),
      excerpt: t(
        'نخستین دورهٔ رسمی المپیاد ملی هوش مصنوعی ایران زیر نظر باشگاه دانش‌پژوهان جوان.',
        'Inaugural official edition of IrOAI under the Young Scholars Club.',
      ),
      bodyMdx: t(
        md`نخستین دورهٔ المپیاد ملی هوش مصنوعی ایران در سال تحصیلی ۱۴۰۳–۱۴۰۴ به‌عنوان هشتمین المپیاد علمی رسمی زیر نظر باشگاه دانش‌پژوهان جوان پایه‌گذاری و برگزار شد.

## دستاوردهای دورهٔ نخست

- تدوین سرفصل دوزبانه و انتشار نخستین مجموعه جزوه‌های رایگان احتمال، جبر خطی و یادگیری ماشین.
- تشکیل نخستین تیم ملی هوش مصنوعی ایران و کسب مدال در رقابت‌های بین‌المللی IOAI 2025.`,
        md`The first edition of IrOAI took place in the 2024–2025 academic year as an official national scientific olympiad under the Young Scholars Club.

## Inaugural Highlights

- Established the bilingual national syllabus and published open lecture notes in probability, linear algebra, and machine learning.
- Formed Iran's first national IOAI delegation and earned medals at IOAI 2025.`,
      ),
      metadata: {
        editionNumber: 1,
        shamsiYear: '۱۴۰۳–۱۴۰۴',
        gregorianYear: '2024–2025',
        hostCity: both('تهران', 'Tehran'),
        status: 'completed',
        rulesPdfAsset: null,
        statisticsSummary: both('دورهٔ بنیان‌گذار · حضور موفق در IOAI 2025', 'Inaugural edition · IOAI 2025 medalists'),
      },
      sortOrder: 3,
      publishedAt: '2025-08-25T08:00:00.000Z',
    },
  ]
}
