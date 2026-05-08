import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { FormList } from './components/FormList'
import { PrefillPanel } from './components/PrefillPanel'
import { SourcePickerModal } from './components/SourcePickerModal'
import { getPickerGroups } from './domain/prefillSources'
import { useGraphData } from './hooks/useGraphData'
import { usePrefillEditor } from './hooks/usePrefillEditor'

function App() {
  const [selectedFormId, setSelectedFormId] = useState('')

  const { loading, error, forms, formsById, dependencies, initialSelectedFormId } =
    useGraphData(selectedFormId)

  useEffect(() => {
    if (!selectedFormId && initialSelectedFormId) {
      setSelectedFormId(initialSelectedFormId)
    }
  }, [selectedFormId, initialSelectedFormId])

  const selectedForm = selectedFormId ? formsById[selectedFormId] ?? null : null

  const allPickerGroups = useMemo(
    () =>
      getPickerGroups({
        directDependencyForms: dependencies.direct,
        transitiveDependencyForms: dependencies.transitive,
      }),
    [dependencies.direct, dependencies.transitive],
  )

  const {
    isSourcePickerOpen,
    targetFieldForPicker,
    sourceSearchQuery,
    expandedSourceGroups,
    selectedSource,
    mappingsByTargetField,
    filteredPickerGroups,
    setSourceSearchQuery,
    setSelectedSource,
    removeMapping,
    openSourcePicker,
    closeSourcePicker,
    toggleSourceGroup,
    confirmSourceSelection,
  } = usePrefillEditor({
    selectedFormId,
    pickerGroups: allPickerGroups,
  })

  const handleSelectForm = (formId: string) => {
    setSelectedFormId(formId)
  }

  return (
    <main className="app">
      <section className="card">
        <h1>Journey Builder Forms</h1>
        <p className="subtitle">
          Select a form to view or edit its prefill mappings.
        </p>

        {loading ? <p className="status">Loading forms...</p> : null}

        {error ? (
          <p className="status error">
            Could not load forms. Make sure the mock server is running on
            `localhost:3000`.
            <br />
            {error}
          </p>
        ) : null}

        {!loading && !error ? (
          <div className="layout">
            <FormList
              forms={forms}
              selectedFormId={selectedFormId}
              onSelectForm={handleSelectForm}
            />
            <PrefillPanel
              selectedForm={selectedForm}
              mappingsByField={mappingsByTargetField}
              formsById={formsById}
              onOpenPicker={openSourcePicker}
              onRemoveMapping={removeMapping}
            />
          </div>
        ) : null}

        {!loading && !error && forms.length === 0 ? (
          <p className="status">No forms were returned by the API.</p>
        ) : null}
      </section>

      <SourcePickerModal
        isOpen={isSourcePickerOpen}
        pickerTargetField={targetFieldForPicker}
        pickerQuery={sourceSearchQuery}
        filteredGroups={filteredPickerGroups}
        expandedSourceGroups={expandedSourceGroups}
        selectedSource={selectedSource}
        onClose={closeSourcePicker}
        onChangeQuery={setSourceSearchQuery}
        onToggleGroup={toggleSourceGroup}
        onSelectSource={setSelectedSource}
        onConfirm={confirmSourceSelection}
      />
    </main>
  )
}

export default App
