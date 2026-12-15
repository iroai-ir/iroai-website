const ch = (code: number) => String.fromCharCode(code)
const range = (from: number, to: number) => `${ch(from)}-${ch(to)}`

const PERSIAN_DIGIT_RE = new RegExp(`[${range(0x06f0, 0x06f9)}]`, 'g')
const ARABIC_DIGIT_RE = new RegExp(`[${range(0x0660, 0x0669)}]`, 'g')
const ARABIC_YEH_RE = new RegExp(`[${ch(0x064a)}${ch(0x0649)}]`, 'g')
const ARABIC_KAF_RE = new RegExp(ch(0x0643), 'g')
const TEH_MARBUTA_RE = new RegExp(ch(0x0629), 'g')
/** Arabic harakat, superscript alef and tatweel. */
const DIACRITICS_RE = new RegExp(`[${range(0x064b, 0x065f)}${ch(0x0670)}${ch(0x0640)}]`, 'g')
const LATIN_COMBINING_RE = new RegExp(`[${range(0x0300, 0x036f)}]`, 'g')
/** Allowed: latin, digits and the Arabic-script letters used in Persian. */
const DISALLOWED_RE = new RegExp(
  `[^a-z0-9${range(0x0621, 0x063a)}${range(0x0641, 0x064a)}${[0x067e, 0x0686, 0x0698, 0x06a9, 0x06af, 0x06c0, 0x06cc]
    .map(ch)
    .join('')}]+`,
  'g',
)

/** Normalize a URL slug: lowercase latin letters, digits and hyphens. Persian letters are kept
 * (Arabic variants are mapped to Persian forms), digits are converted to ASCII, and whitespace,
 * ZWNJ and other separators become single hyphens. */
export function slugify(input: string | null | undefined): string {
  if (!input) return ''
  return input
    .normalize('NFKC')
    .toLowerCase()
    .replace(PERSIAN_DIGIT_RE, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(ARABIC_DIGIT_RE, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(ARABIC_YEH_RE, ch(0x06cc))
    .replace(ARABIC_KAF_RE, ch(0x06a9))
    .replace(TEH_MARBUTA_RE, ch(0x0647))
    .replace(DIACRITICS_RE, '')
    .normalize('NFD')
    .replace(LATIN_COMBINING_RE, '')
    .normalize('NFC')
    .replace(DISALLOWED_RE, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function isNormalizedSlug(value: string): boolean {
  return value.length > 0 && slugify(value) === value
}
