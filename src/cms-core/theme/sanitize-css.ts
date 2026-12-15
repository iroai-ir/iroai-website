const MAX_LENGTH = 20_000

const BLOCKED: RegExp[] = [
  /@import\b[^;]*;?/gi,
  /@charset\b[^;]*;?/gi,
  /@namespace\b[^;]*;?/gi,
  /expression\s*\(/gi,
  /javascript\s*:/gi,
  /vbscript\s*:/gi,
  /-moz-binding\s*:/gi,
  /behavior\s*:/gi,
  /url\s*\(\s*(['"]?)\s*(?!(?:\/(?!\/)|data:image\/(?:png|gif|jpe?g|webp|svg\+xml)[;,]))[^)]*\)/gi,
]

/** Sanitize admin-supplied custom CSS before injecting it into a <style> element. Only same-origin
 * relative URLs and inline raster/SVG data images are kept. */
export function sanitizeCustomCss(input: string | null | undefined): string {
  if (!input) return ''
  let css = input.slice(0, MAX_LENGTH)
  css = css.replace(/<\/?\s*style/gi, '').replace(/<!--|-->/g, '').replace(/[<>]/g, '')
  for (const re of BLOCKED) css = css.replace(re, '')
  return css.trim()
}
