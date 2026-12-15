import { t } from '../lib/l10n'
import { md } from '../lib/mdx'

export function buildContactPage() {
  return {
    title: t('تماس با دبیرخانه و گزارش تخلفات', 'Contact Secretariat'),
    slug: t('tamas', 'contact'),
    isHome: false,
    blocks: [
      {
        blockType: 'mdxSection',
        eyebrow: t('دبیرخانهٔ کمیتهٔ ملی المپیاد هوش مصنوعی', 'IrOAI Secretariat'),
        heading: t('راه‌های ارتباط رسمی با دبیرخانه', 'Official Communication Channels'),
        width: 'prose',
        showToc: false,
        body: t(
          md`## اطلاعات تماس دبیرخانه

- **نهاد متولی:** باشگاه دانش‌پژوهان جوان — وزارت آموزش و پرورش
- **رایانامهٔ دبیرخانه:** \`info@iroai.ir\`
- **رایانامهٔ طرح سؤال و همکاری علمی:** \`tasks@iroai.ir\`
- **نشانی پستی:** تهران، خیابان حافظ، بالاتر از خیابان طالقانی، ساختمان باشگاه دانش‌پژوهان جوان
- **ساعات پاسخگویی:** شنبه تا چهارشنبه، ساعت ۸:۳۰ تا ۱۵:۳۰

<Callout type="warning" title="هشدار دربارهٔ اطلاعیه‌های جعلی و دوره‌های پولی">
کمیتهٔ ملی المپیاد هوش مصنوعی هیچ‌گونه نمایندگی آموزشی در مؤسسات خصوصی ندارد. در صورت مشاهدهٔ سوءاستفاده از نام یا نشان المپیاد ملی هوش مصنوعی یا باشگاه دانش‌پژوهان جوان، موضوع را با پیوست مستندات به رایانامهٔ دبیرخانه گزارش کنید.
</Callout>`,
          md`## Secretariat Contact Details

- **Governing Institution:** Young Scholars Club — Ministry of Education
- **General Inquiries:** \`info@iroai.ir\`
- **Scientific Proposals (Call for Tasks):** \`tasks@iroai.ir\`
- **Address:** Young Scholars Club Building, Hafez St., Tehran, Iran
- **Office Hours:** Saturday – Wednesday, 08:30 – 15:30 IRST

<Callout type="warning" title="Reporting Misleading Claims & Unauthorized Courses">
The IrOAI National Committee has no commercial representatives or endorsed prep centers. Please report any unauthorized use of the IrOAI or Young Scholars Club name or emblem with supporting evidence to the Secretariat email above.
</Callout>`,
        ),
      },
    ],
    seo: {
      title: t('تماس با دبیرخانه', 'Contact Secretariat'),
      description: t(
        'نشانی، رایانامه و ساعات پاسخگویی دبیرخانهٔ کمیتهٔ ملی المپیاد هوش مصنوعی ایران.',
        'Contact information and official channels of the IrOAI Secretariat.',
      ),
    },
  }
}
