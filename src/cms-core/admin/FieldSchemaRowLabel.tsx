'use client'
import { useRowLabel } from '@payloadcms/ui'

/** Row label for `catalogs.fieldSchema`: "label (name · type)". */
export const FieldSchemaRowLabel = () => {
  const { data, rowNumber } = useRowLabel<{ name?: string; label?: string; type?: string; required?: boolean }>()
  const index = String((rowNumber ?? 0) + 1).padStart(2, '0')
  if (!data?.name) return <span>{index}</span>
  return (
    <span>
      {index} · {data.label || data.name}{' '}
      <code dir="ltr" style={{ opacity: 0.7 }}>
        {data.name} · {data.type}
        {data.required ? ' *' : ''}
      </code>
    </span>
  )
}
