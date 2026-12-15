const STRINGS = {
  managerLink: { en: 'Asset Manager (S3)', fa: 'مدیریت فایل‌ها (S3)' },
  managerTitle: { en: 'Object Storage & Asset Manager', fa: 'مدیریت فایل‌ها و فضای ابری S3' },
  managerDescription: {
    en: 'Browse folders, upload files, manage access and revoke share links.',
    fa: 'پوشه‌ها را مرور کنید، فایل بارگذاری کنید، دسترسی‌ها را مدیریت و پیوندهای اشتراک‌گذاری را لغو کنید.',
  },
  pickTitle: { en: 'Select asset', fa: 'انتخاب فایل' },
  pickImage: { en: 'Select image', fa: 'انتخاب تصویر' },
  search: { en: 'Search by name, title or alt text', fa: 'جست‌وجو در نام، عنوان یا متن جایگزین' },
  all: { en: 'All', fa: 'همه' },
  images: { en: 'Images', fa: 'تصاویر' },
  files: { en: 'Documents', fa: 'اسناد' },
  upload: { en: 'Upload', fa: 'بارگذاری' },
  uploading: { en: 'Uploading…', fa: 'در حال بارگذاری…' },
  cancel: { en: 'Cancel', fa: 'انصراف' },
  close: { en: 'Close', fa: 'بستن' },
  select: { en: 'Select', fa: 'انتخاب' },
  selected: { en: 'selected', fa: 'انتخاب‌شده' },
  loadMore: { en: 'Load more', fa: 'موارد بیشتر' },
  loading: { en: 'Loading…', fa: 'در حال بارگذاری…' },
  empty: { en: 'No assets found.', fa: 'فایلی پیدا نشد.' },
  pick: { en: 'Choose', fa: 'انتخاب' },
  clear: { en: 'Clear', fa: 'حذف' },
  open: { en: 'Open', fa: 'باز کردن' },
  alt: { en: 'Alt text', fa: 'متن جایگزین' },
  altHint: { en: 'Describe the image for screen readers.', fa: 'تصویر را برای صفحه‌خوان‌ها توصیف کنید.' },
  noAsset: { en: 'No file selected.', fa: 'فایلی انتخاب نشده است.' },
  abort: { en: 'Stop', fa: 'توقف' },
} as const

export type AssetStringKey = keyof typeof STRINGS
export type UiLocale = 'fa' | 'en'

export function assetT(key: AssetStringKey, locale: UiLocale): string {
  return STRINGS[key][locale]
}

export function toUiLocale(language: string | null | undefined): UiLocale {
  return language?.toLowerCase().startsWith('fa') ? 'fa' : 'en'
}

export function documentUiLocale(): UiLocale {
  return typeof document === 'undefined' ? 'en' : toUiLocale(document.documentElement.lang)
}
