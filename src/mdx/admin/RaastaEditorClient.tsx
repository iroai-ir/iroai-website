'use client'
import '@fontsource/vazirmatn/400.css'
import '@fontsource/vazirmatn/700.css'
import { useMemo } from 'react'
import { RaastaEditor } from '@raasta/react'
import type { EditorController, LayoutConfig } from '@raasta/core'
import type { Locale } from '@/contracts/locales'
import { getAssetBridge } from '@/asset-bridge/client'
import { toRaastaAssetAdapter } from '@/asset-bridge/raasta'
import { KATEX_FONTS_URL, MDX_EDITOR_FEATURES } from '../options'
import { buildMdxComponents } from '../registry'
import '../components.css'
import './field.css'

const LAYOUT: Partial<LayoutConfig> = { minHeight: '18rem', maxHeight: '75vh', contentMaxWidth: '52rem' }

export interface RaastaEditorClientProps {
  value: string
  onChange(value: string, editor: EditorController): void
  uiLocale: Locale
  contentLocale: Locale
  dir: 'rtl' | 'ltr'
  theme: 'light' | 'dark'
  readOnly: boolean
  placeholder?: string
  name?: string
}

export function RaastaEditorClient({ value, onChange, uiLocale, contentLocale, dir, theme, readOnly, placeholder, name }: RaastaEditorClientProps) {
  const components = useMemo(() => buildMdxComponents({ contentLocale }), [contentLocale])
  const assets = useMemo(() => toRaastaAssetAdapter(getAssetBridge()), [])
  return (
    <RaastaEditor
      className="rst-pk-admin-editor"
      preset="cms"
      format="mdx"
      value={value}
      onChange={onChange}
      locale={uiLocale}
      uiDir={uiLocale === 'fa' ? 'rtl' : 'ltr'}
      contentLanguage={contentLocale}
      dir={dir}
      theme={theme}
      readOnly={readOnly}
      placeholder={placeholder}
      name={name}
      components={components}
      assets={assets}
      features={MDX_EDITOR_FEATURES}
      layout={LAYOUT}
      katexFontsUrl={KATEX_FONTS_URL}
    />
  )
}
