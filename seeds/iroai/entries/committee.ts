import { both, t } from '../lib/l10n'
import type { EntrySeed } from './types'

interface CommitteeSpec {
  slug: string
  group: 'scientific_committee' | 'technical_committee' | 'collaborators'
  nameFa: string
  nameEn: string
  roleFa: string
  roleEn: string
  affiliationFa: string
  affiliationEn: string
  profileUrl?: string
  order: number
}

const MEMBERS: CommitteeSpec[] = [
  {
    slug: 'sci-chair',
    group: 'scientific_committee',
    nameFa: 'دکتر حمیدرضا ربیعی',
    nameEn: 'Dr. Hamidreza Rabiee',
    roleFa: 'رئیس کمیتهٔ علمی المپیاد هوش مصنوعی',
    roleEn: 'Chair, IrOAI Scientific Committee',
    affiliationFa: 'دانشگاه صنعتی شریف — دانشکدهٔ مهندسی کامپیوتر',
    affiliationEn: 'Sharif University of Technology — Dept. of Computer Engineering',
    order: 1,
  },
  {
    slug: 'sci-ml-lead',
    group: 'scientific_committee',
    nameFa: 'دکتر مریم امینی',
    nameEn: 'Dr. Maryam Amini',
    roleFa: 'عضو کمیتهٔ علمی و مسئول کارگروه یادگیری ماشین',
    roleEn: 'Scientific Committee — Machine Learning Track Lead',
    affiliationFa: 'دانشگاه تهران — دانشکدهٔ برق و کامپیوتر',
    affiliationEn: 'University of Tehran — School of ECE',
    order: 2,
  },
  {
    slug: 'sci-cv-lead',
    group: 'scientific_committee',
    nameFa: 'دکتر سهراب فرهمند',
    nameEn: 'Dr. Sohrab Farahmand',
    roleFa: 'عضو کمیتهٔ علمی و مسئول کارگروه بینایی ماشین',
    roleEn: 'Scientific Committee — Computer Vision Track Lead',
    affiliationFa: 'دانشگاه صنعتی امیرکبیر',
    affiliationEn: 'Amirkabir University of Technology',
    order: 3,
  },
  {
    slug: 'sci-nlp-lead',
    group: 'scientific_committee',
    nameFa: 'دکتر لیلا نادری',
    nameEn: 'Dr. Leila Naderi',
    roleFa: 'عضو کمیتهٔ علمی و مسئول کارگروه پردازش زبان و مبانی ریاضی',
    roleEn: 'Scientific Committee — NLP & Foundations Lead',
    affiliationFa: 'پژوهشگاه دانش‌های بنیادی (IPM)',
    affiliationEn: 'Institute for Research in Fundamental Sciences (IPM)',
    order: 4,
  },
  {
    slug: 'tech-infra-lead',
    group: 'technical_committee',
    nameFa: 'مهندس امیرحسین کریمی',
    nameEn: 'Amirhossein Karimi',
    roleFa: 'سرپرست زیرساخت داوری خودکار و محیط آزمایشگاه',
    roleEn: 'Technical Committee — Grading Infrastructure Lead',
    affiliationFa: 'باشگاه دانش‌پژوهان جوان — کارگروه فنی',
    affiliationEn: 'Young Scholars Club — Technical Operations',
    order: 5,
  },
  {
    slug: 'tech-bench-lead',
    group: 'technical_committee',
    nameFa: 'مهندس پارسا یزدانی',
    nameEn: 'Parsa Yazdani',
    roleFa: 'طراحی دفترچه‌های کد و دادگان استاندارد',
    roleEn: 'Technical Committee — Benchmark Datasets & Notebooks',
    affiliationFa: 'کمیتهٔ فنی المپیاد ملی هوش مصنوعی',
    affiliationEn: 'IrOAI Technical Committee',
    order: 6,
  },
  {
    slug: 'collab-ysc',
    group: 'collaborators',
    nameFa: 'باشگاه دانش‌پژوهان جوان',
    nameEn: 'Young Scholars Club (YSC)',
    roleFa: 'نهاد بالادستی و متولی برگزاری المپیادهای علمی کشور',
    roleEn: 'Governing Institution — National Scientific Olympiads',
    affiliationFa: 'وزارت آموزش و پرورش جمهوری اسلامی ایران',
    affiliationEn: 'Ministry of Education, Iran',
    profileUrl: 'https://ysc.sampad.gov.ir',
    order: 7,
  },
  {
    slug: 'collab-ioai',
    group: 'collaborators',
    nameFa: 'المپیاد بین‌المللی هوش مصنوعی (IOAI)',
    nameEn: 'International Olympiad in Artificial Intelligence (IOAI)',
    roleFa: 'نهاد بین‌المللی هم‌تراز سرفصل و رقابت جهانی',
    roleEn: 'International Competition & Syllabus Benchmark Body',
    affiliationFa: 'مرجع سرفصل و مسابقات سالانهٔ IOAI',
    affiliationEn: 'Annual International Olympiad in AI',
    profileUrl: 'https://ioai-official.org',
    order: 8,
  },
]

export function committeeEntries(): EntrySeed[] {
  return MEMBERS.map((m) => ({
    catalog: 'committee',
    slug: t(m.slug, m.slug),
    title: t(m.nameFa, m.nameEn),
    metadata: {
      group: m.group,
      academicTitle: both(m.roleFa, m.roleEn),
      affiliation: both(m.affiliationFa, m.affiliationEn),
      profileUrl: m.profileUrl ?? null,
    },
    sortOrder: m.order,
    publishedAt: '2026-09-01T08:00:00.000Z',
  }))
}
