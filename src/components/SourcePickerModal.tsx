import type { PickerGroup, SelectedSource } from '../domain/types'

interface SourcePickerModalProps {
  isOpen: boolean
  pickerTargetField: string
  pickerQuery: string
  filteredGroups: PickerGroup[]
  expandedSourceGroups: Record<string, boolean>
  selectedSource: SelectedSource | null
  onClose: () => void
  onChangeQuery: (query: string) => void
  onToggleGroup: (groupId: string) => void
  onSelectSource: (source: SelectedSource) => void
  onConfirm: () => void
}

export function SourcePickerModal({
  isOpen,
  pickerTargetField,
  pickerQuery,
  filteredGroups,
  expandedSourceGroups,
  selectedSource,
  onClose,
  onChangeQuery,
  onToggleGroup,
  onSelectSource,
  onConfirm,
}: SourcePickerModalProps) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal"
        onClick={(event) => event.stopPropagation()}
        aria-label="Select data element to map"
      >
        <h3>Select data element to map</h3>
        <div className="modal-content">
          <aside className="available-data">
            <label htmlFor="field-search">Available data</label>
            <input
              id="field-search"
              type="search"
              value={pickerQuery}
              onChange={(event) => onChangeQuery(event.target.value)}
              placeholder="Search"
            />

            <ul className="group-list">
              {filteredGroups.map((group) => (
                <li key={group.id}>
                  <button
                    type="button"
                    className="group-toggle"
                    onClick={() => onToggleGroup(group.id)}
                  >
                    {expandedSourceGroups[group.id] ? '▾' : '▸'} {group.label}
                    <small className="group-source-label">{group.sourceLabel}</small>
                  </button>
                  {expandedSourceGroups[group.id] ? (
                    <ul className="source-field-list">
                      {group.items.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            className={`source-field ${
                              selectedSource?.id === item.id ? 'selected' : ''
                            }`}
                            onClick={() =>
                              onSelectSource({
                                id: item.id,
                                sourceType: group.sourceType,
                                sourceFormId: item.sourceFormId,
                                sourceField: item.sourceField,
                                sourcePath: item.sourcePath,
                                displayLabel: item.sourceFormId
                                  ? `${group.label}.${item.label}`
                                  : item.label,
                              })
                            }
                          >
                            {item.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </aside>
          <div className="selection-preview">
            <p>Target field</p>
            <strong>{pickerTargetField}</strong>
            {selectedSource ? (
              <p className="selected-text">{selectedSource.displayLabel}</p>
            ) : (
              <p className="selected-text">No source selected.</p>
            )}
          </div>
        </div>
        <div className="modal-actions">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="primary"
            onClick={onConfirm}
            disabled={!selectedSource}
          >
            Select
          </button>
        </div>
      </section>
    </div>
  )
}
