import type { StaticLabel, TextareaField } from 'payload'
import { textarea } from 'payload/shared'
import { validateMdxSource } from '@/mdx/validate'

export interface MdxFieldOptions {
  name: string
  label?: StaticLabel
  localized?: boolean
  required?: boolean
  admin?: TextareaField['admin']
}

export const RAASTA_FIELD_COMPONENT = '/mdx/admin/RaastaMdxField#RaastaMdxField'

/** MDX source stored as text and edited with the Raasta editor field. */
export function mdxField({ name, label, localized = false, required = false, admin }: MdxFieldOptions): TextareaField {
  return {
    name,
    type: 'textarea',
    label,
    localized,
    required,
    admin: { ...admin, components: { ...admin?.components, Field: RAASTA_FIELD_COMPONENT } },
    validate: (value, options) => {
      const base = textarea(value, options as Parameters<typeof textarea>[1])
      if (base !== true) return base
      if (typeof value !== 'string' || !value.trim()) return true
      try {
        const issue = validateMdxSource(value).find((i) => i.severity === 'error')
        return issue ? `MDX line ${issue.line}:${issue.column}: ${issue.message}` : true
      } catch (error) {
        return `MDX could not be validated: ${(error as Error).message}`
      }
    },
  }
}
