# IA benchmark findings (Phase 0)

Inspected for information architecture only. Styling is discarded.

## ioai-official.org (International Olympiad in AI)

- Navigation: About (Regulations, Official Statement, Academic Bodies: International Scientific
  Committee, Technical Committee), Education Hub (How to Prepare, Educational Resources, Syllabus PDF),
  current edition (Timeline, Registration, Call for Tasks, Syllabus), Editions, News.
- Syllabus: three categories with definitions. "Theory (How it works)", "Practice (What it does, when to
  use it, and how to implement it)", "Both" (topics needing theoretical principles and practical
  application). Per-topic tags live in the syllabus PDF.
- Per-edition sections: Schedule/Timeline, Contest Rules (page or PDF), Tasks, Participating teams,
  Results, Photos. Past tasks are published in a GitHub organisation.
- Official statements are separate from news (e.g. statement on independent bootcamps and paid
  activities).

Applied: `resources.track` = theory/practice/both, `SyllabusMatrix` component, `editions` catalog with
rules PDF + timeline, `news` taxonomy with "Official Notice" and "Call for Tasks".

## opedia.ir (Iranian Computer Olympiad encyclopedia)

- The national competition pages cover three rounds, summer camp, team selection and team preparation.
- Each stage describes its purpose, timing, eligibility, format, topics, results, appeals and resources.
- Problems are organized by stage and edition with Solar Hijri dates, question sheets and solution PDFs.
- Breadcrumbs preserve the archive, stage, edition and problem number. Each problem links to its neighbors.
- Medal tables group recipients by award and year. International results include hosts, participation, medals, rankings and notes.
- The family guide addresses fairness, setbacks and pressure.

Applied: `problems.stage` select, table layout grouped by stage/edition with dates, breadcrumbs, prev/next,
`Hint`/`Solution`, `honors` catalog (`scope` national/ioai), parents & teachers page.

## aiolympiad.github.io (current IrOAI site) — resources to migrate verbatim

Base URL: `https://aiolympiad.github.io`. Titles are verbatim (original spelling kept).

### Probability and Statistics
- Logic — /resources/probability-statistics/01Logic.pdf
- Set Theory Part 1 — /resources/probability-statistics/02Set%20Theory%20Part%201.pdf
- Probability Part 1 — /resources/probability-statistics/03Probability%20Part%201.pdf
- Probability Part 2 — /resources/probability-statistics/03Probability%20Part%202.pdf
- Descriptive Statistics — /resources/probability-statistics/04Descriptive%20Statistics.pdf
- Statistical Inference — /resources/probability-statistics/05Statistical%20Inference.pdf
- Calculus — /resources/probability-statistics/06Calculus.pdf
- Set Theory Part 2 — /resources/probability-statistics/07Set%20Theory%20Part%202.pdf
- Combinatories — /resources/probability-statistics/08Combinatories.pdf
- Probablity Part 3 — /resources/probability-statistics/09Probablity%20Part%203.pdf
- Discrete random variables — /resources/probability-statistics/10Discrete%20random%20variables.pdf
- Continuous random variables — /resources/probability-statistics/11Continuous%20random%20variables.pdf
- Problems — /resources/probability-statistics/12Problems.pdf

### Linear Algebra
- Vectors — /resources/linear-algebra/01Vectors.pdf
- Matrix — /resources/linear-algebra/02Matrix.pdf
- Linear Transformation — /resources/linear-algebra/03Linear%20Transformation.pdf

### Machine Learning
- Introduction — /resources/machine-learning/01Introduction.pdf
- Evaluation — /resources/machine-learning/02Evaluation.pdf
- Decision Tree — /resources/machine-learning/03Decision%20Tree.pdf
- Classification — /resources/machine-learning/04Classification.pdf
- Regression — /resources/machine-learning/05Regression.pdf
- Ensemble Learning — /resources/machine-learning/06Ensemble%20Learning.pdf
- Instance Based Learning — /resources/machine-learning/07Instance%20Based%20Learning.pdf
- Clustreing — /resources/machine-learning/08Clustreing.pdf
- Dimension reduction — /resources/machine-learning/09Dimension%20reduction.pdf

### Other sections

Competition guidelines, additional learning materials, previous problems and FAQ were placeholders without URLs.
The source site highlighted recognition, community, learning and global impact. It supplied no contact details, stages or news.
