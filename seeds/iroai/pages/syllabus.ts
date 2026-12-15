import { catalogId, type SeedContext } from '../lib/context'
import { t } from '../lib/l10n'
import { md } from '../lib/mdx'

export function buildSyllabusPage(ctx: SeedContext) {
  return {
    title: t('سرفصل رسمی و راهنمای آمادگی', 'Official Syllabus & Preparation Guide'),
    slug: t('sarfasl', 'syllabus'),
    isHome: false,
    blocks: [
      {
        blockType: 'mdxSection',
        eyebrow: t('چارچوب آموزشی هم‌تراز با IOAI', 'Education Hub — Aligned with IOAI'),
        heading: t('ماتریس سرفصل المپیاد ملی هوش مصنوعی', 'Official Syllabus Matrix (Theory / Practice / Both)'),
        width: 'wide',
        showToc: true,
        body: t(
          md`سرفصل رسمی المپیاد ملی هوش مصنوعی ایران بر اساس الگوی **نظری (Theory)**، **عملی (Practice)** و **نظری و عملی (Both)** تنظیم شده است تا داوطلبان به‌روشنی بدانند در هر مبحث چه سطحی از درک ریاضی و پیاده‌سازی کد انتظار می‌رود.

<Callout type="info" title="تفسیر برچسب‌های سرفصل">
- <Badge tone="theory" /> **نظری:** تمرکز بر درک اصول ریاضی، برهان و تحلیل رفتار الگوریتم.
- <Badge tone="practice" /> **عملی:** تمرکز بر کاربرد کتابخانه‌ها، پیاده‌سازی در پایتون، ارزیابی تجربی و تنظیم ابرپارامترها.
- <Badge tone="both" /> **هر دو:** تسلط هم‌زمان بر استخراج ریاضی و پیاده‌سازی عملی ضروری است.
</Callout>

## ۱. مبانی ریاضی و آمار

<SyllabusMatrix title="ماتریس مبانی ریاضی و برنامه‌نویسی">

| حوزه | موضوعات کلیدی | بخش | مرحلهٔ آغاز |
| --- | --- | --- | --- |
| احتمال و آمار | فضای نمونه، قضیهٔ بیز، متغیرهای تصادفی گسسته و پیوسته، MLE | <Badge tone="theory" /> | مرحلهٔ اول |
| جبر خطی | فضاهای برداری، ضرب داخلی، مقادیر ویژه، تجزیهٔ SVD و PCA | <Badge tone="both" /> | مرحلهٔ اول |
| حسابان و بهینه‌سازی | گرادیان، ماتریس ژاکوبین، قاعدهٔ زنجیره‌ای، گرادیان کاهشی | <Badge tone="both" /> | مرحلهٔ اول |
| برنامه‌نویسی علمی | Python، NumPy، pandas، مصورسازی داده و تحلیل پیچیدگی | <Badge tone="practice" /> | مرحلهٔ دوم |

</SyllabusMatrix>

## ۲. یادگیری ماشین و یادگیری عمیق

<SyllabusMatrix title="ماتریس یادگیری ماشین، یادگیری عمیق و حوزه‌های تخصصی">

| حوزه | موضوعات کلیدی | بخش | مرحلهٔ آغاز |
| --- | --- | --- | --- |
| یادگیری با نظارت | رگرسیون خطی و لجستیک، منظم‌سازی $L_1/L_2$، درخت تصمیم، SVM | <Badge tone="both" /> | مرحلهٔ اول |
| یادگیری جمعی و بی‌نظارت | جنگل تصادفی، Gradient Boosting، خوشه‌بندی $k$-means، کاهش ابعاد | <Badge tone="both" /> | مرحلهٔ دوم |
| ارزیابی و خطا | اعتبارسنجی متقاطع، ROC-AUC، توازن سوگیری و واریانس | <Badge tone="both" /> | مرحلهٔ اول |
| یادگیری عمیق | پس‌انتشار خطا، MLP، بهینه‌سازهای Adam/SGD، BatchNorm و Dropout | <Badge tone="both" /> | مرحلهٔ سوم |
| بینایی ماشین | شبکه‌های کانولوشنی (CNN)، انتقال یادگیری، بخش‌بندی و تشخیص اشیا | <Badge tone="practice" /> | مرحلهٔ سوم |
| پردازش زبان طبیعی | توکن‌سازی، بردارهای کلمه، سازوکار توجه $QK^T/\sqrt{d_k}$ و ترنسفورمرها | <Badge tone="both" /> | مرحلهٔ سوم |

</SyllabusMatrix>

## مسیر گام‌به‌گام آمادگی

<Tabs>
<Tab label="مرحلهٔ اول (مبانی و نظریه)">

۱. جزوه‌های **احتمال و آمار** و **جبر خطی** کمیته را به‌صورت کامل مطالعه و تمرین‌های پایانی آن‌ها را حل کنید.
۲. در بهینه‌سازی، رابطهٔ پایهٔ گرادیان کاهشی $\theta_{t+1} = \theta_t - \eta \nabla_\theta \mathcal{L}(\theta_t)$ و نقش نرخ یادگیری و منظم‌سازی را با مثال‌های عددی بررسی کنید.
۳. نمونه سؤال‌های مرحلهٔ اول در بخش «بایگانی سؤال‌ها» را زمان‌دار حل کنید.

</Tab>
<Tab label="مرحلهٔ دوم و سوم (کدنویسی و عمیق)">

۱. پیاده‌سازی برداری در NumPy و ارزیابی مدل‌های کلاسیک در scikit-learn را تمرین کنید.
۲. در یادگیری عمیق، نوشتن حلقهٔ آموزش در PyTorch، بررسی شیب منحنی خطا و جلوگیری از نشت داده (Data Leakage) را تمرین نمایید.

</Tab>
</Tabs>`,
          md`The official IrOAI syllabus classifies every topic into **Theory**, **Practice**, or **Both**, clarifying whether emphasis is placed on analytical derivations, hands-on implementation, or a synthesis of both.

<Callout type="info" title="How to read the track tags">
- <Badge tone="theory" /> **Theory:** Focuses on mathematical derivations, proofs, and analytical properties.
- <Badge tone="practice" /> **Practice:** Focuses on Python implementation, experimental evaluation, and hyperparameter tuning.
- <Badge tone="both" /> **Both:** Requires both theoretical formulation and practical implementation skills.
</Callout>

## 1. Mathematical Foundations & Scientific Computing

<SyllabusMatrix title="Foundations & Programming Matrix">

| Area | Key Topics | Track | Entry Stage |
| --- | --- | --- | --- |
| Probability & Statistics | Sample spaces, Bayes theorem, discrete & continuous RVs, MLE | <Badge tone="theory" /> | Stage 1 |
| Linear Algebra | Vector spaces, inner products, eigenvalues, SVD, and PCA | <Badge tone="both" /> | Stage 1 |
| Calculus & Optimization | Gradients, Jacobians, chain rule, gradient descent | <Badge tone="both" /> | Stage 1 |
| Scientific Python | Python, NumPy, pandas, exploratory plots, vectorization | <Badge tone="practice" /> | Stage 2 |

</SyllabusMatrix>

## 2. Machine Learning, Deep Learning & Applied Domains

<SyllabusMatrix title="Core AI & Specialized Domains Matrix">

| Area | Key Topics | Track | Entry Stage |
| --- | --- | --- | --- |
| Supervised Learning | Linear & logistic regression, $L_1/L_2$ regularization, trees, SVM | <Badge tone="both" /> | Stage 1 |
| Ensembles & Unsupervised | Random Forests, gradient boosting, $k$-means clustering, PCA | <Badge tone="both" /> | Stage 2 |
| Model Evaluation | Cross-validation, ROC-AUC, precision-recall, bias-variance | <Badge tone="both" /> | Stage 1 |
| Deep Learning | Backpropagation, MLPs, Adam/SGD, BatchNorm, Dropout | <Badge tone="both" /> | Stage 3 |
| Computer Vision | CNNs, data augmentation, transfer learning, detection & segmentation | <Badge tone="practice" /> | Stage 3 |
| Natural Language Processing | Tokenization, embeddings, scaled dot-product attention $QK^T/\sqrt{d_k}$, Transformers | <Badge tone="both" /> | Stage 3 |

</SyllabusMatrix>

## Step-by-Step Study Plan

<Tabs>
<Tab label="Stage 1 (Foundations & Theory)">

1. Work systematically through the Committee's **Probability & Statistics** and **Linear Algebra** lecture notes.
2. Practice deriving update steps such as $\theta_{t+1} = \theta_t - \eta \nabla_\theta \mathcal{L}(\theta_t)$ by hand and analyzing regularization behavior.
3. Solve past Stage 1 analytical problems under timed conditions.

</Tab>
<Tab label="Stages 2–3 (Practice & Deep Learning)">

1. Practice vectorized NumPy implementations and disciplined cross-validation pipelines in scikit-learn.
2. Build clean PyTorch training loops while auditing for data leakage and overfitting.

</Tab>
</Tabs>`,
        ),
      },
      {
        blockType: 'catalogFeed',
        heading: t('جزوه‌ها و منابع برگزیدهٔ کمیته', 'Selected Committee Lecture Notes & Resources'),
        intro: t(
          'فهرست کامل جزوه‌های رایگان کمیته و منابع آزاد در بخش منابع آموزشی قابل پالایش بر اساس سرفصل است.',
          'Browse the full set of migrated committee lecture notes and curated open resources filtered by syllabus area.',
        ),
        catalog: catalogId(ctx, 'resources'),
        featuredOnly: true,
        limit: 6,
        layout: 'table',
        showViewAll: true,
        viewAllLabel: t('مشاهدهٔ همهٔ ۳۱ منبع آموزشی', 'View all 31 resources'),
      },
    ],
    seo: {
      title: t('سرفصل رسمی المپیاد هوش مصنوعی', 'Official IrOAI Syllabus Matrix'),
      description: t(
        'ماتریس سرفصل رسمی المپیاد ملی هوش مصنوعی ایران به تفکیک بخش نظری و عملی.',
        'Official IrOAI syllabus matrix detailing Theory, Practice, and Both tracks across all exam stages.',
      ),
    },
  }
}
