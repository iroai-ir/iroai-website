import { catalogId, type SeedContext } from '../lib/context'
import { t } from '../lib/l10n'
import { md } from '../lib/mdx'

export function buildStagesPage(ctx: SeedContext) {
  return {
    title: t('مراحل المپیاد و نقشهٔ راه', 'Olympiad Stages & Roadmap'),
    slug: t('marahel', 'stages'),
    isHome: false,
    blocks: [
      {
        blockType: 'timeline',
        heading: t('ساختار چهارمرحله‌ای المپیاد ملی هوش مصنوعی', 'Four-Stage National Selection Structure'),
        intro: t(
          'روند گزینش داوطلبان از ثبت‌نام کشوری تا دورهٔ تابستان و تشکیل تیم ملی اعزامی به IOAI.',
          'The progression from nationwide registration through theoretical/practical exams and Summer Camp to Team Iran selection.',
        ),
        orientation: 'vertical',
        items: [
          {
            dateLabel: t('مرحلهٔ اول — بهمن‌ماه', 'Stage 1 — February'),
            title: t('آزمون سراسری مقدماتی', 'Nationwide Preliminary Exam'),
            description: t(
              'آزمون کتبی چندگزینه‌ای شامل مبانی احتمال، آمار، جبر خطی، الگوریتم و مفاهیم پایهٔ یادگیری ماشین.',
              'Written multiple-choice exam testing probability, statistics, linear algebra, algorithmic thinking, and core ML concepts.',
            ),
            status: 'upcoming',
            link: {
              type: 'catalog',
              label: t('سؤال‌های مرحلهٔ اول', 'Stage 1 Problems'),
              catalog: catalogId(ctx, 'problems'),
              query: 'stage=stage_1',
            },
          },
          {
            dateLabel: t('مرحلهٔ دوم — اردیبهشت‌ماه', 'Stage 2 — May'),
            title: t('آزمون نیمه‌نهایی (نظری و کدنویسی)', 'Semi-Final Exam (Theory & Coding)'),
            description: t(
              'ترکیبی از مسائل تشریحی ریاضی/یادگیری ماشین و دفترچه‌های کدنویسی پایتون بر روی دادگان واقعی.',
              'Combination of open-ended theoretical derivations and Python coding notebook tasks on benchmark datasets.',
            ),
            status: 'upcoming',
            link: {
              type: 'catalog',
              label: t('سؤال‌های مرحلهٔ دوم', 'Stage 2 Problems'),
              catalog: catalogId(ctx, 'problems'),
              query: 'stage=stage_2',
            },
          },
          {
            dateLabel: t('مرحلهٔ سوم — تابستان', 'Stage 3 — Summer'),
            title: t('دورهٔ تابستان و آزمون‌های مدال', 'Summer Camp & National Medal Exams'),
            description: t(
              'برگزاری کلاس‌های فشرده، آزمایشگاه‌های یادگیری عمیق، بینایی ماشین و پردازش زبان و اعطای مدال‌های طلا، نقره و برنز.',
              'Intensive university-level lectures and practical deep learning, CV, and NLP labs culminating in Gold, Silver, and Bronze medals.',
            ),
            status: 'upcoming',
            link: {
              type: 'catalog',
              label: t('سؤال‌های دورهٔ تابستان', 'Stage 3 Problems'),
              catalog: catalogId(ctx, 'problems'),
              query: 'stage=stage_3',
            },
          },
          {
            dateLabel: t('انتخاب تیم — پاییز و زمستان', 'Team Selection — Autumn / Winter'),
            title: t('اردوی انتخاب و آماده‌سازی تیم ملی (IOAI)', 'National Team Selection & IOAI Preparation'),
            description: t(
              'گزینش و آماده‌سازی اعضای تیم ملی ایران از میان دارندگان مدال طلا برای حضور در المپیاد بین‌المللی هوش مصنوعی.',
              'Selection and specialized training of Team Iran from national Gold medalists for the International Olympiad in AI.',
            ),
            status: 'upcoming',
            link: {
              type: 'catalog',
              label: t('نتایج بین‌المللی', 'IOAI Honors'),
              catalog: catalogId(ctx, 'honors'),
              query: 'scope=ioai',
            },
          },
        ],
      },
      {
        blockType: 'mdxSection',
        eyebrow: t('راهنمای جامع داوطلبان', 'Candidate Guidelines'),
        heading: t('ضوابط، قالب آزمون‌ها و رسیدگی به اعتراض‌ها', 'Eligibility, Exam Format & Appeals'),
        width: 'prose',
        showToc: true,
        body: t(
          md`## واجدین شرایط شرکت

دانش‌آموزان شاغل به تحصیل در پایه‌های **دهم و یازدهم** دورهٔ دوم متوسطه در تمامی رشته‌های تحصیلی سراسر کشور مجاز به ثبت‌نام در مرحلهٔ اول هستند. برگزیدگان دورهٔ تابستان از میان دانش‌آموزان واجد شرایط بر اساس آیین‌نامهٔ باشگاه دانش‌پژوهان جوان انتخاب می‌شوند.

## قالب آزمون‌ها در مراحل مختلف

- **مرحلهٔ اول:** آزمون کتبی هماهنگ کشوری بدون نیاز به رایانه؛ تمرکز بر استدلال احتمالاتی، جبر خطی و تحلیل مفهومی یادگیری ماشین.
- **مرحلهٔ دوم:** شامل دفترچهٔ مسائل تشریحی و بخش عملی برنامه‌نویسی با پایتون، NumPy و scikit-learn در محیط ایزوله.
- **دورهٔ تابستان:** ارزیابی مستمر آزمایشگاهی در کنار آزمون‌های نهایی جامع نظری و عملی در حوزه‌های یادگیری عمیق، بینایی ماشین و NLP.

## رسیدگی به اعتراض‌ها

<Accordion>
<AccordionItem title="شیوهٔ ثبت اعتراض به نتایج مراحل اول و دوم">
پس از انتشار کلید و کارنامهٔ اولیه، داوطلبان می‌توانند در بازهٔ اعلام‌شده (معمولاً ۴۸ تا ۷۲ ساعت) از طریق سامانهٔ باشگاه دانش‌پژوهان جوان درخواست بازبینی ثبت کنند. پاسخ کارشناسی کمیتهٔ علمی به‌صورت متمرکز بررسی می‌شود.
</AccordionItem>
<AccordionItem title="اصل برابری در ابزار و منابع جلسهٔ آزمون">
در آزمون‌های عملی، فهرست کتابخانه‌های مجاز (مانند PyTorch، scikit-learn، NumPy و pandas) و مشخصات سخت‌افزاری از پیش به همهٔ شرکت‌کنندگان اعلام می‌شود و دسترسی یکسان برقرار است.
</AccordionItem>
</Accordion>`,
          md`## Eligibility Criteria

Secondary-school students enrolled in **Grades 10 and 11** across all academic tracks nationwide are eligible to register for Stage 1. Summer Camp qualifiers and medal recipients are governed by the official Young Scholars Club regulations.

## Exam Formats Across Stages

- **Stage 1:** Nationwide paper-based analytical exam (no computer required), focusing on probability, linear algebra, and conceptual ML reasoning.
- **Stage 2:** Written derivations combined with sandboxed Python notebook tasks using NumPy and scikit-learn.
- **Summer Camp (Stage 3):** Continuous laboratory evaluations plus comprehensive theoretical and practical exams in deep learning, computer vision, and NLP.

## Appeals & Fairness Procedures

<Accordion>
<AccordionItem title="How are Stage 1 and Stage 2 score appeals submitted?">
Within the announced review window (typically 48–72 hours after preliminary score release), candidates may submit formal appeals through the Young Scholars Club portal for Scientific Committee review.
</AccordionItem>
<AccordionItem title="Standardization of coding environments">
Approved Python packages (such as NumPy, scikit-learn, pandas, and PyTorch) and hardware limits are announced prior to practical sessions so all participants compete in identical environments.
</AccordionItem>
</Accordion>`,
        ),
      },
      {
        blockType: 'faq',
        heading: t('پرسش‌های متداول مراحل', 'Stage Frequently Asked Questions'),
        emitJsonLd: true,
        items: [
          {
            question: t('آیا برای شرکت در مرحلهٔ اول دانستن برنامه‌نویسی ضروری است؟', 'Is programming required to pass Stage 1?'),
            answerMdx: t(
              'در مرحلهٔ اول کدنویسی مستقیم روی رایانه وجود ندارد، اما آشنایی با منطق الگوریتم‌ها و خواندن شبه‌کد بسیار کمک‌کننده است. کدنویسی عملی از مرحلهٔ دوم آغاز می‌شود.',
              'Stage 1 does not involve live coding on a computer, though familiarity with algorithmic reasoning and pseudocode is beneficial. Practical notebook tasks begin in Stage 2.',
            ),
          },
          {
            question: t('تفاوت سرفصل بخش نظری و عملی چیست؟', 'What is the difference between Theory and Practice tracks in the syllabus?'),
            answerMdx: t(
              'بخش نظری بر اثبات، مشتق‌گیری و تحلیل ریاضی روش‌ها تمرکز دارد، در حالی که بخش عملی بر پیاده‌سازی، ارزیابی مدل، مهندسی ویژگی و عیب‌یابی آزمایش‌ها متمرکز است.',
              'The Theory track emphasizes mathematical derivations and analytical understanding, whereas the Practice track focuses on implementation, evaluation, feature engineering, and experimental debugging.',
            ),
          },
        ],
      },
    ],
    seo: {
      title: t('مراحل المپیاد ملی هوش مصنوعی', 'Olympiad Stages & Roadmap'),
      description: t(
        'ساختار مراحل اول تا انتخاب تیم المپیاد ملی هوش مصنوعی، ضوابط شرکت و قالب آزمون‌ها.',
        'Four-stage roadmap, eligibility criteria, exam formats, and appeals for IrOAI.',
      ),
    },
  }
}
