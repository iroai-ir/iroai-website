import { COMMITTEE_NAME, SITE_NAME } from '../identity'
import { catalogId, optionalAsset, type SeedContext } from '../lib/context'
import { t } from '../lib/l10n'
import { md } from '../lib/mdx'

export function buildAboutPage(ctx: SeedContext) {
  const regulationsPdf = optionalAsset(ctx, 'iroai-regulations-sample.pdf')
  return {
    title: t('دربارهٔ المپیاد و آیین‌نامه‌ها', 'About IrOAI & Official Regulations'),
    slug: t('darbareh', 'about'),
    isHome: false,
    blocks: [
      {
        blockType: 'hero',
        variant: 'academic-banner',
        eyebrow: t('باشگاه دانش‌پژوهان جوان — وزارت آموزش و پرورش', 'Young Scholars Club — Ministry of Education'),
        headline: COMMITTEE_NAME,
        subtitle: t(
          'معرفی مأموریت، ساختار علمی، آیین‌نامهٔ اجرایی و بیانیه‌های رسمی کمیتهٔ ملی المپیاد هوش مصنوعی.',
          'Mission, academic governance, executive regulations, and official statements of IrOAI.',
        ),
        panel: {
          kind: 'emblem',
          title: t('نشان رسمی المپیاد', 'Official Emblem'),
          image: optionalAsset(ctx, 'iroai-logo-square.png') ?? null,
        },
      },
      {
        blockType: 'mdxSection',
        eyebrow: t('مأموریت و ساختار', 'Mission & Governance'),
        heading: t('چشم‌انداز علمی و جایگاه قانونی', 'Academic Mission & Institutional Framework'),
        width: 'prose',
        showToc: true,
        body: t(
          md`## رسالت المپیاد ملی هوش مصنوعی

المپیاد ملی هوش مصنوعی ایران (IrOAI) به‌عنوان یکی از المپیادهای علمی رسمی کشور زیر نظر **باشگاه دانش‌پژوهان جوان** (وزارت آموزش و پرورش) فعالیت می‌کند. هدف اصلی این المپیاد، شناسایی استعدادهای برتر دانش‌آموزی در علوم داده، یادگیری ماشین و مبانی ریاضی هوش مصنوعی و پرورش پژوهشگران جوان بر پایهٔ اصول علمی استوار است.

## ساختار علمی و اجرایی

- **کمیتهٔ علمی:** مسئول تدوین سرفصل رسمی، طراحی و داوری علمی سؤال‌های مراحل اول تا انتخاب تیم و نظارت بر دوره‌های آموزشی تابستان.
- **کمیتهٔ فنی:** مسئول آماده‌سازی دادگان استاندارد، دفترچه‌های کد، محیط داوری خودکار و بازبینی تکرارپذیری نتایج عملی.
- **دبیرخانهٔ باشگاه دانش‌پژوهان جوان:** متولی ثبت‌نام سراسری، هماهنگی حوزه‌های امتحانی استان‌ها، رسیدگی اداری به اعتراض‌ها و اعزام تیم ملی به المپیاد بین‌المللی هوش مصنوعی (IOAI).

## بیانیهٔ رسمی دربارهٔ آموزش آزاد

<Callout type="official" title="اطلاعیهٔ شفافیت و برابری آموزشی">
کمیتهٔ ملی المپیاد هوش مصنوعی هیچ کلاس، اردو یا دورهٔ پولی را تأیید یا معرفی نمی‌کند. تمامی جزوه‌های آموزشی رسمی کمیته و بایگانی سؤال‌ها به‌صورت رایگان در این درگاه منتشر می‌شوند و شرکت در هیچ دورهٔ خصوصی شرط موفقیت در آزمون‌ها نیست.
</Callout>`,
          md`## Mission of IrOAI

The ${SITE_NAME.en} (IrOAI) operates as an official national scientific olympiad under the **Young Scholars Club** (Ministry of Education). Its mandate is to identify talented secondary-school students in machine learning, data science, and mathematical foundations of AI, and to cultivate rigorous scientific inquiry nationwide.

## Academic & Operational Governance

- **Scientific Committee:** Defines the official syllabus, authors and peer-reviews problems across all selection stages, and directs the Summer Camp curriculum.
- **Technical Committee:** Prepares benchmark datasets, starter notebooks, automated evaluation sandboxes, and reproducibility audits.
- **Young Scholars Club Secretariat:** Manages nationwide registration, provincial examination centers, formal appeals, and Iran's delegation to the International Olympiad in AI (IOAI).

## Official Statement on Independent Courses

<Callout type="official" title="Educational Equity & Transparency Statement">
The IrOAI National Committee does not organize, endorse, or affiliate with any paid commercial bootcamps or preparation courses. All official lecture notes and past exam archives are published free of charge on this portal.
</Callout>`,
        ),
      },
      {
        blockType: 'downloads',
        heading: t('آیین‌نامه‌ها و مستندات رسمی', 'Official Regulations & Documents'),
        variant: 'table',
        items: [
          {
            title: t('آیین‌نامهٔ اجرایی نمونهٔ المپیاد ملی هوش مصنوعی', 'Sample Executive Regulations of IrOAI'),
            description: t(
              'شرایط ثبت‌نام، مقررات جلسات آزمون، ضوابط اعتراض و امتیازهای مدال‌آوران.',
              'Eligibility rules, examination conduct, appeal procedures, and medalist academic privileges.',
            ),
            asset: regulationsPdf ?? null,
            format: 'PDF',
            dateLabel: t('شهریور ۱۴۰۵', 'September 2026'),
          },
        ],
      },
      {
        blockType: 'peopleGrid',
        heading: t('اعضای کمیتهٔ علمی', 'Scientific Committee'),
        intro: t(
          'اعضای هیئت علمی و پژوهشگران مسئول تدوین سرفصل و طراحی آزمون‌ها.',
          'Faculty members and researchers overseeing the syllabus and scientific integrity of the Olympiad.',
        ),
        source: 'catalog',
        catalog: catalogId(ctx, 'committee'),
        metadataField: 'group',
        metadataValue: 'scientific_committee',
        columns: '4',
      },
    ],
    seo: {
      title: t('دربارهٔ المپیاد ملی هوش مصنوعی', `About the ${SITE_NAME.en}`),
      description: t(
        'معرفی کمیتهٔ ملی المپیاد هوش مصنوعی ایران، آیین‌نامهٔ اجرایی و اعضای کمیتهٔ علمی.',
        'Overview, governance, regulations, and scientific committee of IrOAI.',
      ),
    },
  }
}
