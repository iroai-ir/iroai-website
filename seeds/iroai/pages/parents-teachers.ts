import { t } from '../lib/l10n'
import { md } from '../lib/mdx'

export function buildParentsTeachersPage() {
  return {
    title: t('راهنمای والدین، معلمان و مدارس', 'Guide for Parents, Teachers & Schools'),
    slug: t('valedein-va-moalleman', 'parents-and-teachers'),
    isHome: false,
    blocks: [
      {
        blockType: 'mdxSection',
        eyebrow: t('همراهی آگاهانه با دانش‌آموزان', 'Supporting Young Scholars'),
        heading: t('توصیه‌های علمی و تربیتی برای خانواده‌ها و دبیران', 'Guidance for Families and Educators'),
        width: 'prose',
        showToc: true,
        body: t(
          md`المپیاد هوش مصنوعی فرصتی برای پرورش تفکر تحلیل‌گر، حل مسئله و یادگیری عمیق ریاضیات و برنامه‌نویسی است. تجربهٔ المپیادهای علمی کشور نشان می‌دهد که حمایت آرام و واقع‌بینانهٔ خانواده و مدرسه مهم‌ترین پشتوانهٔ دانش‌آموز است.

## اصول کلیدی برای والدین

- **فشار نتیجه‌محور را کاهش دهید:** المپیاد مسیر یادگیری درازمدت است؛ پذیرفتن ناکامی‌های احتمالی در یک مرحله، بخشی طبیعی از رشد علمی است.
- **مقایسهٔ نادرست پرهیز شود:** هر دانش‌آموز ریتم پیشرفت ویژهٔ خود را دارد و رقابت سالم باید با پیشرفت شخصی سنجیده شود.
- **پرهیز از هزینه‌های غیرضروری:** تمامی منابع پایهٔ مورد نیاز در بخش «منابع آموزشی» رایگان است و شرکت در کلاس‌های تبلیغاتی پرهزینه تضمینی برای موفقیت ایجاد نمی‌کند.
- **تعادل میان درس مدرسه و المپیاد:** برنامه‌ریزی منظم نباید به سلامت جسمی، خواب کافی و ارتباط اجتماعی دانش‌آموز آسیب بزند.

## راهنمای دبیران و مدیران مدارس

<Callout type="notice" title="پیشنهاد به مدارس و پژوهش‌سراها">
ایجاد کارگروه‌های مطالعهٔ همتا در مدرسه (حل گروهی سؤال‌های سال‌های گذشته و بحث دربارهٔ جزوه‌های کمیته) مؤثرترین و کم‌هزینه‌ترین شیوهٔ آمادگی دانش‌آموزان در سطح استان‌هاست.
</Callout>

- اطلاع‌رسانی به‌موقع دربارهٔ بازهٔ ثبت‌نام سراسری در مهرماه برای دانش‌آموزان پایه‌های دهم و یازدهم.
- تشویق دانش‌آموزان علاقه‌مند به ریاضیات، فیزیک و علوم کامپیوتر به مطالعهٔ مبانی احتمال و جبر خطی پیش از شروع تمرین‌های کدنویسی.`,
          md`IrOAI offers high-school students an opportunity to develop rigorous analytical reasoning, mathematical fluency, and responsible engineering habits. Research and experience across Iranian scientific olympiads highlight that calm, supportive families and schools make the strongest difference.

## Key Principles for Parents

- **Reduce result-only pressure:** Olympiad preparation is an academic journey; experiencing setbacks in one stage is a normal part of deep learning.
- **Avoid unfair comparisons:** Support your student's own curiosity and progress rather than comparing scores with peers.
- **Avoid commercial hype:** Official committee lecture notes and past problems are completely free on this portal; expensive paid bootcamps are neither endorsed nor required.
- **Protect balance and well-being:** Encourage healthy sleep, school balance, and curiosity alongside olympiad study.

## Guidance for Teachers & Schools

<Callout type="notice" title="Recommendation for Schools">
Organizing peer study circles around the Committee's free lecture notes and past problem archives is the most effective and equitable way to support students nationwide.
</Callout>

- Share official registration dates early in autumn with Grades 10 and 11 students.
- Encourage students with strong interest in mathematics, physics, or informatics to solidify probability and linear algebra before diving into deep learning frameworks.`,
        ),
      },
      {
        blockType: 'faq',
        heading: t('پرسش‌های رایج خانواده‌ها و مدارس', 'Common Questions from Families & Schools'),
        emitJsonLd: true,
        items: [
          {
            question: t('آیا المپیاد هوش مصنوعی برای دانش‌آموزان رشته‌های غیراز ریاضی هم آزاد است؟', 'Can students outside the mathematics high-school track participate?'),
            answerMdx: t(
              'بله. ثبت‌نام مرحلهٔ اول برای همهٔ دانش‌آموزان واجد شرایط پایه‌های دهم و یازدهم بدون محدودیت رشتهٔ تحصیلی آزاد است.',
              'Yes. Stage 1 registration is open to all eligible Grades 10 and 11 students regardless of their high-school specialization track.',
            ),
          },
          {
            question: t('مدال‌آوران المپیاد هوش مصنوعی چه امتیازهایی دارند؟', 'What academic recognition do national medalists receive?'),
            answerMdx: t(
              'امتیازها و تسهیلات دانشجویی مدال‌آوران دورهٔ تابستان تابع آیین‌نامهٔ رسمی باشگاه دانش‌پژوهان جوان و مصوبات شورای عالی انقلاب فرهنگی است.',
              'University admissions and academic privileges for Summer Camp medalists follow official Young Scholars Club and national education regulations.',
            ),
          },
        ],
      },
    ],
    seo: {
      title: t('راهنمای والدین و معلمان', 'Parents & Teachers Guide'),
      description: t(
        'راهنمای خانواده‌ها، دبیران و مدارس برای همراهی مؤثر با داوطلبان المپیاد ملی هوش مصنوعی.',
        'Practical guidance for parents, teachers, and schools supporting IrOAI candidates.',
      ),
    },
  }
}
