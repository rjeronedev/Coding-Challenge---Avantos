import { useEffect, useMemo, useState } from 'react'
import {
  buildReverseAdjacency,
  getAncestorNodeKeys,
  getDirectParentNodeKeys,
  getNodeByFormId,
} from '../domain/graph'
import type { GraphForm, GraphPayload } from '../domain/types'

const GRAPH_ENDPOINT =
  'http://localhost:3000/api/v1/mock/actions/blueprints/mock/graph'

export function useGraphData(selectedFormId: string) {
  const [graph, setGraph] = useState<GraphPayload | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadGraph = async () => {
      try {
        setLoading(true)
        setError('')
        const response = await fetch(GRAPH_ENDPOINT)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const payload = (await response.json()) as GraphPayload
        setGraph(payload)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load graph')
      } finally {
        setLoading(false)
      }
    }

    void loadGraph()
  }, [])

  const forms = useMemo(() => graph?.forms ?? [], [graph?.forms])
  const nodes = useMemo(() => graph?.nodes ?? [], [graph?.nodes])
  const edges = useMemo(() => graph?.edges ?? [], [graph?.edges])

  const formsById = useMemo(
    () =>
      forms.reduce<Record<string, GraphForm>>((acc, form) => {
        acc[form.id] = form
        return acc
      }, {}),
    [forms],
  )

  const nodeByFormId = useMemo(
    () =>
      forms.reduce<Record<string, { id: string }>>((acc, form) => {
        const node = getNodeByFormId(nodes, form.id)
        if (node) {
          acc[form.id] = node
        }
        return acc
      }, {}),
    [forms, nodes],
  )

  const formByNodeKey = useMemo(
    () =>
      forms.reduce<Record<string, GraphForm>>((acc, form) => {
        const node = nodeByFormId[form.id]
        if (node) {
          acc[node.id] = form
        }
        return acc
      }, {}),
    [forms, nodeByFormId],
  )

  const selectedNode = selectedFormId ? nodeByFormId[selectedFormId] : undefined
  const reverseAdj = useMemo(() => buildReverseAdjacency(edges), [edges])

  const dependencies = useMemo(() => {
    if (!selectedNode) {
      return { direct: [] as GraphForm[], transitive: [] as GraphForm[] }
    }

    const directParentNodeKeys = getDirectParentNodeKeys(selectedNode.id, reverseAdj)
    const allAncestorKeys = getAncestorNodeKeys(selectedNode.id, reverseAdj)
    const directSet = new Set(directParentNodeKeys)

    const direct = directParentNodeKeys
      .map((nodeKey) => formByNodeKey[nodeKey])
      .filter(Boolean)

    const transitive = allAncestorKeys
      .filter((nodeKey) => !directSet.has(nodeKey))
      .map((nodeKey) => formByNodeKey[nodeKey])
      .filter(Boolean)

    return { direct, transitive }
  }, [selectedNode, reverseAdj, formByNodeKey])

  const initialSelectedFormId = forms[0]?.id ?? ''

  return {
    graph,
    loading,
    error,
    forms,
    formsById,
    dependencies,
    initialSelectedFormId,
  }
}
