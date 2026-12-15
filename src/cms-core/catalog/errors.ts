export interface MetadataError {
  field: string
  message: string
}

/** Serialize metadata errors as `name: message` lines (parsed by the admin field). */
export function formatMetadataErrors(errors: MetadataError[]): string {
  return errors.map((e) => `${e.field}: ${e.message}`).join('\n')
}

/** Inverse of `formatMetadataErrors`; lines that do not match are returned under `''`. */
export function parseMetadataErrors(message: string | null | undefined): Record<string, string> {
  const out: Record<string, string> = {}
  if (!message) return out
  for (const line of message.split('\n')) {
    const match = /^([a-z][a-zA-Z0-9_]*): (.+)$/.exec(line.trim())
    if (match) out[match[1]] ??= match[2]
    else if (line.trim()) out[''] = out[''] ? `${out['']} ${line.trim()}` : line.trim()
  }
  return out
}
