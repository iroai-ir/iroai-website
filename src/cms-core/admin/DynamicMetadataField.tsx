'use client'
import {
  FieldLabel,
  ShimmerEffect,
  useField,
  useFormFields,
  useLocale,
  useTranslation,
} from '@payloadcms/ui'
import type { JSONFieldClientComponent } from 'payload'
import { useCallback, useMemo, type ReactNode } from 'react'
import { getAssetBridge } from '@/asset-bridge/client'
import { isAssetRef, type AssetRef } from '@/contracts/asset'
import type { CatalogFieldDef } from '@/contracts/catalog'
import { parseMetadataErrors } from '../catalog/errors'
import { adminStrings, type AdminStrings } from './i18n'
import { catalogIdFrom, useCatalog } from './useCatalog'
import './dynamic-fields.css'

type Metadata = Record<string, unknown>

interface InputProps {
  def: CatalogFieldDef
  value: unknown
  disabled: boolean
  strings: AdminStrings
  onChange: (value: unknown) => void
}

const textValue = (value: unknown) => (typeof value === 'string' || typeof value === 'number' ? String(value) : '')

function LocalizedTextInput({ def, value, disabled, strings, onChange }: InputProps) {
  const current = value && typeof value === 'object' ? (value as Record<string, string>) : typeof value === 'string' ? { fa: value } : {}
  const update = (locale: 'fa' | 'en', next: string) => {
    const merged = { ...current, [locale]: next }
    if (!next) delete merged[locale]
    onChange(Object.keys(merged).length ? merged : undefined)
  }
  return (
    <div className="cms-dyn__pair">
      {(['fa', 'en'] as const).map((locale) => (
        <label key={locale} className="cms-dyn__pair-item">
          <span className="cms-dyn__lang">{locale === 'fa' ? strings.persian : strings.english}</span>
          <input
            className="cms-dyn__input"
            type="text"
            dir={locale === 'fa' ? 'rtl' : 'ltr'}
            lang={locale}
            data-testid={`meta-${def.name}-${locale}`}
            name={`metadata.${def.name}.${locale}`}
            value={current[locale] ?? ''}
            disabled={disabled}
            onChange={(e) => update(locale, e.target.value)}
          />
        </label>
      ))}
    </div>
  )
}

function AssetInput({ def, value, disabled, strings, onChange }: InputProps) {
  const ref = isAssetRef(value) ? (value as AssetRef) : null
  const pick = async () => {
    const picked = await getAssetBridge().openPicker({ kind: 'any', multiple: false, title: def.label })
    if (picked && picked[0]) onChange(picked[0])
  }
  return (
    <div className="cms-dyn__asset">
      {ref ? (
        <a className="cms-dyn__asset-name" href={getAssetBridge().resolveUrl(ref)} target="_blank" rel="noreferrer" dir="ltr">
          {ref.title || ref.name || ref.url}
        </a>
      ) : null}
      <button type="button" className="cms-dyn__button" data-testid={`meta-${def.name}`} disabled={disabled} onClick={pick}>
        {ref ? strings.replaceAsset : strings.pickAsset}
      </button>
      {ref ? (
        <button
          type="button"
          className="cms-dyn__button cms-dyn__button--ghost"
          data-testid={`meta-${def.name}-clear`}
          disabled={disabled}
          onClick={() => onChange(undefined)}
        >
          {strings.clear}
        </button>
      ) : null}
    </div>
  )
}

function FieldInput(props: InputProps): ReactNode {
  const { def, value, disabled, strings, onChange } = props
  const common = {
    id: `meta-input-${def.name}`,
    name: `metadata.${def.name}`,
    'data-testid': `meta-${def.name}`,
    disabled,
  }
  switch (def.type) {
    case 'localized_text':
      return <LocalizedTextInput {...props} />
    case 'asset':
      return <AssetInput {...props} />
    case 'boolean':
      return (
        <label className="cms-dyn__checkbox">
          <input {...common} type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} />
          <span>{strings.yes}</span>
        </label>
      )
    case 'select':
      return (
        <select {...common} className="cms-dyn__input" value={textValue(value)} onChange={(e) => onChange(e.target.value || undefined)}>
          <option value="">{strings.choose}</option>
          {(def.options ?? []).map((o) => (
            <option key={o.value} value={o.value}>
              {o.label || o.value}
            </option>
          ))}
        </select>
      )
    case 'number':
      return (
        <input
          {...common}
          className="cms-dyn__input"
          type="number"
          dir="ltr"
          step="any"
          value={textValue(value)}
          onChange={(e) => {
            const raw = e.target.value
            if (raw === '') return onChange(undefined)
            const n = Number(raw)
            onChange(Number.isFinite(n) ? n : raw)
          }}
        />
      )
    case 'date':
      return (
        <input
          {...common}
          className="cms-dyn__input cms-dyn__input--short"
          type="date"
          dir="ltr"
          value={textValue(value).slice(0, 10)}
          onChange={(e) => onChange(e.target.value || undefined)}
        />
      )
    case 'url':
      return (
        <input
          {...common}
          className="cms-dyn__input"
          type="url"
          dir="ltr"
          placeholder="https://"
          value={textValue(value)}
          onChange={(e) => onChange(e.target.value || undefined)}
        />
      )
    default:
      return (
        <input
          {...common}
          className="cms-dyn__input"
          type="text"
          value={textValue(value)}
          onChange={(e) => onChange(e.target.value || undefined)}
        />
      )
  }
}

/** Renders typed inputs for `entries.metadata` from the selected catalog's `fieldSchema`. */
export const DynamicMetadataField: JSONFieldClientComponent = ({ path, field, readOnly }) => {
  const { value, setValue, showError, errorMessage, disabled } = useField<Metadata | null>({ path })
  const catalogValue = useFormFields(([fields]) => fields?.catalog?.value)
  const { code: locale } = useLocale()
  const { i18n } = useTranslation()
  const strings = adminStrings(i18n.language)
  const catalogId = catalogIdFrom(catalogValue)
  const { status, catalog } = useCatalog(catalogId, locale)
  const isDisabled = !!(readOnly || disabled)

  const metadata = useMemo<Metadata>(() => (value && typeof value === 'object' && !Array.isArray(value) ? value : {}), [value])
  const errors = useMemo(() => (showError ? parseMetadataErrors(errorMessage) : {}), [showError, errorMessage])

  const updateField = useCallback(
    (name: string, next: unknown) => {
      const copy: Metadata = { ...metadata }
      if (next === undefined) delete copy[name]
      else copy[name] = next
      setValue(copy)
    },
    [metadata, setValue],
  )

  const fields = catalog?.fieldSchema ?? []

  return (
    <div className="field-type cms-dyn" data-testid="dynamic-metadata-field" data-catalog={catalog?.key ?? ''}>
      <FieldLabel label={field?.label} path={path} />
      {catalogId === undefined ? <p className="cms-dyn__note">{strings.selectCatalog}</p> : null}
      {status === 'loading' && !catalog ? <ShimmerEffect height={80} /> : null}
      {status === 'error' ? <p className="cms-dyn__error">{strings.loadFailed}</p> : null}
      {status === 'ready' && fields.length === 0 ? <p className="cms-dyn__note">{strings.noFields}</p> : null}
      {errors[''] ? <p className="cms-dyn__error">{errors['']}</p> : null}
      {catalog && catalogId !== undefined ? (
        <div className="cms-dyn__grid">
          {fields.map((def) => {
            const wide = def.type === 'localized_text' || def.type === 'asset'
            return (
              <div
                key={def.name}
                className={`cms-dyn__field${wide ? ' cms-dyn__field--wide' : ''}${errors[def.name] ? ' cms-dyn__field--error' : ''}`}
                data-field-type={def.type}
              >
                <FieldLabel
                  label={def.label || def.name}
                  required={!!def.required}
                  htmlFor={def.type === 'localized_text' || def.type === 'asset' ? undefined : `meta-input-${def.name}`}
                />
                <FieldInput
                  def={def}
                  value={metadata[def.name]}
                  disabled={isDisabled}
                  strings={strings}
                  onChange={(next) => updateField(def.name, next)}
                />
                {def.helpText ? <p className="cms-dyn__help">{def.helpText}</p> : null}
                {errors[def.name] ? (
                  <p className="cms-dyn__error" role="alert" data-testid={`meta-${def.name}-error`}>
                    {errors[def.name]}
                  </p>
                ) : null}
              </div>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
