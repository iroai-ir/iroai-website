'use client'
import { useCallback, useRef, useState } from 'react'
import {
  FieldDescription,
  FieldError,
  FieldLabel,
  RenderCustomComponent,
  fieldBaseClass,
  useField,
  useTranslation,
  withCondition,
} from '@payloadcms/ui'
import type { JSONFieldClientComponent, Validate } from 'payload'
import { isAssetRef, type AssetKind, type AssetRef } from '@/contracts/asset'
import { getAssetBridge } from '../client'
import { assetT, toUiLocale } from '../i18n'
import { formatBytes, isImageRef } from '../types'
import './field.css'

const AssetRefFieldComponent: JSONFieldClientComponent = (props) => {
  const { field, path: pathFromProps, readOnly, validate } = props
  const { label, localized, required, admin } = field
  const kind = (admin?.custom?.kind as AssetKind | undefined) ?? 'any'
  const accept = kind === 'image' ? 'image/*' : undefined
  const { i18n } = useTranslation()
  const locale = toUiLocale(i18n?.language)

  const memoizedValidate = useCallback<Validate>(
    (val, options) => (typeof validate === 'function' ? validate(val, { ...options, required } as never) : true),
    [validate, required],
  )

  const { customComponents, disabled, path, setValue, showError, value } = useField<AssetRef | null>({
    potentiallyStalePath: pathFromProps,
    validate: memoizedValidate,
  })

  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState<'pick' | 'upload' | null>(null)
  const [progress, setProgress] = useState<number>(0)
  const [localError, setLocalError] = useState<string | null>(null)

  const isReadOnly = !!(readOnly || disabled)
  const current = isAssetRef(value) ? value : null
  const bridge = getAssetBridge()
  const previewUrl = current ? bridge.resolveUrl(current) : null

  const onPick = async () => {
    if (isReadOnly || busy) return
    setLocalError(null)
    setBusy('pick')
    try {
      const picked = await bridge.openPicker({
        kind,
        multiple: false,
        accept,
        title: assetT(kind === 'image' ? 'pickImage' : 'pickTitle', locale),
      })
      if (picked?.[0]) setValue(picked[0])
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Could not open asset picker.')
    } finally {
      setBusy(null)
    }
  }

  const onFileSelected = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || isReadOnly || busy) return
    setLocalError(null)
    setBusy('upload')
    setProgress(0)
    try {
      const ref = await bridge.upload(file, {
        onProgress: (fraction) => setProgress(Math.round(fraction * 100)),
      })
      setValue(ref)
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Upload failed.')
    } finally {
      setBusy(null)
      setProgress(0)
    }
  }

  const ext = (current?.name || current?.url || '')
    .split('.')
    .pop()
    ?.replace(/\?.*$/, '')
    .slice(0, 6)
    .toUpperCase()

  const { AfterInput, BeforeInput, Description, Error: ErrorComponent, Label } = customComponents ?? {}
  const className = [fieldBaseClass, 'cms-asset-field', admin?.className, showError && 'error', isReadOnly && 'read-only']
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={className}
      data-testid="asset-ref-field"
      data-provider={bridge.provider}
      id={`field-${path.replace(/\./g, '__')}`}
      style={admin?.style}
    >
      <RenderCustomComponent
        CustomComponent={Label}
        Fallback={<FieldLabel label={label} localized={localized} path={path} required={required} />}
      />
      <div className={`${fieldBaseClass}__wrap`}>
        <RenderCustomComponent CustomComponent={ErrorComponent} Fallback={<FieldError path={path} showError={showError} />} />
        {BeforeInput}
        <div className="cms-asset-field__card">
          {current && previewUrl ? (
            <div className="cms-asset-field__preview">
              <div className="cms-asset-field__thumb">
                {isImageRef(current) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={previewUrl} alt={current.alt || current.title || current.name || ''} />
                ) : (
                  <span className="cms-asset-field__ext" dir="ltr">
                    {ext || 'FILE'}
                  </span>
                )}
              </div>
              <div className="cms-asset-field__info">
                <a className="cms-asset-field__name" href={previewUrl} target="_blank" rel="noreferrer" dir="ltr">
                  {current.title || current.name || current.url}
                </a>
                <div className="cms-asset-field__meta">
                  {current.size != null ? <span>{formatBytes(current.size, locale)}</span> : null}
                  {current.mime ? <span dir="ltr">{current.mime}</span> : null}
                  <span dir="ltr">{current.provider}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="cms-asset-field__meta">{assetT('noAsset', locale)}</div>
          )}

          <div className="cms-asset-field__actions">
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              style={{ display: 'none' }}
              onChange={onFileSelected}
            />
            <button
              type="button"
              data-testid="asset-pick"
              className="cms-asset-field__btn"
              disabled={isReadOnly || busy !== null}
              onClick={onPick}
            >
              {assetT('pick', locale)}
            </button>
            <button
              type="button"
              data-testid="asset-upload"
              className="cms-asset-field__btn"
              disabled={isReadOnly || busy !== null}
              onClick={() => inputRef.current?.click()}
            >
              {busy === 'upload' ? `${assetT('uploading', locale)} ${progress}%` : assetT('upload', locale)}
            </button>
            {current && !isReadOnly ? (
              <button
                type="button"
                data-testid="asset-clear"
                className="cms-asset-field__btn cms-asset-field__btn--ghost"
                disabled={busy !== null}
                onClick={() => setValue(null)}
              >
                {assetT('clear', locale)}
              </button>
            ) : null}
          </div>

          {localError ? <p className="cms-asset-field__error">{localError}</p> : null}
        </div>
        {AfterInput}
        <RenderCustomComponent
          CustomComponent={Description}
          Fallback={<FieldDescription description={admin?.description} path={path} />}
        />
      </div>
    </div>
  )
}

export const AssetRefField = withCondition(AssetRefFieldComponent)
