import type { FieldHook, StaticLabel, TextField } from 'payload'
import { slugify } from './slugify'

export interface SlugFieldOptions {
  name?: string
  /** Sibling field used to generate the slug when empty. */
  from?: string
  label?: StaticLabel
  localized?: boolean
  required?: boolean
}

const formatSlug =
  (from: string): FieldHook =>
  ({ value, siblingData, originalDoc }) => {
    if (typeof value === 'string' && value.trim()) return slugify(value)
    const source = siblingData?.[from] ?? (originalDoc as Record<string, unknown> | undefined)?.[from]
    return typeof source === 'string' && source.trim() ? slugify(source) : value
  }

/** Localized URL slug normalized by `slugify`, generated from the title when left empty. */
export function slugField({
  name = 'slug',
  from = 'title',
  label = { en: 'Slug', fa: 'نامک' },
  localized = true,
  required = true,
}: SlugFieldOptions = {}): TextField {
  return {
    name,
    type: 'text',
    label,
    localized,
    required,
    index: true,
    admin: {
      position: 'sidebar',
      description: {
        en: 'URL segment. Generated from the title when empty; lowercase latin, digits, Persian letters and hyphens.',
        fa: 'بخش نشانی. اگر خالی بماند از عنوان ساخته می‌شود.',
      },
    },
    hooks: { beforeValidate: [formatSlug(from)] },
  }
}
