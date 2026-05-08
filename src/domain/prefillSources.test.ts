import { describe, expect, it } from 'vitest'
import { getPickerGroups } from './prefillSources'

describe('prefill source providers', () => {
  it('returns direct, transitive, and global groups from providers', () => {
    const groups = getPickerGroups({
      directDependencyForms: [
        {
          id: 'form-b',
          name: 'Form B',
          field_schema: { properties: { email: {}, id: {} } },
        },
      ],
      transitiveDependencyForms: [
        {
          id: 'form-a',
          name: 'Form A',
          field_schema: { properties: { email: {}, name: {} } },
        },
      ],
    })

    expect(groups.map((group) => group.sourceLabel)).toContain('Direct Dependencies')
    expect(groups.map((group) => group.sourceLabel)).toContain(
      'Transitive Dependencies',
    )
    expect(groups.map((group) => group.sourceLabel)).toContain('Global Data')

    const formBGroup = groups.find((group) => group.label === 'Form B')
    expect(formBGroup?.items.map((item) => item.label)).toContain('email')
  })
})
