import { getDisplaySource, getFieldKeys } from '../domain/graph'
import type { GraphForm, PrefillMapping } from '../domain/types'

interface PrefillPanelProps {
  selectedForm: GraphForm | null
  mappingsByField: Record<string, PrefillMapping>
  formsById: Record<string, GraphForm>
  onOpenPicker: (targetField: string) => void
  onRemoveMapping: (mappingId: string) => void
}

export function PrefillPanel({
  selectedForm,
  mappingsByField,
  formsById,
  onOpenPicker,
  onRemoveMapping,
}: PrefillPanelProps) {
  const selectedFormFields = getFieldKeys(selectedForm)

  return (
    <div className="prefill-panel">
      <h2>Prefill</h2>
      {selectedForm ? (
        <p className="subtitle">
          Prefill fields for <strong>{selectedForm.name}</strong>
        </p>
      ) : (
        <p className="subtitle">Select a form to edit prefill mapping.</p>
      )}

      <ul className="field-list">
        {selectedFormFields.map((fieldKey) => {
          const mapping = mappingsByField[fieldKey]
          return (
            <li key={fieldKey}>
              <div
                className={`field-row ${mapping ? 'mapped' : ''}`}
                role="button"
                tabIndex={0}
                onClick={() => onOpenPicker(fieldKey)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    onOpenPicker(fieldKey)
                  }
                }}
              >
                <span className="field-name">{fieldKey}</span>
                {mapping ? (
                  <div className="field-mapping-pill">
                    <span>
                      {fieldKey}: {getDisplaySource(mapping, formsById)}
                    </span>
                    <button
                      type="button"
                      className="clear-btn"
                      onClick={(event) => {
                        event.stopPropagation()
                        onRemoveMapping(mapping.id)
                      }}
                      aria-label={`Clear mapping for ${fieldKey}`}
                    >
                      X
                    </button>
                  </div>
                ) : (
                  <span className="unmapped-placeholder">
                    Click to configure prefill
                  </span>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
