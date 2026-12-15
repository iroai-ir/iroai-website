import { SITE_NAME } from '../identity'
import { t } from '../lib/l10n'
import type { SeedContext } from '../lib/context'
import { optionalAsset } from '../lib/context'
import type { EntrySeed } from './types'

const md = String.raw

export function newsEntries(ctx: SeedContext): EntrySeed[] {
  return [
    {
      catalog: 'news',
      slug: t('etelaieh-dorehaye-amadegi-azad', 'statement-on-independent-preparation-courses'),
      title: t(
        'اطلاعیهٔ رسمی دربارهٔ کلاس‌ها و دوره‌های آزاد آمادگی المپیاد',
        'Official Statement on Independent Olympiad Preparation Courses',
      ),
      excerpt: t(
        'کمیتهٔ ملی المپیاد هوش مصنوعی هیچ کلاس، اردو یا دورهٔ آمادگی پولی را برگزار، تأیید یا معرفی نمی‌کند.',
        'The IrOAI National Committee does not organise, endorse or recommend any paid classes, camps or preparation courses.',
      ),
      bodyMdx: t(
        md`کمیتهٔ ملی المپیاد هوش مصنوعی ایران، زیر نظر باشگاه دانش‌پژوهان جوان، به آگاهی دانش‌آموزان، خانواده‌ها و مدارس سراسر کشور می‌رساند:

1. این کمیته هیچ کلاس، اردو یا دورهٔ آمادگی پولی را برگزار، تأیید یا معرفی نمی‌کند و هیچ مؤسسهٔ آموزشی نمایندهٔ رسمی کمیته نیست.
2. استفاده از نام، نشان یا عنوان کمیته و اعضای آن در تبلیغات مؤسسات آموزشی، بدون مجوز کتبی، مجاز نیست و پیگرد اداری دارد.
3. تنها مرجع رسمی اطلاع‌رسانی دربارهٔ ثبت‌نام، زمان آزمون‌ها و نتایج، همین درگاه و درگاه باشگاه دانش‌پژوهان جوان است.
4. جزوه‌های آموزشی کمیته به‌صورت رایگان در بخش «منابع آموزشی» در دسترس همگان قرار دارد.

<Callout type="official" title="یادآوری">
شرکت در هیچ دورهٔ آموزشی شرط ثبت‌نام یا موفقیت در مراحل المپیاد نیست. همهٔ داوطلبان در شرایط یکسان در آزمون‌ها شرکت می‌کنند.
</Callout>

در صورت مشاهدهٔ تبلیغات گمراه‌کننده، موضوع را از راه صفحهٔ «تماس با دبیرخانه» گزارش کنید.`,
        md`The IrOAI National Committee, operating under the Young Scholars Club, informs students, families and schools nationwide that:

1. The Committee does not organise, endorse or recommend any paid classes, camps or preparation courses, and no training institute is an official representative of the Committee.
2. Using the name, emblem or titles of the Committee or its members in the advertising of training institutes without written permission is not permitted and is subject to administrative action.
3. The only official sources for registration, exam schedules and results are this portal and the portal of the Young Scholars Club.
4. The Committee's lecture notes are freely available to everyone in the "Learning Resources" section.

<Callout type="official" title="Reminder">
Attending any course is not a prerequisite for registration or success in any stage of the Olympiad. All candidates sit the exams under identical conditions.
</Callout>

Please report misleading advertising through the "Contact the Secretariat" page.`,
      ),
      metadata: { noticeNumber: '1405/001', editionNumber: 3, deadline: null },
      taxonomyTerms: ['official_notice'],
      featured: true,
      publishedAt: '2026-09-27T08:00:00.000Z',
    },
    {
      catalog: 'news',
      slug: t('aghaz-sabtenam-doreh-sevom', 'registration-opens-third-edition'),
      title: t(
        'آغاز ثبت‌نام دورهٔ سوم المپیاد ملی هوش مصنوعی',
        'Registration Opens for the 3rd IrOAI',
      ),
      excerpt: t(
        'ثبت‌نام دانش‌آموزان پایه‌های دهم و یازدهم برای مرحلهٔ اول دورهٔ سوم از ۱۵ مهر ۱۴۰۵ آغاز می‌شود.',
        'Registration of grade 10 and 11 students for Stage 1 of the 3rd edition opens on 7 October 2026.',
      ),
      bodyMdx: t(
        md`ثبت‌نام مرحلهٔ اول **دورهٔ سوم المپیاد ملی هوش مصنوعی ایران** از ۱۵ مهر تا ۱۵ آبان ۱۴۰۵ از راه درگاه باشگاه دانش‌پژوهان جوان انجام می‌شود.

## شرایط شرکت

- دانش‌آموزان پایه‌های دهم و یازدهم همهٔ رشته‌ها می‌توانند ثبت‌نام کنند.
- ثبت‌نام رایگان است و به معرفی‌نامه از مدرسه نیاز ندارد.
- هر داوطلب تنها یک بار ثبت‌نام می‌کند؛ اطلاعات هویتی باید با سامانهٔ دانش‌آموزی مطابقت داشته باشد.

## مدارک لازم

| مدرک | توضیح |
| --- | --- |
| کد ملی | مطابق سامانهٔ دانش‌آموزی |
| تصویر چهره | پس‌زمینهٔ روشن، حداکثر ۳۰۰ کیلوبایت |
| شمارهٔ تماس ولی | برای اطلاع‌رسانی‌های رسمی |

<Callout type="notice" title="مهلت ثبت‌نام">
مهلت ثبت‌نام تمدید نخواهد شد. پیشنهاد می‌شود ثبت‌نام را به روزهای پایانی موکول نکنید.
</Callout>`,
        md`Registration for Stage 1 of the **3rd ${SITE_NAME.en}** runs from 7 October to 6 November 2026 through the Young Scholars Club portal.

## Eligibility

- Students in grades 10 and 11 of all streams may register.
- Registration is free of charge and does not require a school referral.
- Each candidate registers only once; identity details must match the national student information system.

## Required documents

| Document | Notes |
| --- | --- |
| National ID number | As recorded in the student information system |
| Portrait photo | Light background, at most 300 KB |
| Guardian's phone number | For official notifications |

<Callout type="notice" title="Registration deadline">
The deadline will not be extended. Please do not leave registration to the last days.
</Callout>`,
      ),
      metadata: {
        noticeNumber: '1405/004',
        editionNumber: 3,
        deadline: '2026-11-06',
        attachment: optionalAsset(ctx, 'iroai-regulations-sample.pdf') ?? null,
      },
      taxonomyTerms: ['official_notice'],
      featured: true,
      publishedAt: '2026-10-05T07:30:00.000Z',
    },
    {
      catalog: 'news',
      slug: t('zamanbandi-azmoon-marhale-aval-doreh-sevom', 'stage-1-exam-schedule-third-edition'),
      title: t(
        'زمان‌بندی و ضوابط برگزاری آزمون مرحلهٔ اول دورهٔ سوم',
        'Stage 1 Exam Schedule and Rules — 3rd Edition',
      ),
      excerpt: t(
        'آزمون مرحلهٔ اول روز جمعه ۶ آذر ۱۴۰۵ ساعت ۹ صبح در حوزه‌های استانی برگزار می‌شود.',
        'The Stage 1 exam will be held on Friday 27 November 2026 at 09:00 in provincial exam centres.',
      ),
      bodyMdx: t(
        md`آزمون مرحلهٔ اول دورهٔ سوم روز **جمعه ۶ آذر ۱۴۰۵** به‌صورت حضوری و هم‌زمان در حوزه‌های استانی برگزار می‌شود.

| بخش | زمان | مدت |
| --- | --- | --- |
| حضور در حوزه | ۸:۰۰ | — |
| آزمون کتبی (چهارگزینه‌ای و کوتاه‌پاسخ) | ۹:۰۰ | ۱۵۰ دقیقه |

## ضوابط جلسهٔ آزمون

- همراه داشتن کارت ورود به جلسه و کارت شناسایی عکس‌دار الزامی است.
- استفاده از ماشین‌حساب، تلفن همراه و هر وسیلهٔ الکترونیکی ممنوع است.
- مباحث آزمون مطابق «سرفصل رسمی» بخش نظری است؛ برنامه‌نویسی در این مرحله به‌صورت خواندن و تحلیل قطعه‌کد سنجیده می‌شود.

<Callout type="warning" title="تأخیر">
ورود داوطلبان پس از آغاز آزمون امکان‌پذیر نیست.
</Callout>`,
        md`The Stage 1 exam of the 3rd edition will be held in person on **Friday 27 November 2026**, simultaneously in all provincial exam centres.

| Part | Time | Duration |
| --- | --- | --- |
| Arrival at the centre | 08:00 | — |
| Written exam (multiple choice and short answer) | 09:00 | 150 minutes |

## Exam rules

- Candidates must bring their admission card and a photo ID.
- Calculators, mobile phones and all electronic devices are prohibited.
- The exam covers the Theory part of the official syllabus; at this stage programming is assessed by reading and analysing code snippets.

<Callout type="warning" title="Late arrival">
Candidates cannot enter the exam hall after the exam has started.
</Callout>`,
      ),
      metadata: { noticeNumber: '1405/009', editionNumber: 3, deadline: '2026-11-27' },
      taxonomyTerms: ['exam_schedule'],
      publishedAt: '2026-11-10T07:00:00.000Z',
    },
    {
      catalog: 'news',
      slug: t('farakhan-tarh-soal-doreh-sevom', 'call-for-tasks-third-edition'),
      title: t(
        'فراخوان طراحی سؤال برای مراحل دوم و سوم دورهٔ سوم',
        'Call for Tasks: Stages 2 and 3 of the 3rd Edition',
      ),
      excerpt: t(
        'کمیتهٔ علمی از پژوهشگران و دانشجویان تحصیلات تکمیلی برای پیشنهاد سؤال دعوت می‌کند؛ مهلت ارسال ۳۰ دی ۱۴۰۵.',
        'The Scientific Committee invites researchers and graduate students to propose tasks; submission deadline 20 January 2027.',
      ),
      bodyMdx: t(
        md`کمیتهٔ علمی المپیاد ملی هوش مصنوعی از استادان، پژوهشگران و دانشجویان تحصیلات تکمیلی دعوت می‌کند پیشنهادهای خود را برای سؤال‌های **مرحلهٔ دوم** و **مرحلهٔ سوم** ارسال کنند.

## ویژگی‌های سؤال مطلوب

- سنجش درک مفهومی، نه حفظ فرمول؛ قابل حل با دانش سرفصل رسمی.
- برای سؤال‌های عملی: دادگان آزاد با مجوز روشن، معیار ارزیابی خودکار و حجم محاسبات متناسب با سخت‌افزار معمولی.
- اصیل بودن: سؤال نباید پیش‌تر در مسابقه یا منبع عمومی منتشر شده باشد.

## نحوهٔ ارسال

قالب پیشنهاد و جزئیات محرمانگی در صفحهٔ «فراخوان طراحی سؤال» آمده است. مهلت ارسال **۳۰ دی ۱۴۰۵** است.

<Callout type="info" title="محرمانگی">
همهٔ پیشنهادها تا پایان آزمون محرمانه می‌ماند و نام طراحان سؤال‌های پذیرفته‌شده، با رضایت ایشان، پس از آزمون اعلام می‌شود.
</Callout>`,
        md`The Scientific Committee of IrOAI invites faculty, researchers and graduate students to submit task proposals for **Stage 2** and **Stage 3**.

## What makes a good task

- It assesses conceptual understanding rather than memorised formulas and is solvable within the official syllabus.
- For practical tasks: an openly licensed dataset, an automatic evaluation metric and a compute budget suited to ordinary hardware.
- Originality: the task must not have appeared in a previous competition or public source.

## How to submit

The proposal template and confidentiality terms are on the "Call for Tasks" page. The deadline is **20 January 2027**.

<Callout type="info" title="Confidentiality">
All proposals remain confidential until the exam is over. With their consent, authors of accepted tasks are acknowledged after the exam.
</Callout>`,
      ),
      metadata: { noticeNumber: '1405/011', editionNumber: 3, deadline: '2027-01-20' },
      taxonomyTerms: ['call_for_tasks'],
      featured: true,
      publishedAt: '2026-11-20T08:00:00.000Z',
    },
    {
      catalog: 'news',
      slug: t('natayej-marhale-aval-doreh-sevom', 'stage-1-results-third-edition'),
      title: t(
        'اعلام نتایج آزمون مرحلهٔ اول دورهٔ سوم',
        'Stage 1 Results Announced — 3rd Edition',
      ),
      excerpt: t(
        'کارنامهٔ داوطلبان و فهرست پذیرفته‌شدگان مرحلهٔ دوم در درگاه باشگاه دانش‌پژوهان جوان در دسترس است.',
        'Score reports and the list of candidates qualified for Stage 2 are available on the Young Scholars Club portal.',
      ),
      bodyMdx: t(
        md`نتایج آزمون مرحلهٔ اول دورهٔ سوم اعلام شد. داوطلبان می‌توانند با کد ملی و شمارهٔ داوطلبی، کارنامهٔ خود را در درگاه باشگاه دانش‌پژوهان جوان مشاهده کنند.

- پذیرفته‌شدگان مرحلهٔ دوم بر اساس نمرهٔ کل و سهمیهٔ استانی مصوب کمیته انتخاب شده‌اند.
- پاسخ‌نامهٔ کلیدی و پاسخ تشریحی سؤال‌ها در «بایگانی سؤال‌ها» منتشر شده است.
- مهلت ثبت اعتراض به کلید، یک هفته پس از انتشار این اطلاعیه است.

<Callout type="official" title="رسیدگی به اعتراض‌ها">
اعتراض‌ها تنها از راه سامانهٔ رسمی پذیرفته و حداکثر ظرف ده روز کاری بررسی می‌شود.
</Callout>`,
        md`The Stage 1 results of the 3rd edition have been announced. Candidates can view their score reports on the Young Scholars Club portal using their national ID and candidate number.

- Candidates qualified for Stage 2 were selected on the basis of total score and the provincial quotas approved by the Committee.
- The answer key and worked solutions are published in the "Problem Archive".
- Objections to the answer key may be submitted within one week of this notice.

<Callout type="official" title="Objections">
Objections are accepted only through the official system and are reviewed within ten working days.
</Callout>`,
      ),
      metadata: { noticeNumber: '1405/014', editionNumber: 3, deadline: '2026-12-18' },
      taxonomyTerms: ['results'],
      publishedAt: '2026-12-11T09:00:00.000Z',
    },
    {
      catalog: 'news',
      slug: t('zamanbandi-marhale-dovom-doreh-sevom', 'stage-2-exam-schedule-third-edition'),
      title: t(
        'زمان‌بندی آزمون مرحلهٔ دوم دورهٔ سوم',
        'Stage 2 Exam Schedule — 3rd Edition',
      ),
      excerpt: t(
        'آزمون مرحلهٔ دوم در دو بخش نظری و عملی روز جمعه ۱۶ بهمن ۱۴۰۵ برگزار می‌شود.',
        'Stage 2 will be held in two parts, Theory and Practice, on Friday 5 February 2027.',
      ),
      bodyMdx: t(
        md`آزمون مرحلهٔ دوم دورهٔ سوم روز **جمعه ۱۶ بهمن ۱۴۰۵** در مراکز منتخب استانی برگزار می‌شود و دو بخش دارد:

| بخش | قالب | مدت |
| --- | --- | --- |
| نظری | تشریحی | ۱۸۰ دقیقه |
| عملی | دفترچهٔ کد پایتون، بدون اینترنت | ۱۸۰ دقیقه |

در بخش عملی، رایانه با محیط Jupyter و کتابخانه‌های NumPy، pandas، scikit-learn و PyTorch در اختیار داوطلبان قرار می‌گیرد. مستندات رسمی این کتابخانه‌ها به‌صورت آفلاین در دسترس است.

<Callout type="notice" title="آزمون آزمایشی">
یک هفته پیش از آزمون، محیط آزمون عملی برای آشنایی داوطلبان به‌صورت برخط باز خواهد بود.
</Callout>`,
        md`Stage 2 of the 3rd edition will be held on **Friday 5 February 2027** in selected provincial centres and has two parts:

| Part | Format | Duration |
| --- | --- | --- |
| Theory | Written, long answer | 180 minutes |
| Practice | Python notebook, offline | 180 minutes |

For the practical part, candidates receive a computer with Jupyter and the NumPy, pandas, scikit-learn and PyTorch libraries. Offline copies of the official documentation of these libraries are available.

<Callout type="notice" title="Mock exam">
One week before the exam, the practical exam environment will be open online so that candidates can familiarise themselves with it.
</Callout>`,
      ),
      metadata: { noticeNumber: '1405/015', editionNumber: 3, deadline: '2027-02-05' },
      taxonomyTerms: ['exam_schedule'],
      publishedAt: '2026-12-13T08:00:00.000Z',
    },
    {
      catalog: 'news',
      slug: t('natayej-doreh-dovom', 'second-edition-final-results'),
      title: t(
        'اعلام برگزیدگان دورهٔ دوم المپیاد ملی هوش مصنوعی',
        'Medalists of the 2nd IrOAI Announced',
      ),
      excerpt: t(
        'فهرست برگزیدگان مدال‌های طلا، نقره و برنز دورهٔ دوم در بخش «افتخارات» منتشر شد.',
        'The list of gold, silver and bronze medalists of the 2nd edition is published in the "Honors" section.',
      ),
      bodyMdx: t(
        md`با پایان دورهٔ تابستان و آزمون‌های نهایی، برگزیدگان دورهٔ دوم المپیاد ملی هوش مصنوعی معرفی شدند. فهرست کامل در بخش «افتخارات و برگزیدگان» در دسترس است.

<Callout type="info" title="اردوی انتخاب تیم">
دارندگان مدال طلا به اردوی انتخاب تیم اعزامی به المپیاد بین‌المللی هوش مصنوعی (IOAI) دعوت می‌شوند.
</Callout>`,
        md`Following the summer camp and the final exams, the medalists of the 2nd IrOAI have been announced. The full list is available in the "Honors & Medalists" section.

<Callout type="info" title="Team selection camp">
Gold medalists are invited to the selection camp for the team representing Iran at the International Olympiad in Artificial Intelligence (IOAI).
</Callout>`,
      ),
      metadata: { noticeNumber: '1405/003', editionNumber: 2, deadline: null },
      taxonomyTerms: ['results'],
      publishedAt: '2026-08-20T08:00:00.000Z',
    },
  ]
}
