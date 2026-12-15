import { createComponentRegistry, createPipeline, type MdxPipeline } from '@raasta/core'
import { MDX_PIPELINE_OPTIONS } from './options'
import { mdxComponents } from './registry'

export interface MdxIssue {
  line: number
  column: number
  message: string
  severity: 'error' | 'warning' | 'info'
  /** Raasta diagnostic code, e.g. `unknown-component`, `invalid-prop`. */
  code?: string
}

let pipeline: MdxPipeline | null = null

/** Validate MDX against the allowlisted registry. Returns an empty array when valid. */
export function validateMdxSource(source: string): MdxIssue[] {
  if (!source?.trim()) return []
  pipeline ??= createPipeline({ ...MDX_PIPELINE_OPTIONS, registry: createComponentRegistry(mdxComponents) })
  try {
    return pipeline.validate(source).map((d) => ({
      line: d.line,
      column: d.column,
      message: d.message,
      severity: d.severity,
      code: d.code,
    }))
  } catch (error) {
    return [{ line: 1, column: 1, message: `MDX could not be parsed: ${(error as Error).message}`, severity: 'error', code: 'mdx-syntax' }]
  }
}

/** Convenience for Payload `validate`: `true` or a single human-readable error string. */
export function mdxValidationMessage(source: string | null | undefined): true | string {
  const errors = validateMdxSource(source ?? '').filter((i) => i.severity === 'error')
  if (!errors.length) return true
  return errors.map((e) => `${e.line}:${e.column} ${e.message}`).join('\n')
}
