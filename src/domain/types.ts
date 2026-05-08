export interface GraphForm {
  id: string
  name: string
  field_schema?: {
    properties?: Record<string, unknown>
  }
}

export interface GraphNode {
  id: string
  data?: {
    component_id?: string
  }
}

export interface GraphEdge {
  source: string
  target: string
}

export interface GraphPayload {
  forms: GraphForm[]
  nodes: GraphNode[]
  edges: GraphEdge[]
}

export interface PrefillMapping {
  id: string
  targetField: string
  sourceType: string
  sourceLabel: string
  sourceFormId?: string
  sourceField?: string
  sourcePath?: string
}

export type MappingsByFormId = Record<string, PrefillMapping[]>

export interface PickerItem {
  id: string
  label: string
  sourceFormId?: string
  sourceField?: string
  sourcePath?: string
}

export interface PickerGroup {
  id: string
  sourceType: string
  sourceLabel: string
  label: string
  items: PickerItem[]
}

export interface SelectedSource {
  id: string
  sourceType: string
  sourceFormId?: string
  sourceField?: string
  sourcePath?: string
  displayLabel: string
}
