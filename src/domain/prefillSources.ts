import { getFieldKeys } from './graph'
import type { GraphForm, PickerGroup } from './types'

export interface PrefillDataSourceContext {
  directDependencyForms: GraphForm[]
  transitiveDependencyForms: GraphForm[]
}

interface PrefillDataSource {
  id: string
  label: string
  getGroups: (context: PrefillDataSourceContext) => PickerGroup[]
}

const GLOBAL_DATA_FIELDS = [
  { key: 'global.current_user_email', label: 'Current User Email' },
  { key: 'global.case_reference', label: 'Case Reference' },
  { key: 'global.now_iso', label: 'Current Timestamp (ISO)' },
]

function createDirectDependencySource(): PrefillDataSource {
  return {
    id: 'direct-form-fields',
    label: 'Direct Dependencies',
    getGroups(context) {
      return context.directDependencyForms.map((form) => ({
        id: `direct:${form.id}`,
        sourceType: 'direct-form-fields',
        sourceLabel: 'Direct Dependencies',
        label: form.name,
        items: getFieldKeys(form).map((fieldKey) => ({
          id: `direct:${form.id}:${fieldKey}`,
          label: fieldKey,
          sourceFormId: form.id,
          sourceField: fieldKey,
        })),
      }))
    },
  }
}

function createTransitiveDependencySource(): PrefillDataSource {
  return {
    id: 'transitive-form-fields',
    label: 'Transitive Dependencies',
    getGroups(context) {
      return context.transitiveDependencyForms.map((form) => ({
        id: `transitive:${form.id}`,
        sourceType: 'transitive-form-fields',
        sourceLabel: 'Transitive Dependencies',
        label: form.name,
        items: getFieldKeys(form).map((fieldKey) => ({
          id: `transitive:${form.id}:${fieldKey}`,
          label: fieldKey,
          sourceFormId: form.id,
          sourceField: fieldKey,
        })),
      }))
    },
  }
}

function createGlobalDataSource(): PrefillDataSource {
  return {
    id: 'global-data',
    label: 'Global Data',
    getGroups() {
      return [
        {
          id: 'global:static',
          sourceType: 'global-data',
          sourceLabel: 'Global Data',
          label: 'Global Data',
          items: GLOBAL_DATA_FIELDS.map((field) => ({
            id: `global:${field.key}`,
            label: field.label,
            sourcePath: field.key,
          })),
        },
      ]
    },
  }
}

const PREFILL_DATA_SOURCES: PrefillDataSource[] = [
  createDirectDependencySource(),
  createTransitiveDependencySource(),
  createGlobalDataSource(),
]

export function getPickerGroups(context: PrefillDataSourceContext): PickerGroup[] {
  return PREFILL_DATA_SOURCES.flatMap((source) => source.getGroups(context)).filter(
    (group) => group.items.length > 0,
  )
}
