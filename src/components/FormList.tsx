import type { GraphForm } from '../domain/types'

interface FormListProps {
  forms: GraphForm[]
  selectedFormId: string
  onSelectForm: (formId: string) => void
}

export function FormList({ forms, selectedFormId, onSelectForm }: FormListProps) {
  return (
    <div>
      <h2>Forms</h2>
      <ul className="form-list">
        {forms.map((form) => (
          <li key={form.id}>
            <button
              type="button"
              className={`form-item ${selectedFormId === form.id ? 'selected' : ''}`}
              onClick={() => onSelectForm(form.id)}
            >
              <p className="form-name">{form.name || 'Untitled form'}</p>
              <p className="form-id">{form.id}</p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
