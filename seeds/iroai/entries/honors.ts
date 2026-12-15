import { both, t } from '../lib/l10n'
import type { EntrySeed } from './types'

interface HonorSpec {
  slug: string
  scope: 'national' | 'ioai'
  editionNumber: number
  year: string
  medal: 'gold' | 'silver' | 'bronze' | 'honorable'
  nameFa: string
  nameEn: string
  affiliationFa: string
  affiliationEn: string
  order: number
}

const HONORS: HonorSpec[] = [
  // Edition 2 National Medalists (1405 / 2026)
  {
    slug: 'ed2-nat-1',
    scope: 'national',
    editionNumber: 2,
    year: '1405 / 2026',
    medal: 'gold',
    nameFa: 'آرمان محمدی',
    nameEn: 'Arman Mohammadi',
    affiliationFa: 'تهران — دبیرستان علامه حلی ۱',
    affiliationEn: 'Tehran — Allameh Helli 1 High School',
    order: 1,
  },
  {
    slug: 'ed2-nat-2',
    scope: 'national',
    editionNumber: 2,
    year: '1405 / 2026',
    medal: 'gold',
    nameFa: 'سارا کاظمی',
    nameEn: 'Sara Kazemi',
    affiliationFa: 'اصفهان — دبیرستان فرزانگان ۱',
    affiliationEn: 'Isfahan — Farzanegan 1 High School',
    order: 2,
  },
  {
    slug: 'ed2-nat-3',
    scope: 'national',
    editionNumber: 2,
    year: '1405 / 2026',
    medal: 'silver',
    nameFa: 'کیانوش رضایی',
    nameEn: 'Kianoush Rezaei',
    affiliationFa: 'خراسان رضوی — دبیرستان شهید هاشمی‌نژاد',
    affiliationEn: 'Razavi Khorasan — Hasheminejad High School',
    order: 3,
  },
  {
    slug: 'ed2-nat-4',
    scope: 'national',
    editionNumber: 2,
    year: '1405 / 2026',
    medal: 'silver',
    nameFa: 'نگار فرهادی',
    nameEn: 'Negar Farhadi',
    affiliationFa: 'فارس — دبیرستان فرزانگان شیراز',
    affiliationEn: 'Fars — Farzanegan Shiraz High School',
    order: 4,
  },
  {
    slug: 'ed2-nat-5',
    scope: 'national',
    editionNumber: 2,
    year: '1405 / 2026',
    medal: 'bronze',
    nameFa: 'پویا شریفی',
    nameEn: 'Pouya Sharifi',
    affiliationFa: 'آذربایجان شرقی — دبیرستان شهید مدنی تبریز',
    affiliationEn: 'East Azerbaijan — Shahid Madani Tabriz',
    order: 5,
  },
  {
    slug: 'ed2-nat-6',
    scope: 'national',
    editionNumber: 2,
    year: '1405 / 2026',
    medal: 'honorable',
    nameFa: 'هستی مرادی',
    nameEn: 'Hasti Moradi',
    affiliationFa: 'البرز — دبیرستان فرزانگان کرج',
    affiliationEn: 'Alborz — Farzanegan Karaj High School',
    order: 6,
  },
  // IOAI 2026 International Delegation (Edition 2)
  {
    slug: 'ed2-ioai-1',
    scope: 'ioai',
    editionNumber: 2,
    year: '2026 (IOAI)',
    medal: 'gold',
    nameFa: 'تیم ملی ایران — آرمان محمدی (IOAI 2026)',
    nameEn: 'Team Iran — Arman Mohammadi (IOAI 2026)',
    affiliationFa: 'مسابقات بین‌المللی هوش مصنوعی — تیم ایران',
    affiliationEn: 'International Olympiad in AI — Team Iran',
    order: 7,
  },
  {
    slug: 'ed2-ioai-2',
    scope: 'ioai',
    editionNumber: 2,
    year: '2026 (IOAI)',
    medal: 'silver',
    nameFa: 'تیم ملی ایران — سارا کاظمی (IOAI 2026)',
    nameEn: 'Team Iran — Sara Kazemi (IOAI 2026)',
    affiliationFa: 'مسابقات بین‌المللی هوش مصنوعی — تیم ایران',
    affiliationEn: 'International Olympiad in AI — Team Iran',
    order: 8,
  },
  // Edition 1 National & IOAI (1404 / 2025)
  {
    slug: 'ed1-nat-1',
    scope: 'national',
    editionNumber: 1,
    year: '1404 / 2025',
    medal: 'gold',
    nameFa: 'دانیال قاسمی',
    nameEn: 'Danial Ghasemi',
    affiliationFa: 'تهران — دبیرستان انرژی اتمی',
    affiliationEn: 'Tehran — Atomic Energy High School',
    order: 9,
  },
  {
    slug: 'ed1-nat-2',
    scope: 'national',
    editionNumber: 1,
    year: '1404 / 2025',
    medal: 'silver',
    nameFa: 'مهسا توکلی',
    nameEn: 'Mahsa Tavakoli',
    affiliationFa: 'مازندران — دبیرستان فرزانگان ساری',
    affiliationEn: 'Mazandaran — Farzanegan Sari High School',
    order: 10,
  },
  {
    slug: 'ed1-ioai-1',
    scope: 'ioai',
    editionNumber: 1,
    year: '2025 (IOAI)',
    medal: 'silver',
    nameFa: 'تیم ملی ایران — دانیال قاسمی (IOAI 2025)',
    nameEn: 'Team Iran — Danial Ghasemi (IOAI 2025)',
    affiliationFa: 'مسابقات بین‌المللی هوش مصنوعی — دورهٔ دوم جهانی',
    affiliationEn: 'International Olympiad in AI — 2025 Delegation',
    order: 11,
  },
  {
    slug: 'ed1-ioai-2',
    scope: 'ioai',
    editionNumber: 1,
    year: '2025 (IOAI)',
    medal: 'bronze',
    nameFa: 'تیم ملی ایران — مهسا توکلی (IOAI 2025)',
    nameEn: 'Team Iran — Mahsa Tavakoli (IOAI 2025)',
    affiliationFa: 'مسابقات بین‌المللی هوش مصنوعی — دورهٔ دوم جهانی',
    affiliationEn: 'International Olympiad in AI — 2025 Delegation',
    order: 12,
  },
]

export function honorEntries(): EntrySeed[] {
  return HONORS.map((h) => ({
    catalog: 'honors',
    slug: t(h.slug, h.slug),
    title: t(h.nameFa, h.nameEn),
    metadata: {
      scope: h.scope,
      editionNumber: h.editionNumber,
      year: h.year,
      medal: h.medal,
      studentName: both(h.nameFa, h.nameEn),
      affiliation: both(h.affiliationFa, h.affiliationEn),
    },
    sortOrder: h.order,
    publishedAt: '2026-08-25T08:00:00.000Z',
  }))
}
