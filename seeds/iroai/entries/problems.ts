import type { SeedContext } from '../lib/context'
import { optionalAsset } from '../lib/context'
import { type Loc, t } from '../lib/l10n'
import { faDigits, md } from '../lib/mdx'
import type { EntrySeed } from './types'

type Stage = 'stage_1' | 'stage_2' | 'stage_3' | 'team_selection' | 'practice'
type Domain = 'ML' | 'DL' | 'CV' | 'NLP' | 'Math' | 'Tabular' | 'RL'
type Format = 'written' | 'coding_notebook' | 'hybrid'

const STAGE_LABEL: Record<Stage, Loc> = {
  stage_1: t('مرحلهٔ اول', 'Stage 1'),
  stage_2: t('مرحلهٔ دوم', 'Stage 2'),
  stage_3: t('مرحلهٔ سوم / دورهٔ تابستان', 'Stage 3 / Summer Camp'),
  team_selection: t('انتخاب تیم', 'Team Selection'),
  practice: t('تمرینی', 'Practice'),
}

const STAGE_SLUG: Record<Stage, { fa: string; en: string }> = {
  stage_1: { fa: 'marhale-1', en: 'stage-1' },
  stage_2: { fa: 'marhale-2', en: 'stage-2' },
  stage_3: { fa: 'marhale-3', en: 'stage-3' },
  team_selection: { fa: 'entekhab-tim', en: 'team-selection' },
  practice: { fa: 'tamrini', en: 'practice' },
}

interface ProblemSpec {
  edition?: number
  stage: Stage
  index: number
  /** ISO date (yyyy-mm-dd). */
  examDate?: string
  dateLabel?: Loc
  domain: Domain
  format: Format
  title: Loc
  excerpt: Loc
  fa: string
  en: string
  dataset?: string
  notebook?: string
  featured?: boolean
  sortOrder: number
}

function problem(ctx: SeedContext, p: ProblemSpec): EntrySeed {
  const dataset = p.dataset ? optionalAsset(ctx, p.dataset) : undefined
  const notebook = p.notebook ? optionalAsset(ctx, p.notebook) : undefined
  const stage = STAGE_LABEL[p.stage]
  const ed = p.edition
  const metaBar = (locale: 'fa' | 'en') => {
    const attrs = [
      `stage="${stage[locale]}"`,
      ed ? `edition="${locale === 'fa' ? faDigits(ed) : ed}"` : '',
      p.dateLabel ? `date="${p.dateLabel[locale]}"` : '',
      `domain="${p.domain}"`,
      `format="${p.format}"`,
      dataset ? `datasetUrl="${dataset.url}"` : '',
      notebook ? `notebookUrl="${notebook.url}"` : '',
    ].filter(Boolean)
    return `<TaskMetaBar ${attrs.join(' ')} />`
  }
  const slugFa = [ed ? `doreh-${ed}` : null, STAGE_SLUG[p.stage].fa, `soal-${p.index}`].filter(Boolean).join('-')
  const slugEn = [ed ? `edition-${ed}` : null, STAGE_SLUG[p.stage].en, `problem-${p.index}`]
    .filter(Boolean)
    .join('-')
  return {
    catalog: 'problems',
    slug: t(slugFa, slugEn),
    title: p.title,
    excerpt: p.excerpt,
    bodyMdx: t(`${metaBar('fa')}\n\n${p.fa}`, `${metaBar('en')}\n\n${p.en}`),
    metadata: {
      stage: p.stage,
      editionNumber: ed ?? null,
      examDate: p.examDate ?? null,
      problemIndex: p.index,
      domain: p.domain,
      format: p.format,
      datasetAsset: dataset ?? null,
      starterNotebookAsset: notebook ?? null,
    },
    sortOrder: p.sortOrder,
    featured: p.featured,
    publishedAt: p.examDate ? `${p.examDate}T12:00:00.000Z` : '2026-09-01T08:00:00.000Z',
  }
}

export function problemEntries(ctx: SeedContext): EntrySeed[] {
  const datasetUrl = optionalAsset(ctx, 'iroai-sample-dataset.csv')?.url
  const notebookUrl = optionalAsset(ctx, 'iroai-starter-notebook.ipynb')?.url
  const downloads = (locale: 'fa' | 'en') =>
    [
      datasetUrl
        ? `<DownloadBox title="${locale === 'fa' ? 'دادگان سؤال' : 'Task dataset'}" format="csv" size="3.3 KB" url="${datasetUrl}" />`
        : '',
      notebookUrl
        ? `<DownloadBox title="${locale === 'fa' ? 'دفترچهٔ آغازین' : 'Starter notebook'}" format="ipynb" size="1.2 KB" url="${notebookUrl}" />`
        : '',
    ]
      .filter(Boolean)
      .join('\n\n')

  return [
    problem(ctx, {
      edition: 1,
      stage: 'stage_1',
      index: 1,
      examDate: '2024-11-29',
      dateLabel: t('۹ آذر ۱۴۰۳', '29 November 2024'),
      domain: 'Math',
      format: 'written',
      featured: true,
      sortOrder: 110,
      title: t('سؤال ۱ — ترکیب تبدیل‌های خطی', 'Problem 1 — Composing Linear Transformations'),
      excerpt: t(
        'ترکیب یک دوران و یک مقیاس‌گذاری در صفحه، جابه‌جاناپذیری ضرب ماتریس‌ها و تفسیر هندسی دترمینان.',
        'Composing a rotation and a scaling in the plane, non-commutativity of matrix products and the geometric meaning of the determinant.',
      ),
      fa: md`
## صورت سؤال

دو تبدیل خطی در صفحه را در نظر بگیرید:

$$
A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad
B = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}
$$

1. هر یک از تبدیل‌های $A$ و $B$ از نظر هندسی چه کاری انجام می‌دهد؟
2. بردار $\mathbf{x} = (1, 1)^\top$ را یک بار با $AB$ و یک بار با $BA$ تبدیل کنید. آیا نتیجه یکسان است؟
3. مساحت مربع واحد پس از اعمال $AB$ چند برابر می‌شود؟

<Hint title="تفسیر ستون‌ها">

ستون‌های هر ماتریس، تصویر بردارهای پایهٔ $\mathbf{e}_1$ و $\mathbf{e}_2$ هستند.

</Hint>

<Solution>

ماتریس $A$ دورانی به اندازهٔ ۹۰ درجه در جهت پادساعتگرد است و $B$ مؤلفهٔ افقی را دو برابر می‌کند.

$$
AB\,\mathbf{x} = A \begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} -1 \\ 2 \end{pmatrix}, \qquad
BA\,\mathbf{x} = B \begin{pmatrix} -1 \\ 1 \end{pmatrix} = \begin{pmatrix} -2 \\ 1 \end{pmatrix}
$$

بنابراین $AB \neq BA$ و ضرب ماتریس‌ها در حالت کلی جابه‌جایی نیست. چون $\det(AB) = \det A \cdot \det B = 1 \times 2 = 2$، مساحت هر شکل، از جمله مربع واحد، دو برابر می‌شود.

</Solution>
`,
      en: md`
## Problem statement

Consider two linear transformations of the plane:

$$
A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad
B = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}
$$

1. Describe geometrically what $A$ and $B$ do.
2. Transform $\mathbf{x} = (1, 1)^\top$ once with $AB$ and once with $BA$. Are the results equal?
3. By what factor does the area of the unit square change under $AB$?

<Hint title="Read the columns">

The columns of a matrix are the images of the basis vectors $\mathbf{e}_1$ and $\mathbf{e}_2$.

</Hint>

<Solution>

$A$ is a counter-clockwise rotation by 90 degrees and $B$ doubles the horizontal component.

$$
AB\,\mathbf{x} = A \begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} -1 \\ 2 \end{pmatrix}, \qquad
BA\,\mathbf{x} = B \begin{pmatrix} -1 \\ 1 \end{pmatrix} = \begin{pmatrix} -2 \\ 1 \end{pmatrix}
$$

Hence $AB \neq BA$: matrix multiplication is not commutative in general. Since $\det(AB) = \det A \cdot \det B = 1 \times 2 = 2$, every area, including that of the unit square, is doubled.

</Solution>
`,
    }),
    problem(ctx, {
      edition: 2,
      stage: 'stage_1',
      index: 1,
      examDate: '2025-11-28',
      dateLabel: t('۷ آذر ۱۴۰۴', '28 November 2025'),
      domain: 'Math',
      format: 'written',
      sortOrder: 210,
      title: t('سؤال ۱ — فیلتر هرزنامه و قضیهٔ بیز', "Problem 1 — A Spam Filter and Bayes' Theorem"),
      excerpt: t(
        'محاسبهٔ احتمال پسین با قضیهٔ بیز و بررسی اثر نرخ پایه بر اعتبار پیش‌بینی یک دسته‌بند.',
        "Computing a posterior with Bayes' theorem and the effect of the base rate on a classifier's predictions.",
      ),
      fa: md`
## صورت سؤال

در یک صندوق نامه، ۲۰ درصد نامه‌ها هرزنامه است. یک دسته‌بند، ۹۰ درصد هرزنامه‌ها را درست تشخیص می‌دهد (نرخ مثبت صحیح) و ۵ درصد نامه‌های عادی را به اشتباه هرزنامه اعلام می‌کند (نرخ مثبت کاذب).

1. اگر دسته‌بند نامه‌ای را هرزنامه اعلام کند، احتمال اینکه آن نامه واقعاً هرزنامه باشد چقدر است؟
2. اگر سهم هرزنامه‌ها به ۲ درصد کاهش یابد، این احتمال چه تغییری می‌کند؟ نتیجه را تفسیر کنید.

<Hint>

رویداد «اعلام هرزنامه» را با $D$ و رویداد «هرزنامه بودن» را با $S$ نشان دهید و $P(D)$ را با قانون احتمال کل بنویسید.

</Hint>

<Solution>

بنا بر قضیهٔ بیز:

$$
P(S \mid D) = \frac{P(D \mid S)\,P(S)}{P(D \mid S)\,P(S) + P(D \mid \bar S)\,P(\bar S)}
= \frac{0.9 \times 0.2}{0.9 \times 0.2 + 0.05 \times 0.8} = \frac{0.18}{0.22} \approx 0.818
$$

با $P(S) = 0.02$ داریم:

$$
P(S \mid D) = \frac{0.018}{0.018 + 0.049} \approx 0.269
$$

با وجود دقت ثابت دسته‌بند، کاهش نرخ پایه سبب می‌شود بیشتر اعلام‌ها مثبت کاذب باشند. ازاین‌رو در ارزیابی دسته‌بندها، افزون بر دقت، به **دقت مثبت** (precision) و توزیع داده‌ها نیز باید توجه کرد.

</Solution>
`,
      en: md`
## Problem statement

In a mailbox, 20 percent of messages are spam. A classifier detects 90 percent of spam messages (true positive rate) and wrongly flags 5 percent of legitimate messages as spam (false positive rate).

1. If the classifier flags a message as spam, what is the probability that it really is spam?
2. How does this probability change if the share of spam drops to 2 percent? Interpret the result.

<Hint>

Let $D$ be "flagged as spam" and $S$ be "is spam", and expand $P(D)$ with the law of total probability.

</Hint>

<Solution>

By Bayes' theorem:

$$
P(S \mid D) = \frac{P(D \mid S)\,P(S)}{P(D \mid S)\,P(S) + P(D \mid \bar S)\,P(\bar S)}
= \frac{0.9 \times 0.2}{0.9 \times 0.2 + 0.05 \times 0.8} = \frac{0.18}{0.22} \approx 0.818
$$

With $P(S) = 0.02$:

$$
P(S \mid D) = \frac{0.018}{0.018 + 0.049} \approx 0.269
$$

Although the classifier is unchanged, a lower base rate means most alarms are false positives. When evaluating classifiers we must therefore look at **precision** and the data distribution, not only at accuracy.

</Solution>
`,
    }),
    problem(ctx, {
      edition: 2,
      stage: 'stage_1',
      index: 2,
      examDate: '2025-11-28',
      dateLabel: t('۷ آذر ۱۴۰۴', '28 November 2025'),
      domain: 'NLP',
      format: 'written',
      sortOrder: 220,
      title: t('سؤال ۲ — شباهت کسینوسی بردارهای واژه', 'Problem 2 — Cosine Similarity of Word Vectors'),
      excerpt: t(
        'مقایسهٔ بردارهای تعبیه‌شده با ضرب داخلی و شباهت کسینوسی و تفاوت آن با فاصلهٔ اقلیدسی.',
        'Comparing embedding vectors with the dot product and cosine similarity, and how it differs from Euclidean distance.',
      ),
      fa: md`
## صورت سؤال

سه واژه با بردارهای تعبیه‌شدهٔ زیر نمایش داده شده‌اند:

| واژه | بردار |
| --- | --- |
| $w_1$ | $(1, 2, 2)$ |
| $w_2$ | $(2, 0, 1)$ |
| $w_3$ | $(2, 4, 4)$ |

1. شباهت کسینوسی $w_1$ و $w_2$ را حساب کنید.
2. نشان دهید شباهت کسینوسی $w_1$ و $w_3$ برابر ۱ است، هرچند فاصلهٔ اقلیدسی آن‌ها صفر نیست. این ویژگی چه مزیتی در مقایسهٔ متن‌ها با طول‌های متفاوت دارد؟

<Hint>

$$
\cos(\mathbf{u}, \mathbf{v}) = \frac{\mathbf{u}^\top \mathbf{v}}{\lVert \mathbf{u} \rVert \, \lVert \mathbf{v} \rVert}
$$

</Hint>

<Solution>

$\mathbf{w}_1^\top \mathbf{w}_2 = 2 + 0 + 2 = 4$، $\lVert \mathbf{w}_1 \rVert = 3$ و $\lVert \mathbf{w}_2 \rVert = \sqrt{5}$؛ پس شباهت برابر $\frac{4}{3\sqrt{5}} \approx 0.596$ است.

چون $\mathbf{w}_3 = 2\mathbf{w}_1$، دو بردار هم‌جهت‌اند و کسینوس زاویهٔ میان آن‌ها ۱ است، اما $\lVert \mathbf{w}_3 - \mathbf{w}_1 \rVert = 3$. شباهت کسینوسی به **جهت** بردار حساس است و نه به **اندازهٔ** آن؛ بنابراین دو متن هم‌موضوع با طول‌های متفاوت، که بردارهای شمارشی‌شان تقریباً متناسب است، شبیه به هم ارزیابی می‌شوند.

</Solution>
`,
      en: md`
## Problem statement

Three words are represented by the following embedding vectors:

| Word | Vector |
| --- | --- |
| $w_1$ | $(1, 2, 2)$ |
| $w_2$ | $(2, 0, 1)$ |
| $w_3$ | $(2, 4, 4)$ |

1. Compute the cosine similarity of $w_1$ and $w_2$.
2. Show that the cosine similarity of $w_1$ and $w_3$ equals 1 although their Euclidean distance is not zero. Why is this useful when comparing texts of different lengths?

<Hint>

$$
\cos(\mathbf{u}, \mathbf{v}) = \frac{\mathbf{u}^\top \mathbf{v}}{\lVert \mathbf{u} \rVert \, \lVert \mathbf{v} \rVert}
$$

</Hint>

<Solution>

$\mathbf{w}_1^\top \mathbf{w}_2 = 2 + 0 + 2 = 4$, $\lVert \mathbf{w}_1 \rVert = 3$ and $\lVert \mathbf{w}_2 \rVert = \sqrt{5}$, so the similarity is $\frac{4}{3\sqrt{5}} \approx 0.596$.

Since $\mathbf{w}_3 = 2\mathbf{w}_1$ the vectors point in the same direction and the cosine is 1, while $\lVert \mathbf{w}_3 - \mathbf{w}_1 \rVert = 3$. Cosine similarity depends on **direction**, not **magnitude**, so two texts on the same topic but of different lengths, whose count vectors are roughly proportional, are judged similar.

</Solution>
`,
    }),
    problem(ctx, {
      edition: 2,
      stage: 'stage_2',
      index: 1,
      examDate: '2026-02-06',
      dateLabel: t('۱۷ بهمن ۱۴۰۴', '6 February 2026'),
      domain: 'ML',
      format: 'hybrid',
      featured: true,
      sortOrder: 230,
      title: t('سؤال ۱ — گرادیان کاهشی برای رگرسیون خطی', 'Problem 1 — Gradient Descent for Linear Regression'),
      excerpt: t(
        'اجرای دستی یک گام گرادیان کاهشی، یافتن پاسخ بهینه و تعیین بازهٔ نرخ یادگیری همگرا.',
        'One step of gradient descent by hand, the closed-form optimum and the range of convergent learning rates.',
      ),
      fa: md`
## صورت سؤال

مدل $\hat y = w x$ را با تابع هزینهٔ میانگین مربعات خطا روی داده‌های $(1, 2)$، $(2, 4)$ و $(3, 5)$ آموزش می‌دهیم:

$$
\mathcal{L}(w) = \frac{1}{n} \sum_{i=1}^{n} \left( w x_i - y_i \right)^2
$$

قاعدهٔ به‌روزرسانی گرادیان کاهشی با نرخ یادگیری $\eta$ چنین است:

$$
w_{t+1} = w_t - \eta \, \frac{\partial \mathcal{L}}{\partial w}(w_t)
$$

1. با $w_0 = 0$ و $\eta = 0.1$ مقدار $w_1$ را بیابید.
2. مقدار بهینهٔ $w^\star$ را به‌صورت بسته به دست آورید.
3. به ازای چه بازه‌ای از $\eta$ الگوریتم همگرا می‌شود؟
4. (عملی) قطعه‌کد زیر را کامل کنید و منحنی هزینه را برای سه نرخ یادگیری رسم کنید.

~~~python
import numpy as np

x = np.array([1.0, 2.0, 3.0])
y = np.array([2.0, 4.0, 5.0])

def loss(w):
    return np.mean((w * x - y) ** 2)

def grad(w):
    # TODO: return dL/dw
    ...

def gradient_descent(eta, steps=50, w0=0.0):
    w, history = w0, []
    for _ in range(steps):
        w = w - eta * grad(w)
        history.append(loss(w))
    return w, history
~~~

<Hint title="مشتق دوم">

تابع هزینه نسبت به $w$ درجهٔ دوم است؛ شرط همگرایی گرادیان کاهشی برای چنین تابعی به مشتق دوم آن وابسته است.

</Hint>

<Solution>

$$
\frac{\partial \mathcal{L}}{\partial w} = \frac{2}{n} \sum_{i} x_i \left( w x_i - y_i \right)
$$

در $w_0 = 0$ مقدار گرادیان $\frac{2}{3}(-2 - 8 - 15) = -\frac{50}{3}$ است؛ پس $w_1 = 0 + 0.1 \times \frac{50}{3} \approx 1.667$.

با صفر قرار دادن مشتق: $w^\star = \frac{\sum x_i y_i}{\sum x_i^2} = \frac{25}{14} \approx 1.786$.

مشتق دوم ثابت و برابر $\mathcal{L}'' = \frac{2}{n}\sum x_i^2 = \frac{28}{3}$ است. خطای $e_t = w_t - w^\star$ در هر گام در $(1 - \eta \mathcal{L}'')$ ضرب می‌شود، پس الگوریتم تنها وقتی همگراست که $\lvert 1 - \eta \mathcal{L}'' \rvert$ کمتر از ۱ باشد، یعنی $0 \lt \eta \lt \frac{2}{\mathcal{L}''} = \frac{3}{14} \approx 0.214$.

~~~python
def grad(w):
    return 2 * np.mean(x * (w * x - y))

for eta in (0.05, 0.2, 0.25):
    w, hist = gradient_descent(eta)
    print(f"eta={eta}: w={w:.4f}, final loss={hist[-1]:.4f}")
~~~

با $\eta = 0.25$ هزینه واگرا می‌شود که با تحلیل بالا سازگار است.

</Solution>
`,
      en: md`
## Problem statement

We fit the model $\hat y = w x$ with the mean squared error loss on the data points $(1, 2)$, $(2, 4)$ and $(3, 5)$:

$$
\mathcal{L}(w) = \frac{1}{n} \sum_{i=1}^{n} \left( w x_i - y_i \right)^2
$$

The gradient descent update with learning rate $\eta$ is:

$$
w_{t+1} = w_t - \eta \, \frac{\partial \mathcal{L}}{\partial w}(w_t)
$$

1. With $w_0 = 0$ and $\eta = 0.1$, compute $w_1$.
2. Find the optimum $w^\star$ in closed form.
3. For which range of $\eta$ does the algorithm converge?
4. (Practical) Complete the snippet below and plot the loss curve for three learning rates.

~~~python
import numpy as np

x = np.array([1.0, 2.0, 3.0])
y = np.array([2.0, 4.0, 5.0])

def loss(w):
    return np.mean((w * x - y) ** 2)

def grad(w):
    # TODO: return dL/dw
    ...

def gradient_descent(eta, steps=50, w0=0.0):
    w, history = w0, []
    for _ in range(steps):
        w = w - eta * grad(w)
        history.append(loss(w))
    return w, history
~~~

<Hint title="Second derivative">

The loss is quadratic in $w$; for such a function the convergence condition of gradient descent depends on its second derivative.

</Hint>

<Solution>

$$
\frac{\partial \mathcal{L}}{\partial w} = \frac{2}{n} \sum_{i} x_i \left( w x_i - y_i \right)
$$

At $w_0 = 0$ the gradient is $\frac{2}{3}(-2 - 8 - 15) = -\frac{50}{3}$, so $w_1 = 0 + 0.1 \times \frac{50}{3} \approx 1.667$.

Setting the derivative to zero gives $w^\star = \frac{\sum x_i y_i}{\sum x_i^2} = \frac{25}{14} \approx 1.786$.

The second derivative is constant, $\mathcal{L}'' = \frac{2}{n}\sum x_i^2 = \frac{28}{3}$. The error $e_t = w_t - w^\star$ is multiplied by $(1 - \eta \mathcal{L}'')$ at every step, so the iteration converges only when $\lvert 1 - \eta \mathcal{L}'' \rvert$ is below 1, i.e. $0 \lt \eta \lt \frac{2}{\mathcal{L}''} = \frac{3}{14} \approx 0.214$.

~~~python
def grad(w):
    return 2 * np.mean(x * (w * x - y))

for eta in (0.05, 0.2, 0.25):
    w, hist = gradient_descent(eta)
    print(f"eta={eta}: w={w:.4f}, final loss={hist[-1]:.4f}")
~~~

With $\eta = 0.25$ the loss diverges, as predicted by the analysis.

</Solution>
`,
    }),
    problem(ctx, {
      edition: 2,
      stage: 'stage_2',
      index: 2,
      examDate: '2026-02-06',
      dateLabel: t('۱۷ بهمن ۱۴۰۴', '6 February 2026'),
      domain: 'ML',
      format: 'written',
      sortOrder: 240,
      title: t('سؤال ۲ — آنتروپی و بهرهٔ اطلاعاتی در درخت تصمیم', 'Problem 2 — Entropy and Information Gain in Decision Trees'),
      excerpt: t(
        'انتخاب ویژگی تقسیم در درخت تصمیم با محاسبهٔ آنتروپی و بهرهٔ اطلاعاتی.',
        'Choosing a split feature in a decision tree by computing entropy and information gain.',
      ),
      fa: md`
## صورت سؤال

مجموعه‌ای از ۱۰ نمونه شامل ۶ نمونهٔ مثبت و ۴ نمونهٔ منفی است. ویژگی دودویی $A$ داده‌ها را به دو گروه تقسیم می‌کند:

| شاخه | مثبت | منفی |
| --- | --- | --- |
| $A = 0$ | ۴ | ۰ |
| $A = 1$ | ۲ | ۴ |

1. آنتروپی گرهٔ ریشه را حساب کنید.
2. بهرهٔ اطلاعاتی تقسیم بر اساس $A$ را بیابید.
3. ویژگی دیگری به نام $B$ بهرهٔ اطلاعاتی ۰٫۱۲ دارد. الگوریتم ID3 کدام ویژگی را انتخاب می‌کند؟

<Hint>

$$
H(S) = -\sum_{c} p_c \log_2 p_c, \qquad
\mathrm{IG}(S, A) = H(S) - \sum_{v} \frac{\lvert S_v \rvert}{\lvert S \rvert} H(S_v)
$$

</Hint>

<Solution>

$H(S) = -0.6 \log_2 0.6 - 0.4 \log_2 0.4 \approx 0.971$.

شاخهٔ $A = 0$ خالص است و آنتروپی صفر دارد. برای شاخهٔ $A = 1$:

$$
H = -\tfrac{1}{3}\log_2 \tfrac{1}{3} - \tfrac{2}{3}\log_2 \tfrac{2}{3} \approx 0.918
$$

پس $\mathrm{IG} = 0.971 - 0.6 \times 0.918 \approx 0.420$. چون این مقدار از ۰٫۱۲ بیشتر است، ID3 ویژگی $A$ را برای تقسیم برمی‌گزیند.

</Solution>
`,
      en: md`
## Problem statement

A set of 10 samples contains 6 positive and 4 negative samples. A binary feature $A$ splits the data into two groups:

| Branch | Positive | Negative |
| --- | --- | --- |
| $A = 0$ | 4 | 0 |
| $A = 1$ | 2 | 4 |

1. Compute the entropy of the root node.
2. Compute the information gain of splitting on $A$.
3. Another feature $B$ has an information gain of 0.12. Which feature does ID3 choose?

<Hint>

$$
H(S) = -\sum_{c} p_c \log_2 p_c, \qquad
\mathrm{IG}(S, A) = H(S) - \sum_{v} \frac{\lvert S_v \rvert}{\lvert S \rvert} H(S_v)
$$

</Hint>

<Solution>

$H(S) = -0.6 \log_2 0.6 - 0.4 \log_2 0.4 \approx 0.971$.

The branch $A = 0$ is pure and has zero entropy. For $A = 1$:

$$
H = -\tfrac{1}{3}\log_2 \tfrac{1}{3} - \tfrac{2}{3}\log_2 \tfrac{2}{3} \approx 0.918
$$

So $\mathrm{IG} = 0.971 - 0.6 \times 0.918 \approx 0.420$. Since this exceeds 0.12, ID3 splits on $A$.

</Solution>
`,
    }),
    problem(ctx, {
      edition: 2,
      stage: 'stage_3',
      index: 1,
      examDate: '2026-07-24',
      dateLabel: t('۲ مرداد ۱۴۰۵', '24 July 2026'),
      domain: 'NLP',
      format: 'coding_notebook',
      featured: true,
      sortOrder: 250,
      title: t('سؤال ۱ — پیاده‌سازی توجه ضرب نقطه‌ای مقیاس‌شده', 'Problem 1 — Implementing Scaled Dot-Product Attention'),
      excerpt: t(
        'پیاده‌سازی سازوکار توجه در PyTorch، اعمال ماسک علّی و توجیه ضریب مقیاس‌گذاری.',
        'Implementing attention in PyTorch, applying a causal mask and justifying the scaling factor.',
      ),
      fa: md`
## صورت سؤال

سازوکار توجه در ترنسفورمرها به این صورت تعریف می‌شود:

$$
\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left( \frac{Q K^\top}{\sqrt{d_k}} \right) V
$$

که در آن $Q \in \mathbb{R}^{n \times d_k}$، $K \in \mathbb{R}^{m \times d_k}$ و $V \in \mathbb{R}^{m \times d_v}$ هستند.

1. تابع \`scaled_dot_product_attention\` را در PyTorch پیاده‌سازی کنید؛ این تابع باید ماسک اختیاری بپذیرد و هم خروجی و هم وزن‌های توجه را برگرداند.
2. ماسک علّی بسازید تا هر موقعیت فقط به موقعیت‌های پیش از خود و خودش توجه کند.
3. فرض کنید مؤلفه‌های $\mathbf{q}$ و $\mathbf{k}$ مستقل، با میانگین صفر و واریانس یک باشند. نشان دهید واریانس $\mathbf{q}^\top \mathbf{k}$ برابر $d_k$ است و توضیح دهید چرا بدون تقسیم بر $\sqrt{d_k}$ آموزش دشوار می‌شود.

~~~python
import math
import torch

def scaled_dot_product_attention(q, k, v, mask=None):
    """q: (..., n, d_k), k: (..., m, d_k), v: (..., m, d_v); mask: bool, True = keep."""
    # TODO
    raise NotImplementedError
~~~

<Hint title="ماسک">

پیش از softmax، به خانه‌های ماسک‌شده مقدار $-\infty$ بدهید تا وزن آن‌ها صفر شود. \`torch.tril\` برای ساخت ماسک علّی مفید است.

</Hint>

<Solution>

~~~python
def scaled_dot_product_attention(q, k, v, mask=None):
    d_k = q.size(-1)
    scores = q @ k.transpose(-2, -1) / math.sqrt(d_k)
    if mask is not None:
        scores = scores.masked_fill(~mask, float("-inf"))
    weights = torch.softmax(scores, dim=-1)
    return weights @ v, weights

n, d = 4, 8
x = torch.randn(n, d)
causal = torch.tril(torch.ones(n, n, dtype=torch.bool))
out, w = scaled_dot_product_attention(x, x, x, causal)
assert torch.allclose(w.sum(-1), torch.ones(n))
assert torch.all(w.triu(1) == 0)
~~~

برای بخش ۳: $\mathbf{q}^\top \mathbf{k} = \sum_{i=1}^{d_k} q_i k_i$ و هر جمله میانگین صفر و واریانس $\mathbb{E}[q_i^2]\,\mathbb{E}[k_i^2] = 1$ دارد؛ چون جمله‌ها مستقل‌اند، واریانس مجموع برابر $d_k$ است. با بزرگ شدن $d_k$ امتیازها بزرگ می‌شوند، softmax اشباع می‌شود و گرادیان‌ها تقریباً صفر می‌شوند. تقسیم بر $\sqrt{d_k}$ واریانس را به ۱ بازمی‌گرداند.

</Solution>
`,
      en: md`
## Problem statement

The attention mechanism in transformers is defined as:

$$
\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left( \frac{Q K^\top}{\sqrt{d_k}} \right) V
$$

where $Q \in \mathbb{R}^{n \times d_k}$, $K \in \mathbb{R}^{m \times d_k}$ and $V \in \mathbb{R}^{m \times d_v}$.

1. Implement \`scaled_dot_product_attention\` in PyTorch. It must accept an optional mask and return both the output and the attention weights.
2. Build a causal mask so that each position attends only to itself and earlier positions.
3. Assume the components of $\mathbf{q}$ and $\mathbf{k}$ are independent with zero mean and unit variance. Show that the variance of $\mathbf{q}^\top \mathbf{k}$ is $d_k$ and explain why training becomes difficult without dividing by $\sqrt{d_k}$.

~~~python
import math
import torch

def scaled_dot_product_attention(q, k, v, mask=None):
    """q: (..., n, d_k), k: (..., m, d_k), v: (..., m, d_v); mask: bool, True = keep."""
    # TODO
    raise NotImplementedError
~~~

<Hint title="Masking">

Before the softmax, set masked scores to $-\infty$ so their weights become zero. \`torch.tril\` helps to build a causal mask.

</Hint>

<Solution>

~~~python
def scaled_dot_product_attention(q, k, v, mask=None):
    d_k = q.size(-1)
    scores = q @ k.transpose(-2, -1) / math.sqrt(d_k)
    if mask is not None:
        scores = scores.masked_fill(~mask, float("-inf"))
    weights = torch.softmax(scores, dim=-1)
    return weights @ v, weights

n, d = 4, 8
x = torch.randn(n, d)
causal = torch.tril(torch.ones(n, n, dtype=torch.bool))
out, w = scaled_dot_product_attention(x, x, x, causal)
assert torch.allclose(w.sum(-1), torch.ones(n))
assert torch.all(w.triu(1) == 0)
~~~

For part 3: $\mathbf{q}^\top \mathbf{k} = \sum_{i=1}^{d_k} q_i k_i$ and every term has zero mean and variance $\mathbb{E}[q_i^2]\,\mathbb{E}[k_i^2] = 1$; the terms are independent, so the variance of the sum is $d_k$. For large $d_k$ the scores grow, the softmax saturates and its gradients vanish. Dividing by $\sqrt{d_k}$ restores unit variance.

</Solution>
`,
    }),
    problem(ctx, {
      edition: 2,
      stage: 'stage_3',
      index: 2,
      examDate: '2026-07-24',
      dateLabel: t('۲ مرداد ۱۴۰۵', '24 July 2026'),
      domain: 'CV',
      format: 'hybrid',
      sortOrder: 260,
      title: t('سؤال ۲ — ابعاد خروجی و پارامترهای شبکهٔ کانولوشنی', 'Problem 2 — Output Shapes and Parameters of a CNN'),
      excerpt: t(
        'محاسبهٔ ابعاد نگاشت‌های ویژگی و تعداد پارامترهای لایه‌های کانولوشنی و بررسی آن با PyTorch.',
        'Computing feature-map shapes and parameter counts of convolutional layers, verified with PyTorch.',
      ),
      fa: md`
## صورت سؤال

تصویری رنگی با ابعاد $3 \times 64 \times 64$ از لایه‌های زیر عبور می‌کند:

| لایه | مشخصات |
| --- | --- |
| Conv1 | ۱۶ فیلتر $5 \times 5$، گام ۱، لایه‌گذاری ۲ |
| MaxPool | پنجرهٔ $2 \times 2$، گام ۲ |
| Conv2 | ۳۲ فیلتر $3 \times 3$، گام ۲، لایه‌گذاری ۱ |

1. ابعاد خروجی هر لایه را بیابید.
2. تعداد پارامترهای آموزش‌پذیر Conv1 و Conv2 (با بایاس) را حساب کنید.
3. پاسخ خود را با PyTorch بررسی کنید.

<Hint>

$$
n_{\text{out}} = \left\lfloor \frac{n_{\text{in}} + 2p - k}{s} \right\rfloor + 1
$$

</Hint>

<Solution>

- Conv1: $\lfloor (64 + 4 - 5)/1 \rfloor + 1 = 64$، پس خروجی $16 \times 64 \times 64$ است.
- MaxPool: خروجی $16 \times 32 \times 32$.
- Conv2: $\lfloor (32 + 2 - 3)/2 \rfloor + 1 = 16$، پس خروجی $32 \times 16 \times 16$ است.

تعداد پارامترها: Conv1 برابر $16 \times (3 \cdot 5 \cdot 5 + 1) = 1216$ و Conv2 برابر $32 \times (16 \cdot 3 \cdot 3 + 1) = 4640$ است. لایهٔ MaxPool پارامتر ندارد.

~~~python
import torch
from torch import nn

net = nn.Sequential(
    nn.Conv2d(3, 16, kernel_size=5, stride=1, padding=2),
    nn.MaxPool2d(2),
    nn.Conv2d(16, 32, kernel_size=3, stride=2, padding=1),
)
print(net(torch.zeros(1, 3, 64, 64)).shape)          # torch.Size([1, 32, 16, 16])
print([sum(p.numel() for p in m.parameters()) for m in net])  # [1216, 0, 4640]
~~~

</Solution>
`,
      en: md`
## Problem statement

A colour image of shape $3 \times 64 \times 64$ passes through the following layers:

| Layer | Specification |
| --- | --- |
| Conv1 | 16 filters $5 \times 5$, stride 1, padding 2 |
| MaxPool | $2 \times 2$ window, stride 2 |
| Conv2 | 32 filters $3 \times 3$, stride 2, padding 1 |

1. Give the output shape of each layer.
2. Count the trainable parameters of Conv1 and Conv2 (including biases).
3. Verify your answer with PyTorch.

<Hint>

$$
n_{\text{out}} = \left\lfloor \frac{n_{\text{in}} + 2p - k}{s} \right\rfloor + 1
$$

</Hint>

<Solution>

- Conv1: $\lfloor (64 + 4 - 5)/1 \rfloor + 1 = 64$, so the output is $16 \times 64 \times 64$.
- MaxPool: the output is $16 \times 32 \times 32$.
- Conv2: $\lfloor (32 + 2 - 3)/2 \rfloor + 1 = 16$, so the output is $32 \times 16 \times 16$.

Parameters: Conv1 has $16 \times (3 \cdot 5 \cdot 5 + 1) = 1216$ and Conv2 has $32 \times (16 \cdot 3 \cdot 3 + 1) = 4640$. MaxPool has none.

~~~python
import torch
from torch import nn

net = nn.Sequential(
    nn.Conv2d(3, 16, kernel_size=5, stride=1, padding=2),
    nn.MaxPool2d(2),
    nn.Conv2d(16, 32, kernel_size=3, stride=2, padding=1),
)
print(net(torch.zeros(1, 3, 64, 64)).shape)          # torch.Size([1, 32, 16, 16])
print([sum(p.numel() for p in m.parameters()) for m in net])  # [1216, 0, 4640]
~~~

</Solution>
`,
    }),
    problem(ctx, {
      edition: 2,
      stage: 'team_selection',
      index: 1,
      examDate: '2026-08-07',
      dateLabel: t('۱۶ مرداد ۱۴۰۵', '7 August 2026'),
      domain: 'Tabular',
      format: 'coding_notebook',
      dataset: 'iroai-sample-dataset.csv',
      notebook: 'iroai-starter-notebook.ipynb',
      sortOrder: 270,
      title: t('سؤال ۱ — دسته‌بندی داده‌های جدولی و نشت داده', 'Problem 1 — Tabular Classification and Data Leakage'),
      excerpt: t(
        'آموزش و ارزیابی دسته‌بند روی دادگان جدولی، اعتبارسنجی متقابل و پرهیز از نشت داده در پیش‌پردازش.',
        'Training and evaluating a classifier on tabular data, cross-validation and avoiding leakage in preprocessing.',
      ),
      fa: md`
## صورت سؤال

دادگان پیوست شامل ۲۰۰ ردیف با سه ویژگی عددی (\`hours_practice\`، \`quiz_score\`، \`projects\`) و برچسب دودویی \`passed\` است.

1. یک دسته‌بند رگرسیون لجستیک آموزش دهید و دقت آن را با اعتبارسنجی متقابل ۵‌بخشی گزارش کنید.
2. یکی از داوطلبان پیش از تقسیم داده‌ها، همهٔ ویژگی‌ها را با میانگین و انحراف معیار کل داده استانداردسازی کرده است. توضیح دهید چرا این کار نوعی **نشت داده** است و راه درست را پیاده‌سازی کنید.
3. ماتریس درهم‌ریختگی را روی دادهٔ اعتبارسنجی رسم و تفسیر کنید.

${downloads('fa')}

<Hint>

از \`Pipeline\` در scikit-learn استفاده کنید تا استانداردسازی در هر بخش از اعتبارسنجی فقط روی دادهٔ آموزشی همان بخش برازش شود.

</Hint>

<Solution>

~~~python
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("iroai-sample-dataset.csv")
X, y = df[["hours_practice", "quiz_score", "projects"]], df["passed"]

model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
scores = cross_val_score(model, X, y, cv=5, scoring="accuracy")
print(f"accuracy = {scores.mean():.3f} ± {scores.std():.3f}")
~~~

استانداردسازی با آمارهٔ کل داده، اطلاعاتی از دادهٔ ارزیابی را وارد فرایند آموزش می‌کند و برآورد عملکرد را خوش‌بینانه می‌سازد. در \`Pipeline\`، میانگین و انحراف معیار در هر بخش فقط از دادهٔ آموزشی همان بخش محاسبه می‌شود.

</Solution>
`,
      en: md`
## Problem statement

The attached dataset has 200 rows with three numeric features (\`hours_practice\`, \`quiz_score\`, \`projects\`) and a binary label \`passed\`.

1. Train a logistic regression classifier and report its accuracy with 5-fold cross-validation.
2. A candidate standardised all features with the mean and standard deviation of the whole dataset before splitting. Explain why this is a form of **data leakage** and implement the correct approach.
3. Plot and interpret the confusion matrix on the validation data.

${downloads('en')}

<Hint>

Use a scikit-learn \`Pipeline\` so that, in every fold, scaling is fitted on that fold's training data only.

</Hint>

<Solution>

~~~python
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

df = pd.read_csv("iroai-sample-dataset.csv")
X, y = df[["hours_practice", "quiz_score", "projects"]], df["passed"]

model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
scores = cross_val_score(model, X, y, cv=5, scoring="accuracy")
print(f"accuracy = {scores.mean():.3f} ± {scores.std():.3f}")
~~~

Scaling with whole-dataset statistics lets information from the evaluation data leak into training and makes the performance estimate optimistic. Inside a \`Pipeline\`, the mean and standard deviation are computed from each fold's training data only.

</Solution>
`,
    }),
    problem(ctx, {
      edition: 3,
      stage: 'stage_1',
      index: 1,
      examDate: '2026-11-27',
      dateLabel: t('۶ آذر ۱۴۰۵', '27 November 2026'),
      domain: 'DL',
      format: 'written',
      featured: true,
      sortOrder: 310,
      title: t('سؤال ۱ — تابع هزینهٔ آنتروپی متقاطع و softmax', 'Problem 1 — Softmax and the Cross-Entropy Loss'),
      excerpt: t(
        'محاسبهٔ احتمال‌های softmax، هزینهٔ آنتروپی متقاطع و گرادیان آن نسبت به لوجیت‌ها.',
        'Computing softmax probabilities, the cross-entropy loss and its gradient with respect to the logits.',
      ),
      fa: md`
## صورت سؤال

یک شبکهٔ عصبی برای مسئله‌ای سه‌کلاسه، لوجیت‌های $\mathbf{z} = (2, 1, 0)$ را تولید کرده و برچسب درست کلاس نخست است. احتمال‌ها با تابع softmax به دست می‌آیند:

$$
\hat y_k = \frac{e^{z_k}}{\sum_{j=1}^{K} e^{z_j}}
$$

و هزینهٔ آنتروپی متقاطع برای برچسب یک‌داغ $\mathbf{y}$ چنین است:

$$
\mathcal{L}_{\mathrm{CE}}(\mathbf{y}, \hat{\mathbf{y}}) = -\sum_{k=1}^{K} y_k \log \hat y_k
$$

1. بردار $\hat{\mathbf{y}}$ و مقدار هزینه را با سه رقم اعشار حساب کنید.
2. نشان دهید $\frac{\partial \mathcal{L}}{\partial z_k} = \hat y_k - y_k$ و مقدار عددی گرادیان را بنویسید.
3. اگر همهٔ لوجیت‌ها را با عدد ثابت ۱۰ جمع کنیم، هزینه چه تغییری می‌کند؟

<Hint title="ساده‌سازی">

$\log \hat y_c = z_c - \log \sum_j e^{z_j}$ را بنویسید و سپس مشتق بگیرید.

</Hint>

<Solution>

$e^2 \approx 7.389$، $e^1 \approx 2.718$ و $e^0 = 1$؛ مجموع $11.107$ است. پس $\hat{\mathbf{y}} \approx (0.665, 0.245, 0.090)$ و

$$
\mathcal{L} = -\log 0.665 \approx 0.408
$$

با $\mathcal{L} = -z_c + \log \sum_j e^{z_j}$ داریم $\frac{\partial \mathcal{L}}{\partial z_k} = -[k = c] + \hat y_k$؛ یعنی گرادیان برابر $(-0.335, 0.245, 0.090)$ است.

افزودن عدد ثابت به همهٔ لوجیت‌ها، صورت و مخرج softmax را در $e^{10}$ ضرب می‌کند؛ بنابراین احتمال‌ها و هزینه **تغییر نمی‌کنند**. از همین ویژگی برای پایداری عددی (کم کردن بیشینهٔ لوجیت‌ها) استفاده می‌شود.

</Solution>
`,
      en: md`
## Problem statement

A neural network for a three-class problem outputs the logits $\mathbf{z} = (2, 1, 0)$ and the true label is the first class. Probabilities are given by the softmax:

$$
\hat y_k = \frac{e^{z_k}}{\sum_{j=1}^{K} e^{z_j}}
$$

and the cross-entropy loss for a one-hot label $\mathbf{y}$ is:

$$
\mathcal{L}_{\mathrm{CE}}(\mathbf{y}, \hat{\mathbf{y}}) = -\sum_{k=1}^{K} y_k \log \hat y_k
$$

1. Compute $\hat{\mathbf{y}}$ and the loss to three decimal places.
2. Show that $\frac{\partial \mathcal{L}}{\partial z_k} = \hat y_k - y_k$ and give the numeric gradient.
3. How does the loss change if we add the constant 10 to every logit?

<Hint title="Simplify first">

Write $\log \hat y_c = z_c - \log \sum_j e^{z_j}$ and then differentiate.

</Hint>

<Solution>

$e^2 \approx 7.389$, $e^1 \approx 2.718$ and $e^0 = 1$; the sum is $11.107$. Hence $\hat{\mathbf{y}} \approx (0.665, 0.245, 0.090)$ and

$$
\mathcal{L} = -\log 0.665 \approx 0.408
$$

From $\mathcal{L} = -z_c + \log \sum_j e^{z_j}$ we get $\frac{\partial \mathcal{L}}{\partial z_k} = -[k = c] + \hat y_k$, so the gradient is $(-0.335, 0.245, 0.090)$.

Adding a constant to all logits multiplies the numerator and denominator of the softmax by $e^{10}$, so the probabilities and the loss **do not change**. This is exactly why implementations subtract the maximum logit for numerical stability.

</Solution>
`,
    }),
    problem(ctx, {
      stage: 'practice',
      index: 1,
      domain: 'ML',
      format: 'written',
      sortOrder: 910,
      title: t('تمرین ۱ — یک تکرار از الگوریتم k-میانگین', 'Practice 1 — One Iteration of k-Means'),
      excerpt: t(
        'اجرای دستی الگوریتم k-میانگین روی داده‌های یک‌بعدی و محاسبهٔ مجموع مربعات درون‌خوشه‌ای.',
        'Running k-means by hand on one-dimensional data and computing the within-cluster sum of squares.',
      ),
      fa: md`
## صورت تمرین

نقاط یک‌بعدی $\{1, 2, 4, 7, 8, 9\}$ را با الگوریتم k-میانگین و $k = 2$ خوشه‌بندی کنید. مراکز اولیه $\mu_1 = 1$ و $\mu_2 = 9$ هستند.

1. تخصیص نقاط و مراکز جدید پس از نخستین تکرار را بیابید.
2. آیا الگوریتم در تکرار دوم متوقف می‌شود؟
3. مجموع مربعات درون‌خوشه‌ای نهایی را حساب کنید:

$$
J = \sum_{j=1}^{k} \sum_{x \in C_j} \lVert x - \mu_j \rVert^2
$$

<Hint>

هر نقطه به نزدیک‌ترین مرکز تعلق می‌گیرد؛ سپس هر مرکز، میانگین نقاط خوشهٔ خود می‌شود.

</Hint>

<Solution>

تخصیص: $C_1 = \{1, 2, 4\}$ و $C_2 = \{7, 8, 9\}$. مراکز جدید $\mu_1 = 7/3 \approx 2.33$ و $\mu_2 = 8$ هستند. در تکرار دوم تخصیص‌ها تغییر نمی‌کند، پس الگوریتم همگرا شده است.

$$
J = (1.78 + 0.11 + 2.78) + (1 + 0 + 1) \approx 6.67
$$

</Solution>
`,
      en: md`
## Exercise

Cluster the one-dimensional points $\{1, 2, 4, 7, 8, 9\}$ with k-means and $k = 2$. The initial centroids are $\mu_1 = 1$ and $\mu_2 = 9$.

1. Give the assignments and the new centroids after the first iteration.
2. Does the algorithm stop at the second iteration?
3. Compute the final within-cluster sum of squares:

$$
J = \sum_{j=1}^{k} \sum_{x \in C_j} \lVert x - \mu_j \rVert^2
$$

<Hint>

Each point joins its nearest centroid; then each centroid moves to the mean of its cluster.

</Hint>

<Solution>

Assignments: $C_1 = \{1, 2, 4\}$ and $C_2 = \{7, 8, 9\}$. The new centroids are $\mu_1 = 7/3 \approx 2.33$ and $\mu_2 = 8$. At the second iteration the assignments do not change, so the algorithm has converged.

$$
J = (1.78 + 0.11 + 2.78) + (1 + 0 + 1) \approx 6.67
$$

</Solution>
`,
    }),
    problem(ctx, {
      stage: 'practice',
      index: 2,
      domain: 'RL',
      format: 'written',
      sortOrder: 920,
      title: t('تمرین ۲ — ارزش حالت در یک فرایند تصمیم مارکوف ساده', 'Practice 2 — State Values in a Simple Markov Decision Process'),
      excerpt: t(
        'محاسبهٔ ارزش حالت‌ها با معادلهٔ بلمن برای یک سیاست ثابت و نقش ضریب تخفیف.',
        'Computing state values with the Bellman equation for a fixed policy and the role of the discount factor.',
      ),
      fa: md`
## صورت تمرین

عاملی در زنجیره‌ای از سه حالت $s_1 \to s_2 \to s_3$ همواره یک گام به جلو می‌رود. ورود به $s_3$ پاداش ۱۰ دارد و $s_3$ حالت پایانی است؛ سایر گام‌ها پاداش $-1$ دارند. ضریب تخفیف $\gamma = 0.9$ است.

1. معادلهٔ بلمن را برای ارزش حالت‌ها تحت این سیاست بنویسید:

$$
V(s) = \sum_{s'} P(s' \mid s) \left[ r(s, s') + \gamma V(s') \right]
$$

2. مقدار $V(s_1)$ و $V(s_2)$ را حساب کنید.
3. اگر $\gamma = 0$ باشد، ارزش $s_1$ چه می‌شود؟ تفسیر کنید.

<Solution>

$V(s_3) = 0$ و $V(s_2) = 10 + 0.9 \times 0 = 10$. سپس $V(s_1) = -1 + 0.9 \times 10 = 8$.

با $\gamma = 0$ عامل فقط پاداش فوری را می‌بیند، پس $V(s_1) = -1$؛ یعنی عامل «کوته‌بین» است و پاداش‌های آینده را نادیده می‌گیرد.

</Solution>
`,
      en: md`
## Exercise

An agent in a chain of three states $s_1 \to s_2 \to s_3$ always moves one step forward. Entering $s_3$ yields a reward of 10 and $s_3$ is terminal; other steps yield $-1$. The discount factor is $\gamma = 0.9$.

1. Write the Bellman equation for the state values under this policy:

$$
V(s) = \sum_{s'} P(s' \mid s) \left[ r(s, s') + \gamma V(s') \right]
$$

2. Compute $V(s_1)$ and $V(s_2)$.
3. What is the value of $s_1$ if $\gamma = 0$? Interpret the result.

<Solution>

$V(s_3) = 0$ and $V(s_2) = 10 + 0.9 \times 0 = 10$. Then $V(s_1) = -1 + 0.9 \times 10 = 8$.

With $\gamma = 0$ the agent only sees the immediate reward, so $V(s_1) = -1$: the agent is "myopic" and ignores future rewards.

</Solution>
`,
    }),
  ]
}
