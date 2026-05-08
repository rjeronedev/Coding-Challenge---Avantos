import { describe, expect, it } from 'vitest'
import {
  buildReverseAdjacency,
  getAncestorNodeKeys,
  getDirectParentNodeKeys,
  getDisplaySource,
  getFieldKeys,
} from './graph'

describe('graph utilities', () => {
  it('returns field keys from form schema', () => {
    const form = {
      id: 'f1',
      name: 'Form A',
      field_schema: {
        properties: {
          email: {},
          name: {},
        },
      },
    }

    expect(getFieldKeys(form)).toEqual(['email', 'name'])
  })

  it('computes direct and transitive ancestors from reverse adjacency', () => {
    const edges = [
      { source: 'A', target: 'B' },
      { source: 'B', target: 'C' },
      { source: 'A', target: 'D' },
      { source: 'D', target: 'C' },
    ]
    const reverseAdj = buildReverseAdjacency(edges)

    expect(getDirectParentNodeKeys('C', reverseAdj).sort()).toEqual(['B', 'D'])
    expect(getAncestorNodeKeys('C', reverseAdj).sort()).toEqual(['A', 'B', 'D'])
  })

  it('formats mapping display for form source and global source', () => {
    const formsById = {
      'form-a': { id: 'form-a', name: 'Form A' },
    }

    expect(
      getDisplaySource(
        {
          id: 'm1',
          targetField: 'email',
          sourceType: 'direct-form-fields',
          sourceLabel: '',
          sourceFormId: 'form-a',
          sourceField: 'email',
        },
        formsById,
      ),
    ).toBe('Form A.email')

    expect(
      getDisplaySource(
        {
          id: 'm2',
          targetField: 'ref',
          sourceType: 'global-data',
          sourceLabel: '',
          sourcePath: 'global.case_reference',
        },
        formsById,
      ),
    ).toBe('global.case_reference')
  })
})
