import type {
  GraphEdge,
  GraphForm,
  GraphNode,
  PrefillMapping,
} from './types'

export function getFieldKeys(form: GraphForm | null): string[] {
  return Object.keys(form?.field_schema?.properties ?? {})
}

export function getNodeByFormId(
  nodes: GraphNode[],
  formId: string,
): GraphNode | undefined {
  return nodes.find((node) => node?.data?.component_id === formId)
}

export function buildReverseAdjacency(edges: GraphEdge[]): Map<string, string[]> {
  const reverseAdj = new Map<string, string[]>()
  edges.forEach((edge) => {
    if (!reverseAdj.has(edge.target)) {
      reverseAdj.set(edge.target, [])
    }
    reverseAdj.get(edge.target)?.push(edge.source)
  })
  return reverseAdj
}

export function getDirectParentNodeKeys(
  targetNodeKey: string,
  reverseAdj: Map<string, string[]>,
): string[] {
  return [...(reverseAdj.get(targetNodeKey) ?? [])]
}

export function getAncestorNodeKeys(
  targetNodeKey: string,
  reverseAdj: Map<string, string[]>,
): string[] {
  if (!targetNodeKey) {
    return []
  }

  const visited = new Set<string>()
  const stack = [...(reverseAdj.get(targetNodeKey) ?? [])]

  while (stack.length > 0) {
    const nodeKey = stack.pop()
    if (!nodeKey || visited.has(nodeKey)) {
      continue
    }
    visited.add(nodeKey)
    ;(reverseAdj.get(nodeKey) ?? []).forEach((parentKey) => {
      if (!visited.has(parentKey)) {
        stack.push(parentKey)
      }
    })
  }

  return [...visited]
}

export function getDisplaySource(
  mapping: PrefillMapping,
  formsById: Record<string, GraphForm>,
): string {
  if (mapping.sourceLabel) {
    return mapping.sourceLabel
  }
  if (mapping.sourceFormId && mapping.sourceField) {
    const sourceFormName = formsById[mapping.sourceFormId]?.name ?? 'Unknown Form'
    return `${sourceFormName}.${mapping.sourceField}`
  }
  if (mapping.sourcePath) {
    return mapping.sourcePath
  }
  return 'Unknown source'
}
