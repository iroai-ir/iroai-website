/**
 * Template tag for MDX bodies: raw strings (LaTeX backslashes survive) where lines starting with
 * `~~~` become backtick code fences, so fenced code can be written inside template literals.
 */
export function md(strings: TemplateStringsArray, ...values: unknown[]): string {
  return String.raw(strings, ...values)
    .replace(/^~~~/gm, '```')
    .trim()
}

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹'

/** Converts ASCII digits to Persian digits (prose only). */
export function faDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]!)
}
