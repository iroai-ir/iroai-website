const dictionaries = {
  en: {
    selectCatalog: 'Select a catalog to edit its metadata fields.',
    noFields: 'This catalog defines no metadata fields.',
    loadFailed: 'Could not load the catalog definition.',
    choose: 'Choose…',
    pickAsset: 'Choose file',
    replaceAsset: 'Replace',
    clear: 'Clear',
    yes: 'Yes',
    noTerms: 'This catalog defines no taxonomy terms.',
    unknownTerm: 'Not defined in this catalog',
    persian: 'Persian',
    english: 'English',
  },
  fa: {
    selectCatalog: 'برای ویرایش فیلدهای فراداده، ابتدا یک فهرست انتخاب کنید.',
    noFields: 'این فهرست فیلد فراداده‌ای ندارد.',
    loadFailed: 'بارگیری تعریف فهرست ممکن نشد.',
    choose: 'انتخاب کنید…',
    pickAsset: 'انتخاب پرونده',
    replaceAsset: 'جایگزینی',
    clear: 'پاک کردن',
    yes: 'بله',
    noTerms: 'این فهرست دسته‌بندی ندارد.',
    unknownTerm: 'در این فهرست تعریف نشده است',
    persian: 'فارسی',
    english: 'انگلیسی',
  },
} as const

export type AdminStrings = { [K in keyof (typeof dictionaries)['en']]: string }

export function adminStrings(language: string | undefined): AdminStrings {
  return language === 'fa' ? dictionaries.fa : dictionaries.en
}
