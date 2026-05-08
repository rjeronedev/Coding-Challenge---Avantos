import { useMemo, useState } from 'react'
import type {
  MappingsByFormId,
  PickerGroup,
  PrefillMapping,
  SelectedSource,
} from '../domain/types'

interface UsePrefillEditorParams {
  selectedFormId: string
  pickerGroups: PickerGroup[]
}

export function usePrefillEditor({
  selectedFormId,
  pickerGroups,
}: UsePrefillEditorParams) {
  const [mappingsByFormId, setMappingsByFormId] = useState<MappingsByFormId>({})
  const [isSourcePickerOpen, setIsSourcePickerOpen] = useState(false)
  const [targetFieldForPicker, setTargetFieldForPicker] = useState('')
  const [sourceSearchQuery, setSourceSearchQuery] = useState('')
  const [expandedSourceGroups, setExpandedSourceGroups] = useState<
    Record<string, boolean>
  >({})
  const [selectedSource, setSelectedSource] = useState<SelectedSource | null>(null)

  const selectedMappings = useMemo<PrefillMapping[]>(
    () => mappingsByFormId[selectedFormId] ?? [],
    [mappingsByFormId, selectedFormId],
  )

  const mappingsByTargetField = useMemo(
    () =>
      selectedMappings.reduce<Record<string, PrefillMapping>>((acc, mapping) => {
        acc[mapping.targetField] = mapping
        return acc
      }, {}),
    [selectedMappings],
  )

  const filteredPickerGroups = useMemo(() => {
    const query = sourceSearchQuery.trim().toLowerCase()

    return pickerGroups
      .map((group) => {
        const items = group.items.filter((item) => {
          if (!query) {
            return true
          }
          return (
            group.label.toLowerCase().includes(query) ||
            group.sourceLabel.toLowerCase().includes(query) ||
            item.label.toLowerCase().includes(query)
          )
        })
        return { ...group, items }
      })
      .filter((group) => group.items.length > 0)
  }, [pickerGroups, sourceSearchQuery])

  const removeMapping = (mappingId: string) => {
    setMappingsByFormId((previous) => {
      const current = previous[selectedFormId] ?? []
      return {
        ...previous,
        [selectedFormId]: current.filter((mapping) => mapping.id !== mappingId),
      }
    })
  }

  const openSourcePicker = (targetField: string) => {
    setTargetFieldForPicker(targetField)
    setSourceSearchQuery('')
    setSelectedSource(null)

    const defaultExpandedGroups = pickerGroups.reduce<Record<string, boolean>>(
      (acc, group) => {
        acc[group.id] = true
        return acc
      },
      {},
    )
    setExpandedSourceGroups(defaultExpandedGroups)
    setIsSourcePickerOpen(true)
  }

  const closeSourcePicker = () => {
    setIsSourcePickerOpen(false)
    setTargetFieldForPicker('')
    setSourceSearchQuery('')
    setSelectedSource(null)
  }

  const toggleSourceGroup = (groupId: string) => {
    setExpandedSourceGroups((previous) => ({
      ...previous,
      [groupId]: !previous[groupId],
    }))
  }

  const confirmSourceSelection = () => {
    if (!selectedFormId || !targetFieldForPicker || !selectedSource) {
      return
    }

    setMappingsByFormId((previous) => {
      const current = previous[selectedFormId] ?? []
      const withoutTargetField = current.filter(
        (mapping) => mapping.targetField !== targetFieldForPicker,
      )

      return {
        ...previous,
        [selectedFormId]: [
          ...withoutTargetField,
          {
            id: crypto.randomUUID(),
            targetField: targetFieldForPicker,
            sourceType: selectedSource.sourceType,
            sourceLabel: selectedSource.displayLabel,
            sourceFormId: selectedSource.sourceFormId,
            sourceField: selectedSource.sourceField,
            sourcePath: selectedSource.sourcePath,
          },
        ],
      }
    })

    closeSourcePicker()
  }

  return {
    isSourcePickerOpen,
    targetFieldForPicker,
    sourceSearchQuery,
    expandedSourceGroups,
    selectedSource,
    selectedMappings,
    mappingsByTargetField,
    filteredPickerGroups,
    setSourceSearchQuery,
    setSelectedSource,
    removeMapping,
    openSourcePicker,
    closeSourcePicker,
    toggleSourceGroup,
    confirmSourceSelection,
  }
}
