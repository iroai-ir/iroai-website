import type { Locale } from '@/contracts/locales'

export type Bilingual = Record<Locale, string>

/** Strings rendered inside MDX component output (portal + editor preview). */
export const MDX_STRINGS = {
  hint: { en: 'Hint', fa: 'راهنمایی' },
  solution: { en: 'Solution', fa: 'پاسخ تشریحی' },
  calloutInfo: { en: 'Note', fa: 'توجه' },
  calloutNotice: { en: 'Notice', fa: 'اطلاعیه' },
  calloutWarning: { en: 'Warning', fa: 'هشدار' },
  calloutOfficial: { en: 'Official statement', fa: 'بیانیه رسمی' },
  difficulty: { en: 'Difficulty', fa: 'دشواری' },
  domain: { en: 'Domain', fa: 'حوزه' },
  year: { en: 'Year', fa: 'سال' },
  stage: { en: 'Stage', fa: 'مرحله' },
  edition: { en: 'Edition', fa: 'دوره' },
  date: { en: 'Date', fa: 'تاریخ' },
  format: { en: 'Format', fa: 'قالب' },
  size: { en: 'Size', fa: 'حجم' },
  dataset: { en: 'Dataset', fa: 'مجموعه‌داده' },
  notebook: { en: 'Starter notebook', fa: 'نوت‌بوک آغازین' },
  download: { en: 'Download', fa: 'دریافت' },
  openPdf: { en: 'Open PDF', fa: 'مشاهدهٔ PDF' },
  document: { en: 'Document', fa: 'سند' },
  syllabus: { en: 'Syllabus', fa: 'سرفصل‌ها' },
  easy: { en: 'Easy', fa: 'آسان' },
  medium: { en: 'Medium', fa: 'متوسط' },
  hard: { en: 'Hard', fa: 'دشوار' },
  written: { en: 'Written', fa: 'تشریحی' },
  coding_notebook: { en: 'Coding notebook', fa: 'نوت‌بوک برنامه‌نویسی' },
  hybrid: { en: 'Hybrid', fa: 'ترکیبی' },
  theory: { en: 'Theory', fa: 'نظری' },
  practice: { en: 'Practice', fa: 'عملی' },
  both: { en: 'Both', fa: 'هر دو' },
  neutral: { en: 'Label', fa: 'برچسب' },
  gold: { en: 'Gold', fa: 'طلا' },
  silver: { en: 'Silver', fa: 'نقره' },
  bronze: { en: 'Bronze', fa: 'برنز' },
  honorable: { en: 'Honorable mention', fa: 'دیپلم افتخار' },
  official: { en: 'Official', fa: 'رسمی' },
  tab: { en: 'Tab', fa: 'زبانه' },
  copy: { en: 'Copy', fa: 'کپی' },
  copied: { en: 'Copied', fa: 'کپی شد' },
  copyFailed: { en: 'Copy failed', fa: 'کپی نشد' },
  tabs: { en: 'Tabs', fa: 'زبانه‌ها' },
} satisfies Record<string, Bilingual>

export type MdxStringKey = keyof typeof MDX_STRINGS

export function mdxT(key: MdxStringKey, locale: Locale): string {
  return MDX_STRINGS[key][locale] ?? MDX_STRINGS[key].en
}
