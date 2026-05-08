import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { PrefillPanel } from './PrefillPanel'

const selectedForm = {
  id: 'form-d',
  name: 'Form D',
  field_schema: {
    properties: {
      dynamic_checkbox_group: {},
      email: {},
    },
  },
}

describe('PrefillPanel', () => {
  it('renders fields and opens picker for unmapped field', () => {
    const onOpenPicker = vi.fn()
    const onRemoveMapping = vi.fn()

    render(
      <PrefillPanel
        selectedForm={selectedForm}
        mappingsByField={{}}
        formsById={{}}
        onOpenPicker={onOpenPicker}
        onRemoveMapping={onRemoveMapping}
      />,
    )

    fireEvent.click(screen.getByText('dynamic_checkbox_group'))
    expect(onOpenPicker).toHaveBeenCalledWith('dynamic_checkbox_group')
  })

  it('clears mapping without reopening picker', () => {
    const onOpenPicker = vi.fn()
    const onRemoveMapping = vi.fn()

    render(
      <PrefillPanel
        selectedForm={selectedForm}
        mappingsByField={{
          email: {
            id: 'map-1',
            targetField: 'email',
            sourceType: 'direct-form-fields',
            sourceLabel: '',
            sourceFormId: 'form-a',
            sourceField: 'email',
          },
        }}
        formsById={{
          'form-a': {
            id: 'form-a',
            name: 'Form A',
          },
        }}
        onOpenPicker={onOpenPicker}
        onRemoveMapping={onRemoveMapping}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Clear mapping for email' }))
    expect(onRemoveMapping).toHaveBeenCalledWith('map-1')
    expect(onOpenPicker).not.toHaveBeenCalled()
  })
})
