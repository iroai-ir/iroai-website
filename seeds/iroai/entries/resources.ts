import { t } from '../lib/l10n'
import { md } from '../lib/mdx'
import type { EntrySeed } from './types'

const BASE = 'https://aiolympiad.github.io'

interface CommitteePdfSpec {
  slugEn: string
  titleFa: string
  titleEn: string
  area: 'probability_statistics' | 'linear_algebra' | 'machine_learning'
  track: 'theory' | 'practice' | 'both'
  level: 'intro' | 'intermediate' | 'advanced'
  path: string
  summaryFa: string
  summaryEn: string
  order: number
}

function committeePdf(spec: CommitteePdfSpec): EntrySeed {
  const url = `${BASE}${spec.path}`
  return {
    catalog: 'resources',
    slug: t(`j-${spec.slugEn}`, spec.slugEn),
    title: t(spec.titleFa, spec.titleEn),
    excerpt: t(spec.summaryFa, spec.summaryEn),
    bodyMdx: t(
      md`${spec.summaryFa}

<DownloadBox title="${spec.titleFa}" url="${url}" format="PDF" />

<Callout type="info" title="جزوهٔ رسمی کمیته">
این جزوه بخشی از مجموعهٔ آموزشی رایگان کمیتهٔ ملی المپیاد هوش مصنوعی ایران است و برای مطالعهٔ مرحلهٔ مقدماتی و میانی توصیه می‌شود.
</Callout>`,
      md`${spec.summaryEn}

<DownloadBox title="${spec.titleEn}" url="${url}" format="PDF" />

<Callout type="info" title="Official committee notes">
This lecture note is part of the free educational series published by the IrOAI National Committee for introductory and intermediate preparation.
</Callout>`,
    ),
    metadata: {
      syllabusArea: spec.area,
      track: spec.track,
      level: spec.level,
      resourceType: 'lecture_notes',
      externalUrl: url,
    },
    taxonomyTerms: ['committee_notes'],
    sortOrder: spec.order,
    featured: spec.order <= 6,
    publishedAt: '2026-09-01T08:00:00.000Z',
  }
}

const PROBABILITY_PDFS: CommitteePdfSpec[] = [
  {
    slugEn: 'prob-01-logic',
    titleFa: 'منطق گزاره‌ای و استنتاج (Logic)',
    titleEn: 'Logic',
    area: 'probability_statistics',
    track: 'theory',
    level: 'intro',
    path: '/resources/probability-statistics/01Logic.pdf',
    summaryFa: 'مبانی منطق گزاره‌ای، عملگرهای منطقی، سورها و شیوه‌های برهان ریاضی در تحلیل الگوریتم‌ها.',
    summaryEn: 'Foundations of propositional logic, quantifiers, and proof techniques used in algorithmic reasoning.',
    order: 1,
  },
  {
    slugEn: 'prob-02-set-theory-1',
    titleFa: 'نظریهٔ مجموعه‌ها — بخش اول (Set Theory Part 1)',
    titleEn: 'Set Theory Part 1',
    area: 'probability_statistics',
    track: 'theory',
    level: 'intro',
    path: '/resources/probability-statistics/02Set%20Theory%20Part%201.pdf',
    summaryFa: 'تعریف مجموعه‌ها، زیرمجموعه‌ها، عملیات مجموعه‌ای و روابط هم‌ارزی.',
    summaryEn: 'Definitions of sets, subsets, set operations, and equivalence relations.',
    order: 2,
  },
  {
    slugEn: 'prob-03-probability-1',
    titleFa: 'احتمال — بخش اول (Probability Part 1)',
    titleEn: 'Probability Part 1',
    area: 'probability_statistics',
    track: 'theory',
    level: 'intro',
    path: '/resources/probability-statistics/03Probability%20Part%201.pdf',
    summaryFa: 'فضای نمونه، پیشامدها، اصول موضوعی احتمال و قوانین پایهٔ محاسبهٔ احتمال.',
    summaryEn: 'Sample spaces, events, Kolmogorov axioms, and fundamental probability rules.',
    order: 3,
  },
  {
    slugEn: 'prob-04-probability-2',
    titleFa: 'احتمال — بخش دوم (Probability Part 2)',
    titleEn: 'Probability Part 2',
    area: 'probability_statistics',
    track: 'theory',
    level: 'intro',
    path: '/resources/probability-statistics/03Probability%20Part%202.pdf',
    summaryFa: 'احتمال شرطی، استقلال پیشامدها، قانون احتمال کل و قضیهٔ بیز.',
    summaryEn: 'Conditional probability, independence, law of total probability, and Bayes theorem.',
    order: 4,
  },
  {
    slugEn: 'prob-05-descriptive-statistics',
    titleFa: 'آمار توصیفی (Descriptive Statistics)',
    titleEn: 'Descriptive Statistics',
    area: 'probability_statistics',
    track: 'both',
    level: 'intro',
    path: '/resources/probability-statistics/04Descriptive%20Statistics.pdf',
    summaryFa: 'شاخص‌های مرکزی، پراکندگی، کوواریانس، همبستگی و خلاصه‌سازی عددی داده‌ها.',
    summaryEn: 'Measures of central tendency, dispersion, covariance, correlation, and data summaries.',
    order: 5,
  },
  {
    slugEn: 'prob-06-statistical-inference',
    titleFa: 'استنباط آماری (Statistical Inference)',
    titleEn: 'Statistical Inference',
    area: 'probability_statistics',
    track: 'both',
    level: 'intermediate',
    path: '/resources/probability-statistics/05Statistical%20Inference.pdf',
    summaryFa: 'برآورد نقطه‌ای و بازه‌ای، بیشینه‌سازی درست‌نمایی و آزمون فرض آماری.',
    summaryEn: 'Point and interval estimation, maximum likelihood, and hypothesis testing.',
    order: 6,
  },
  {
    slugEn: 'prob-07-calculus',
    titleFa: 'حسابان برای احتمال (Calculus)',
    titleEn: 'Calculus',
    area: 'probability_statistics',
    track: 'theory',
    level: 'intro',
    path: '/resources/probability-statistics/06Calculus.pdf',
    summaryFa: 'مشتق، انتگرال و بسط‌های سری مورد نیاز در توزیع‌های پیوسته و یادگیری ماشین.',
    summaryEn: 'Differentiation, integration, and series tools supporting continuous distributions and ML.',
    order: 7,
  },
  {
    slugEn: 'prob-08-set-theory-2',
    titleFa: 'نظریهٔ مجموعه‌ها — بخش دوم (Set Theory Part 2)',
    titleEn: 'Set Theory Part 2',
    area: 'probability_statistics',
    track: 'theory',
    level: 'intermediate',
    path: '/resources/probability-statistics/07Set%20Theory%20Part%202.pdf',
    summaryFa: 'توابع، شمارش‌پذیری، جبر سیگما و ارتباط با فضاهای احتمال.',
    summaryEn: 'Mappings, countability, sigma-algebras, and foundations for probability spaces.',
    order: 8,
  },
  {
    slugEn: 'prob-09-combinatories',
    titleFa: 'ترکیبیات (Combinatories)',
    titleEn: 'Combinatories',
    area: 'probability_statistics',
    track: 'theory',
    level: 'intro',
    path: '/resources/probability-statistics/08Combinatories.pdf',
    summaryFa: 'اصول شمارش، جایگشت‌ها، ترکیب‌ها، بسط دوجمله‌ای و اصل شمول و عدم شمول.',
    summaryEn: 'Counting principles, permutations, combinations, binomial theorem, and inclusion-exclusion.',
    order: 9,
  },
  {
    slugEn: 'prob-10-probability-3',
    titleFa: 'احتمال — بخش سوم (Probablity Part 3)',
    titleEn: 'Probablity Part 3',
    area: 'probability_statistics',
    track: 'theory',
    level: 'intermediate',
    path: '/resources/probability-statistics/09Probablity%20Part%203.pdf',
    summaryFa: 'کاربردهای پیشرفتهٔ قضیهٔ بیز، نامساوی‌های احتمالاتی و تحلیل مسئله‌های چندمرحله‌ای.',
    summaryEn: 'Advanced Bayesian reasoning, probabilistic inequalities, and multi-stage problems.',
    order: 10,
  },
  {
    slugEn: 'prob-11-discrete-rv',
    titleFa: 'متغیرهای تصادفی گسسته (Discrete random variables)',
    titleEn: 'Discrete random variables',
    area: 'probability_statistics',
    track: 'theory',
    level: 'intermediate',
    path: '/resources/probability-statistics/10Discrete%20random%20variables.pdf',
    summaryFa: 'توزیع‌های برنولی، دوجمله‌ای، پواسون، هندسی، امید ریاضی و واریانس.',
    summaryEn: 'Bernoulli, binomial, Poisson, geometric distributions, expectation, and variance.',
    order: 11,
  },
  {
    slugEn: 'prob-12-continuous-rv',
    titleFa: 'متغیرهای تصادفی پیوسته (Continuous random variables)',
    titleEn: 'Continuous random variables',
    area: 'probability_statistics',
    track: 'theory',
    level: 'intermediate',
    path: '/resources/probability-statistics/11Continuous%20random%20variables.pdf',
    summaryFa: 'تابع چگالی احتمال، توزیع‌های یکنواخت، نمایی و گاوسی و قضیهٔ حد مرکزی.',
    summaryEn: 'Probability density functions, uniform, exponential, and Gaussian distributions, and CLT.',
    order: 12,
  },
  {
    slugEn: 'prob-13-problems',
    titleFa: 'تمرین‌ها و مسائل احتمال و آمار (Problems)',
    titleEn: 'Problems',
    area: 'probability_statistics',
    track: 'both',
    level: 'intermediate',
    path: '/resources/probability-statistics/12Problems.pdf',
    summaryFa: 'مجموعهٔ تمرین‌های طبقه‌بندی‌شدهٔ احتمال و آمار برای جمع‌بندی و آمادگی آزمون.',
    summaryEn: 'Curated problem set covering probability and statistics topics for exam preparation.',
    order: 13,
  },
]

const LINEAR_ALGEBRA_PDFS: CommitteePdfSpec[] = [
  {
    slugEn: 'la-01-vectors',
    titleFa: 'بردارها و فضاهای برداری (Vectors)',
    titleEn: 'Vectors',
    area: 'linear_algebra',
    track: 'theory',
    level: 'intro',
    path: '/resources/linear-algebra/01Vectors.pdf',
    summaryFa: 'عملیات برداری، ضرب داخلی، نرم، تعامد و ترکیب‌های خطی در فضای اقلیدسی.',
    summaryEn: 'Vector operations, inner products, norms, orthogonality, and linear combinations.',
    order: 14,
  },
  {
    slugEn: 'la-02-matrix',
    titleFa: 'ماتریس‌ها و تجزیه‌های پایه (Matrix)',
    titleEn: 'Matrix',
    area: 'linear_algebra',
    track: 'both',
    level: 'intro',
    path: '/resources/linear-algebra/02Matrix.pdf',
    summaryFa: 'ضرب ماتریسی، وارون، رتبه، دترمینان، دستگاه معادلات خطی و مقادیر ویژه.',
    summaryEn: 'Matrix multiplication, inverses, rank, determinants, linear systems, and eigenvalues.',
    order: 15,
  },
  {
    slugEn: 'la-03-linear-transformation',
    titleFa: 'تبدیل‌های خطی (Linear Transformation)',
    titleEn: 'Linear Transformation',
    area: 'linear_algebra',
    track: 'theory',
    level: 'intermediate',
    path: '/resources/linear-algebra/03Linear%20Transformation.pdf',
    summaryFa: 'هسته، تصویر، نمایش ماتریسی نگاشت‌های خطی و تغییر پایه.',
    summaryEn: 'Kernel, image, matrix representations of linear maps, and change of basis.',
    order: 16,
  },
]

const ML_PDFS: CommitteePdfSpec[] = [
  {
    slugEn: 'ml-01-introduction',
    titleFa: 'مقدمه‌ای بر یادگیری ماشین (Introduction)',
    titleEn: 'Introduction',
    area: 'machine_learning',
    track: 'both',
    level: 'intro',
    path: '/resources/machine-learning/01Introduction.pdf',
    summaryFa: 'پارادایم‌های یادگیری با نظارت، بی‌نظارت و تقویتی و مفاهیم بیش‌برازش و تعمیم.',
    summaryEn: 'Supervised, unsupervised, and reinforcement learning paradigms, overfitting, and generalization.',
    order: 17,
  },
  {
    slugEn: 'ml-02-evaluation',
    titleFa: 'ارزیابی مدل‌ها و معیارهای سنجش (Evaluation)',
    titleEn: 'Evaluation',
    area: 'machine_learning',
    track: 'both',
    level: 'intro',
    path: '/resources/machine-learning/02Evaluation.pdf',
    summaryFa: 'اعتبارسنجی متقاطع، ماتریس درهم‌ریختگی، F1، ROC-AUC و توازن سوگیری-واریانس.',
    summaryEn: 'Cross-validation, confusion matrices, F1, ROC-AUC, and the bias-variance trade-off.',
    order: 18,
  },
  {
    slugEn: 'ml-03-decision-tree',
    titleFa: 'درخت تصمیم (Decision Tree)',
    titleEn: 'Decision Tree',
    area: 'machine_learning',
    track: 'both',
    level: 'intro',
    path: '/resources/machine-learning/03Decision%20Tree.pdf',
    summaryFa: 'آنتروپی، بهرهٔ اطلاعات، شاخص جینی، هرس درخت و جلوگیری از بیش‌برازش.',
    summaryEn: 'Entropy, information gain, Gini impurity, tree pruning, and preventing overfitting.',
    order: 19,
  },
  {
    slugEn: 'ml-04-classification',
    titleFa: 'دسته‌بندی (Classification)',
    titleEn: 'Classification',
    area: 'machine_learning',
    track: 'both',
    level: 'intermediate',
    path: '/resources/machine-learning/04Classification.pdf',
    summaryFa: 'رگرسیون لجستیک، دسته‌بندهای خطی، ماشین بردار پشتیبان و حاشیهٔ بیشینه.',
    summaryEn: 'Logistic regression, linear classifiers, support vector machines, and margin maximization.',
    order: 20,
  },
  {
    slugEn: 'ml-05-regression',
    titleFa: 'رگرسیون (Regression)',
    titleEn: 'Regression',
    area: 'machine_learning',
    track: 'both',
    level: 'intro',
    path: '/resources/machine-learning/05Regression.pdf',
    summaryFa: 'رگرسیون خطی کمترین مربعات، فرم بسته، منظم‌سازی ریج و لاسو.',
    summaryEn: 'Ordinary least squares linear regression, closed-form solution, Ridge, and Lasso regularization.',
    order: 21,
  },
  {
    slugEn: 'ml-06-ensemble-learning',
    titleFa: 'یادگیری جمعی (Ensemble Learning)',
    titleEn: 'Ensemble Learning',
    area: 'machine_learning',
    track: 'both',
    level: 'intermediate',
    path: '/resources/machine-learning/06Ensemble%20Learning.pdf',
    summaryFa: 'بگینگ، جنگل تصادفی، بوستینگ گرادیانی و ترکیب پیش‌بینی‌کننده‌های ضعیف.',
    summaryEn: 'Bagging, random forests, gradient boosting, and combining weak learners.',
    order: 22,
  },
  {
    slugEn: 'ml-07-instance-based-learning',
    titleFa: 'یادگیری مبتنی بر نمونه (Instance Based Learning)',
    titleEn: 'Instance Based Learning',
    area: 'machine_learning',
    track: 'both',
    level: 'intro',
    path: '/resources/machine-learning/07Instance%20Based%20Learning.pdf',
    summaryFa: 'الگوریتم k-نزدیک‌ترین همسایه، توابع فاصله و اثر نفرین ابعاد.',
    summaryEn: 'k-nearest neighbors, distance metrics, and the curse of dimensionality.',
    order: 23,
  },
  {
    slugEn: 'ml-08-clustering',
    titleFa: 'خوشه‌بندی (Clustreing)',
    titleEn: 'Clustreing',
    area: 'machine_learning',
    track: 'both',
    level: 'intermediate',
    path: '/resources/machine-learning/08Clustreing.pdf',
    summaryFa: 'خوشه‌بندی k-میانگین، خوشه‌بندی سلسله‌مراتبی، DBSCAN و شاخص‌های ارزیابی خوشه.',
    summaryEn: 'k-means clustering, hierarchical clustering, DBSCAN, and cluster validity indices.',
    order: 24,
  },
  {
    slugEn: 'ml-09-dimension-reduction',
    titleFa: 'کاهش ابعاد (Dimension reduction)',
    titleEn: 'Dimension reduction',
    area: 'machine_learning',
    track: 'both',
    level: 'intermediate',
    path: '/resources/machine-learning/09Dimension%20reduction.pdf',
    summaryFa: 'تحلیل مؤلفه‌های اصلی (PCA)، تجزیهٔ مقدار منفرد (SVD) و نگاشت داده‌های پربعد.',
    summaryEn: 'Principal component analysis (PCA), singular value decomposition (SVD), and projections.',
    order: 25,
  },
]

const OPEN_RESOURCES: EntrySeed[] = [
  {
    catalog: 'resources',
    slug: t('ketab-mabani-riazi-yargiri-mashin', 'mml-book-foundations'),
    title: t('کتاب «ریاضیات یادگیری ماشین» (MML Book)', 'Mathematics for Machine Learning (MML Book)'),
    excerpt: t(
      'منبع آزاد و جامع برای جبر خطی، حسابان برداری، بهینه‌سازی و احتمال در یادگیری ماشین.',
      'Open-access textbook covering linear algebra, vector calculus, optimization, and probability for ML.',
    ),
    bodyMdx: t(
      md`این کتاب آزاد پوشش دقیقی از پیوند میان مبانی ریاضی و مدل‌های یادگیری ماشین ارائه می‌دهد و برای مطالعهٔ بخش نظری مراحل دوم و سوم بسیار مناسب است.

<DownloadBox title="دسترسی آنلاین به کتاب MML" url="https://mml-book.github.io/" format="WEB" />`,
      md`This freely available textbook connects mathematical foundations directly to core ML models and is recommended for theoretical preparation in Stages 2 and 3.

<DownloadBox title="Access MML Book online" url="https://mml-book.github.io/" format="WEB" />`,
    ),
    metadata: {
      syllabusArea: 'calculus_optimization',
      track: 'theory',
      level: 'intermediate',
      resourceType: 'book',
      externalUrl: 'https://mml-book.github.io/',
    },
    taxonomyTerms: ['open_resource'],
    sortOrder: 26,
    publishedAt: '2026-09-05T08:00:00.000Z',
  },
  {
    catalog: 'resources',
    slug: t('amoozesh-rasmi-pytorch', 'pytorch-official-tutorials'),
    title: t('آموزش‌های رسمی PyTorch و تمرین‌های عملی', 'PyTorch Official Tutorials'),
    excerpt: t(
      'مسیر رسمی یادگیری تانسورها، مشتق‌گیری خودکار، طراحی شبکه‌های عصبی و آموزش مدل در PyTorch.',
      'Official guide to tensors, autograd, neural network modules, and training loops in PyTorch.',
    ),
    bodyMdx: t(
      md`بخش عملی مراحل المپیاد (کدنویسی در دفترچهٔ کد) بر پایهٔ اکوسیستم پایتون و کتابخانه‌هایی مانند NumPy، scikit-learn و PyTorch است.

<DownloadBox title="درگاه آموزش PyTorch" url="https://pytorch.org/tutorials/" format="WEB" />`,
      md`Practical coding stages rely on the Python scientific stack including NumPy, scikit-learn, and PyTorch.

<DownloadBox title="PyTorch Tutorials Portal" url="https://pytorch.org/tutorials/" format="WEB" />`,
    ),
    metadata: {
      syllabusArea: 'programming',
      track: 'practice',
      level: 'intro',
      resourceType: 'notebook',
      externalUrl: 'https://pytorch.org/tutorials/',
    },
    taxonomyTerms: ['open_resource'],
    sortOrder: 27,
    publishedAt: '2026-09-06T08:00:00.000Z',
  },
  {
    catalog: 'resources',
    slug: t('ketab-d2l-yadgiri-amigh', 'dive-into-deep-learning'),
    title: t('کتاب تعاملی Dive into Deep Learning (D2L)', 'Dive into Deep Learning (D2L)'),
    excerpt: t(
      'کتاب آزاد همراه با کدهای قابل اجرا برای شبکه‌های عصبی، CNN، RNN و ترنسفورمرها.',
      'Interactive open textbook with executable code covering MLPs, CNNs, RNNs, and Transformers.',
    ),
    bodyMdx: t(
      md`کتاب D2L هر مفهوم یادگیری عمیق را هم‌زمان با فرمول‌بندی ریاضی و پیاده‌سازی گام‌به‌گام در PyTorch آموزش می‌دهد.

<DownloadBox title="کتاب D2L" url="https://d2l.ai/" format="WEB" />`,
      md`Dive into Deep Learning pairs mathematical formulation with step-by-step PyTorch implementation across modern architectures.

<DownloadBox title="Read D2L online" url="https://d2l.ai/" format="WEB" />`,
    ),
    metadata: {
      syllabusArea: 'deep_learning',
      track: 'both',
      level: 'intermediate',
      resourceType: 'book',
      externalUrl: 'https://d2l.ai/',
    },
    taxonomyTerms: ['open_resource'],
    sortOrder: 28,
    publishedAt: '2026-09-07T08:00:00.000Z',
  },
  {
    catalog: 'resources',
    slug: t('doreh-stanford-cs231n', 'stanford-cs231n-vision'),
    title: t('مباحث بینایی ماشین و شبکه‌های کانولوشنی (CS231n Notes)', 'Computer Vision & CNN Lecture Notes (CS231n)'),
    excerpt: t(
      'جزوه‌های استاندارد بین‌المللی دربارهٔ استخراج ویژگی تصویر، CNN، انتقال یادگیری و تشخیص اشیا.',
      'Foundational lecture notes on visual recognition, CNNs, backpropagation, and transfer learning.',
    ),
    bodyMdx: t(
      md`این یادداشت‌های درسی مرجعی دقیق برای درک معماری شبکه‌های کانولوشنی، نرمال‌سازی دسته‌ای و طراحی آزمایش در مسائل بینایی ماشین است.

<DownloadBox title="یادداشت‌های CS231n" url="https://cs231n.github.io/" format="WEB" />`,
      md`These lecture notes provide a rigorous reference for convolutional architectures, batch normalization, and vision experiments.

<DownloadBox title="CS231n Course Notes" url="https://cs231n.github.io/" format="WEB" />`,
    ),
    metadata: {
      syllabusArea: 'computer_vision',
      track: 'both',
      level: 'intermediate',
      resourceType: 'course',
      externalUrl: 'https://cs231n.github.io/',
    },
    taxonomyTerms: ['open_resource'],
    sortOrder: 29,
    publishedAt: '2026-09-08T08:00:00.000Z',
  },
  {
    catalog: 'resources',
    slug: t('doreh-stanford-cs224n-nlp', 'stanford-cs224n-nlp'),
    title: t('پردازش زبان طبیعی با یادگیری عمیق (CS224n)', 'NLP with Deep Learning (CS224n)'),
    excerpt: t(
      'بردارهای کلمات، مدل‌های توالی‌به‌توالی، سازوکار توجه و مدل‌های زبانی مبتنی بر ترنسفورمر.',
      'Word embeddings, sequence models, attention mechanisms, and Transformer language models.',
    ),
    bodyMdx: t(
      md`منبع مرجع برای آشنایی با توکن‌سازی، توجه چندسر، رمزگذار-رمزگشا و ارزیابی مدل‌های زبانی.

<DownloadBox title="صفحهٔ رسمی CS224n" url="https://web.stanford.edu/class/cs224n/" format="WEB" />`,
      md`Reference course covering tokenization, multi-head attention, encoder-decoder architectures, and language model evaluation.

<DownloadBox title="CS224n Course Portal" url="https://web.stanford.edu/class/cs224n/" format="WEB" />`,
    ),
    metadata: {
      syllabusArea: 'nlp',
      track: 'both',
      level: 'advanced',
      resourceType: 'course',
      externalUrl: 'https://web.stanford.edu/class/cs224n/',
    },
    taxonomyTerms: ['open_resource'],
    sortOrder: 30,
    publishedAt: '2026-09-09T08:00:00.000Z',
  },
  {
    catalog: 'resources',
    slug: t('bakhsh-amoozeshi-ioai', 'ioai-education-hub-archive'),
    title: t('مرکز آموزش و مسائل المپیاد بین‌المللی هوش مصنوعی (IOAI)', 'IOAI Official Education Hub & Past Tasks'),
    excerpt: t(
      'سرفصل مرجع و مسائل دوره‌های المپیاد بین‌المللی هوش مصنوعی برای آشنایی با سطح مسابقات جهانی.',
      'International syllabus matrix and past tasks from the International Olympiad in Artificial Intelligence.',
    ),
    bodyMdx: t(
      md`داوطلبان مراحل پیشرفته و اردوی تیم ملی می‌توانند از مسائل و راهنمای سرفصل IOAI برای آشنایی با قالب مسائل علمی و عملی بین‌المللی استفاده کنند.

<DownloadBox title="بخش آموزشی IOAI" url="https://ioai-official.org/" format="WEB" />`,
      md`Advanced candidates and national team finalists can review the IOAI syllabus guidelines and international tasks to understand global standards.

<DownloadBox title="IOAI Official Portal" url="https://ioai-official.org/" format="WEB" />`,
    ),
    metadata: {
      syllabusArea: 'general',
      track: 'both',
      level: 'advanced',
      resourceType: 'website',
      externalUrl: 'https://ioai-official.org/',
    },
    taxonomyTerms: ['open_resource'],
    sortOrder: 31,
    publishedAt: '2026-09-10T08:00:00.000Z',
  },
]

export function resourceEntries(): EntrySeed[] {
  return [...PROBABILITY_PDFS, ...LINEAR_ALGEBRA_PDFS, ...ML_PDFS, ...OPEN_RESOURCES].map((item) =>
    'catalog' in item ? item : committeePdf(item),
  )
}
