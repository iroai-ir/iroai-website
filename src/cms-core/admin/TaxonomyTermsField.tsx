'use client'
import { FieldLabel, ShimmerEffect, useField, useFormFields, useLocale, useTranslation } from '@payloadcms/ui'
import type { TextFieldClientComponent } from 'payload'
import { adminStrings } from './i18n'
import { catalogIdFrom, useCatalog } from './useCatalog'
import './dynamic-fields.css'

/** Checkbox list of the selected catalog's taxonomy terms for `entries.taxonomyTerms`. */
export const TaxonomyTermsField: TextFieldClientComponent = ({ path, field, readOnly }) => {
  const { value, setValue, showError, errorMessage, disabled } = useField<string[] | null>({ path })
  const catalogValue = useFormFields(([fields]) => fields?.catalog?.value)
  const { code: locale } = useLocale()
  const { i18n } = useTranslation()
  const strings = adminStrings(i18n.language)
  const catalogId = catalogIdFrom(catalogValue)
  const { status, catalog } = useCatalog(catalogId, locale)
  const selected = Array.isArray(value) ? value : []
  const terms = catalog?.taxonomy ?? []
  const unknown = selected.filter((v) => !terms.some((t) => t.value === v))

  const toggle = (term: string, checked: boolean) => {
    const next = checked ? [...selected.filter((v) => v !== term), term] : selected.filter((v) => v !== term)
    setValue(next)
  }

  return (
    <div className="field-type cms-dyn" data-testid="taxonomy-terms-field">
      <FieldLabel label={field?.label} path={path} />
      {catalogId === undefined ? <p className="cms-dyn__note">{strings.selectCatalog}</p> : null}
      {status === 'loading' && !catalog ? <ShimmerEffect height={40} /> : null}
      {status === 'error' ? <p className="cms-dyn__error">{strings.loadFailed}</p> : null}
      {status === 'ready' && terms.length === 0 ? <p className="cms-dyn__note">{strings.noTerms}</p> : null}
      {catalog ? (
        <div className="cms-dyn__terms">
          {terms.map((term) => (
            <label key={term.value} className="cms-dyn__checkbox">
              <input
                type="checkbox"
                data-testid={`taxonomy-${term.value}`}
                checked={selected.includes(term.value)}
                disabled={!!(readOnly || disabled)}
                onChange={(e) => toggle(term.value, e.target.checked)}
              />
              <span>{term.label || term.value}</span>
            </label>
          ))}
          {unknown.map((term) => (
            <label key={term} className="cms-dyn__checkbox cms-dyn__checkbox--unknown" title={strings.unknownTerm}>
              <input type="checkbox" checked disabled={!!(readOnly || disabled)} onChange={() => toggle(term, false)} />
              <span dir="ltr">{term}</span>
            </label>
          ))}
        </div>
      ) : null}
      {showError && errorMessage ? <p className="cms-dyn__error">{errorMessage}</p> : null}
    </div>
  )
}
