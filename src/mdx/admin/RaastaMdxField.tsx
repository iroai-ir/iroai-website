'use client'
import dynamic from 'next/dynamic'
import { useCallback } from 'react'
import {
  FieldDescription,
  FieldError,
  FieldLabel,
  RenderCustomComponent,
  fieldBaseClass,
  useField,
  useLocale,
  usePayloadAPI,
  useTheme,
  useTranslation,
  withCondition,
} from '@payloadcms/ui'
import { getTranslation } from '@payloadcms/translations'
import type { TextareaFieldClientComponent, Validate } from 'payload'
import { LOCALE_DIR, isLocale, type Locale } from '@/contracts/locales'
import { RADIUS_PRESETS } from '@/contracts/theme'
import { normalizeTheme } from '@/portal-kit/theme/themeToCss'

const RaastaEditorClient = dynamic(
  () => import('./RaastaEditorClient').then((m) => m.RaastaEditorClient),
  {
    ssr: false,
    loading: () => <div className="rst-pk-admin-field__loading" aria-busy="true" />,
  },
)

const RaastaMdxFieldComponent: TextareaFieldClientComponent = (props) => {
  const { field, path: pathFromProps, readOnly, validate } = props
  const { label, localized, required, admin } = field
  const { i18n } = useTranslation()
  const { theme } = useTheme()
  const [{ data: rawTheme }] = usePayloadAPI('/api/globals/theme-config', {
    initialParams: { depth: 0, select: { light: true, dark: true, radiusPreset: true } },
  })
  const portalTheme = normalizeTheme(rawTheme)
  const palette = portalTheme[theme === 'dark' ? 'dark' : 'light']
  const radius = RADIUS_PRESETS[portalTheme.radiusPreset]
  const previewStyle = {
    ...admin?.style,
    '--portal-accent': palette.accent,
    '--portal-accent-fg': palette.accentFg,
    '--portal-honor-gold': palette.honorGold,
    '--portal-national-green': palette.ceremonialGreen,
    '--portal-national-red': palette.ceremonialRed,
    '--portal-radius-xs': radius.xs,
    '--portal-radius-sm': radius.sm,
    '--portal-radius-md': radius.md,
    '--portal-radius-lg': radius.lg,
  }
  const payloadLocale = useLocale() as { code?: string; rtl?: boolean } | undefined

  const memoizedValidate = useCallback<Validate>(
    (value, options) =>
      typeof validate === 'function' ? validate(value, { ...options, required } as never) : true,
    [validate, required],
  )
  const { customComponents, disabled, path, setValue, showError, value } = useField<string>({
    potentiallyStalePath: pathFromProps,
    validate: memoizedValidate,
  })

  const contentLocale: Locale = isLocale(payloadLocale?.code) ? payloadLocale.code : 'fa'
  const dir =
    typeof payloadLocale?.rtl === 'boolean'
      ? payloadLocale.rtl
        ? 'rtl'
        : 'ltr'
      : LOCALE_DIR[contentLocale]
  const uiLocale: Locale = i18n?.language?.toLowerCase().startsWith('fa') ? 'fa' : 'en'
  const current = value ?? ''
  const isReadOnly = !!(readOnly || disabled)

  const onChange = useCallback(
    (next: string) => {
      if (next !== current) setValue(next)
    },
    [current, setValue],
  )

  const {
    AfterInput,
    BeforeInput,
    Description,
    Error: ErrorComponent,
    Label,
  } = customComponents ?? {}
  const className = [
    fieldBaseClass,
    'rst-pk-admin-field',
    admin?.className,
    showError && 'error',
    isReadOnly && 'read-only',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={className}
      data-testid="raasta-mdx-field"
      data-locale={contentLocale}
      data-dir={dir}
      data-theme-mode={theme}
      id={`field-${path.replace(/\./g, '__')}`}
      style={previewStyle}
    >
      <RenderCustomComponent
        CustomComponent={Label}
        Fallback={
          <FieldLabel label={label} localized={localized} path={path} required={required} />
        }
      />
      <div className={`${fieldBaseClass}__wrap`}>
        <RenderCustomComponent
          CustomComponent={ErrorComponent}
          Fallback={<FieldError path={path} showError={showError} />}
        />
        {BeforeInput}
        <RaastaEditorClient
          key={contentLocale}
          value={current}
          onChange={onChange}
          uiLocale={uiLocale}
          contentLocale={contentLocale}
          dir={dir}
          theme={theme === 'dark' ? 'dark' : 'light'}
          readOnly={isReadOnly}
          placeholder={admin?.placeholder ? getTranslation(admin.placeholder, i18n) : undefined}
          name={path}
        />
        {AfterInput}
        <RenderCustomComponent
          CustomComponent={Description}
          Fallback={<FieldDescription description={admin?.description} path={path} />}
        />
      </div>
    </div>
  )
}

export const RaastaMdxField = withCondition(RaastaMdxFieldComponent)
