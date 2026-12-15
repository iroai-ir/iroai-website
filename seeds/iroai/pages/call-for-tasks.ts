import { optionalAsset, type SeedContext } from '../lib/context'
import { t } from '../lib/l10n'
import { md } from '../lib/mdx'

export function buildCallForTasksPage(ctx: SeedContext) {
  const dataset = optionalAsset(ctx, 'iroai-sample-dataset.csv')
  const notebook = optionalAsset(ctx, 'iroai-starter-notebook.ipynb')
  return {
    title: t('فراخوان طراحی سؤال و مسائل علمی', 'Call for Tasks & Scientific Problems'),
    slug: t('farakhan-tarrahi-soal', 'call-for-tasks'),
    isHome: false,
    blocks: [
      {
        blockType: 'hero',
        variant: 'academic-banner',
        eyebrow: t('دعوت به همکاری علمی — دورهٔ سوم', 'Call for Contributions — 3rd Edition'),
        headline: t('فراخوان ارسال پیشنهاد سؤال برای کمیتهٔ علمی', 'Call for Olympiad Task Proposals'),
        subtitle: t(
          'از اعضای هیئت علمی، پژوهشگران و مدال‌آوران ادوار پیشین دعوت می‌شود پیشنهادهای مسئلهٔ خود را در دو بخش نظری و عملی ارسال کنند.',
          'Faculty members, AI researchers, and former Olympiad medalists are invited to submit original theoretical and practical problem proposals.',
        ),
        panel: {
          kind: 'notice',
          title: t('شاخص‌های مسئلهٔ مطلوب', 'Desired Task Qualities'),
          bodyMdx: t(
            md`مسئلهٔ استاندارد المپیادی باید **خلاقانه**، **بدون نیاز به دانش حفظی**، **دارای صورت دقیق ریاضی یا دادگان تمیز** و در بازهٔ زمان آزمون قابل حل باشد.`,
            md`An ideal Olympiad task is **original**, relies on **reasoning rather than rote memorization**, provides a **clean problem statement or dataset**, and fits the exam time budget.`,
          ),
        },
      },
      {
        blockType: 'mdxSection',
        eyebrow: t('ضوابط و قالب ارسال', 'Submission Specifications'),
        heading: t('دسته‌بندی مسائل و راهنمای بسته‌بندی پیشنهاد', 'Task Categories & Proposal Format'),
        width: 'prose',
        showToc: true,
        body: t(
          md`## محورهای مورد پذیرش

- **مسائل کوتاه و استدلالی (مرحلهٔ اول):** پرسش‌های چندگزینه‌ای یا تحلیلی در مبانی احتمال، آمار، جبر خطی و مفاهیم یادگیری ماشین.
- **مسائل تشریحی و ترکیبی (مرحلهٔ دوم):** مسائل نیازمند اثبات یا طراحی الگوریتم همراه با نمونهٔ پیاده‌سازی در پایتون.
- **مسائل آزمایشگاهی (دورهٔ تابستان و انتخاب تیم):** طراحی چالش‌های یادگیری عمیق، بینایی ماشین یا پردازش زبان با معیار ارزیابی شفاف و راه‌حل مرجع.

## نمونهٔ نمایش کارت مسئله

<ProblemCard title="نمونهٔ الگوی مسئلهٔ دسته‌بندی جدولی" difficulty="medium" domain="Tabular" year="1405" stage="مرحلهٔ دوم">
مدل‌سازی داده‌های جدولی با ویژگی‌های نامتوازن، طراحی معیار ارزیابی متناسب و تحلیل تورش نمونه‌برداری.
</ProblemCard>

## نحوهٔ ارسال پیشنهاد

<Callout type="official" title="نشانی ارسال بسته‌های پیشنهادی">
پیشنهادهای خود را در قالب فایل فشرده شامل صورت مسئله (MDX یا LaTeX)، راه‌حل کامل، دفترچهٔ آغازین (در صورت وجود) و معرفی کوتاه طراح به نشانی **tasks@iroai.ir** ارسال فرمایید.
</Callout>`,
          md`## Accepted Categories

- **Analytical & Short Reasoning Tasks (Stage 1):** Original problems in probability, statistics, linear algebra, and core machine learning concepts.
- **Hybrid Theory + Code Tasks (Stage 2):** Problems combining mathematical derivations with clean Python implementation steps.
- **Practical Lab Challenges (Stage 3 & Team Selection):** Reproducible tasks in deep learning, computer vision, or NLP with explicit evaluation metrics and baseline notebooks.

## Example Task Summary Format

<ProblemCard title="Sample Tabular Classification Task" difficulty="medium" domain="Tabular" year="2026" stage="Stage 2">
Modeling imbalanced tabular features, designing an appropriate evaluation metric, and mitigating label-shift leakage.
</ProblemCard>

## Submission Instructions

<Callout type="official" title="Where to submit proposals">
Please package your problem statement (MDX or LaTeX), complete solution, starter notebook/dataset (if applicable), and author bio, and email **tasks@iroai.ir**.
</Callout>`,
        ),
      },
      ...(dataset || notebook
        ? [
            {
              blockType: 'downloads',
              heading: t('فایل‌های نمونهٔ بسته‌بندی مسئله', 'Sample Task Package Files'),
              variant: 'list',
              items: [
                ...(dataset
                  ? [
                      {
                        title: t('نمونهٔ دادگان جدولی (CSV)', 'Sample Tabular Dataset (CSV)'),
                        description: t('الگوی استاندارد ستون‌ها و جداسازی مجموعه‌های آموزش و آزمون.', 'Reference CSV format showing clean column conventions.'),
                        asset: dataset,
                        format: 'CSV',
                      },
                    ]
                  : []),
                ...(notebook
                  ? [
                      {
                        title: t('نمونهٔ دفترچهٔ آغازین (Jupyter Notebook)', 'Sample Starter Notebook (.ipynb)'),
                        description: t('ساختار پیشنهادی سلول‌های بارگذاری داده، مدل پایه و قالب خروجی.', 'Reference notebook structure with data loader and baseline evaluation.'),
                        asset: notebook,
                        format: 'IPYNB',
                      },
                    ]
                  : []),
              ],
            },
          ]
        : []),
    ],
    seo: {
      title: t('فراخوان طراحی سؤال', 'Call for Tasks'),
      description: t(
        'فراخوان ارسال پیشنهاد سؤال‌های نظری و عملی برای کمیتهٔ علمی المپیاد ملی هوش مصنوعی ایران.',
        'Guidelines and submission instructions for proposing theoretical and coding tasks to the IrOAI Scientific Committee.',
      ),
    },
  }
}
