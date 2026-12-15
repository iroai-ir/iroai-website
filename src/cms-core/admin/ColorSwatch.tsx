'use client'
import { useFormFields } from '@payloadcms/ui'

const HEX = /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/

/** Live color preview rendered after a hex color text input. */
export const ColorSwatch = ({ path }: { path?: string }) => {
  const value = useFormFields(([fields]) => (path ? fields?.[path]?.value : undefined))
  const color = typeof value === 'string' && HEX.test(value) ? value : 'transparent'
  return <span className="cms-swatch" aria-hidden="true" style={{ backgroundColor: color }} />
}
