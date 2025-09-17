import { FieldErrors, UseFormRegister, UseFormWatch } from 'react-hook-form'

interface DifferentialField {
  name: string
  label: string
  relField: string
  absField: string
  referenceValues: {
    dog: { relative: string; absolute: string }
    cat: { relative: string; absolute: string }
  }
}

const differentialFields: DifferentialField[] = [
  {
    name: 'linfocitos',
    label: 'Linfócitos',
    relField: 'linfocitos_rel',
    absField: 'linfocitos_abs',
    referenceValues: {
      dog: { relative: '12 a 30%', absolute: '720 a 5400/µL' },
      cat: { relative: '20 a 55%', absolute: '1,6 a 13,7/µL' }
    }
  },
  {
    name: 'monocitos',
    label: 'Monócitos',
    relField: 'monocitos_rel',
    absField: 'monocitos_abs',
    referenceValues: {
      dog: { relative: '3 a 10%', absolute: '180 a 1.800/µL' },
      cat: { relative: '1 a 4%', absolute: '0,08 a 1/µL' }
    }
  },
  {
    name: 'segmentados',
    label: 'Segmentados',
    relField: 'segmentados_rel',
    absField: 'segmentados_abs',
    referenceValues: {
      dog: { relative: '60 a 77%', absolute: '3.600 a 13.800/µL' },
      cat: { relative: '35 a 75%', absolute: '2,8 a 17,5/µL' }
    }
  },
  {
    name: 'eosinofilos',
    label: 'Eosinófilos',
    relField: 'eosinofilos_rel',
    absField: 'eosinofilos_abs',
    referenceValues: {
      dog: { relative: '2 a 10%', absolute: '120 a 1.800/µL' },
      cat: { relative: '2 a 12%', absolute: '0,16 a 3/µL' }
    }
  },
  {
    name: 'bastonetes',
    label: 'Bastonetes',
    relField: 'bastonetes_rel',
    absField: 'bastonetes_abs',
    referenceValues: {
      dog: { relative: '0 a 3%', absolute: '0 a 500/µL' },
      cat: { relative: '0 a 3%', absolute: '0 a 0,7/µL' }
    }
  },
  {
    name: 'basofilos',
    label: 'Basófilos',
    relField: 'basofilos_rel',
    absField: 'basofilos_abs',
    referenceValues: {
      dog: { relative: '0 a 1%', absolute: '0/µL' },
      cat: { relative: '0 a 1%', absolute: '0' }
    }
  },
  {
    name: 'linfocitos_atipicos',
    label: 'Linfócitos Atípicos',
    relField: 'linfocitos_atipicos_rel',
    absField: 'linfocitos_atipicos_abs',
    referenceValues: {
      dog: { relative: '0%', absolute: '0/µL' },
      cat: { relative: '0', absolute: '0' }
    }
  }
]

interface DifferentialSectionProps {
  register: UseFormRegister<Record<string, any>>
  errors: FieldErrors<Record<string, any>>
  watch: UseFormWatch<any>
  isOpen: boolean
  onToggle: () => void
}

export function DifferentialSection({ register, errors, watch, isOpen, onToggle }: DifferentialSectionProps) {
  const leucocitosTotais = watch('leucocitos_totais')

  return (
    <div className="form-section">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left"
      >
        <div className="flex items-center">
          <div className="w-1 h-6 bg-amber-500 dark:bg-amber-400 rounded-full mr-3"></div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Diferencial Leucocitário</h2>
        </div>
        <span className="text-gray-400 dark:text-gray-500">
          {isOpen ? '−' : '+'}
        </span>
      </button>
      
      {isOpen && (
        <div className="mt-6">
          {!leucocitosTotais && (
            <div className="mb-4 p-3 bg-yellow-50 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Dica:</strong> Preencha primeiro o campo "Leucócitos Totais" na seção Hematológica para calcular automaticamente os valores absolutos.
              </p>
            </div>
          )}
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-600">
                  <th className="text-left py-2 px-3 font-medium text-gray-700 dark:text-gray-200">Tipo</th>
                  <th className="text-center py-2 px-3 font-medium text-gray-700 dark:text-gray-200">Relativo (%)</th>
                  <th className="text-center py-2 px-3 font-medium text-gray-700 dark:text-gray-200">Absoluto (/µL)</th>
                  <th className="text-center py-2 px-3 font-medium text-gray-700 dark:text-gray-200">Ref. Cães</th>
                  <th className="text-center py-2 px-3 font-medium text-gray-700 dark:text-gray-200">Ref. Gatos</th>
                </tr>
              </thead>
              <tbody>
                {differentialFields.map((field) => (
                  <tr key={field.name} className="border-b border-gray-100 dark:border-gray-700">
                    <td className="py-3 px-3 font-medium text-gray-900 dark:text-gray-100">
                      {field.label}
                    </td>
                    <td className="py-3 px-3">
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="100"
                        {...register(field.relField as any, {
                          min: { value: 0, message: 'Valor deve ser ≥ 0' },
                          max: { value: 100, message: 'Valor deve ser ≤ 100' },
                          setValueAs: (value: string) => value === '' ? undefined : parseFloat(value)
                        })}
                        className="input-field text-center"
                        placeholder="0.0"
                      />
                      {errors[field.relField] && (
                        <p className="text-red-500 text-xs mt-1">{String(errors[field.relField]?.message)}</p>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <input
                        type="number"
                        min="0"
                        {...register(field.absField as any, {
                          min: { value: 0, message: 'Valor deve ser positivo' },
                          setValueAs: (value: string) => value === '' ? undefined : parseInt(value)
                        })}
                        className="input-field text-center"
                        placeholder="0"
                        readOnly={Boolean(leucocitosTotais && watch(field.relField))}
                        data-should-be-readonly={Boolean(leucocitosTotais && watch(field.relField))}
                      />
                      {errors[field.absField] && (
                        <p className="text-red-500 text-xs mt-1">{String(errors[field.absField]?.message)}</p>
                      )}
                    </td>
                    <td className="py-3 px-3 text-xs text-gray-600 dark:text-gray-300 text-center">
                      <div>{field.referenceValues.dog.relative}</div>
                      <div className="text-gray-500 dark:text-gray-400">{field.referenceValues.dog.absolute}</div>
                    </td>
                    <td className="py-3 px-3 text-xs text-gray-600 dark:text-gray-300 text-center">
                      <div>{field.referenceValues.cat.relative}</div>
                      <div className="text-gray-500 dark:text-gray-400">{field.referenceValues.cat.absolute}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Cálculo Automático:</strong> Quando você preenche os valores relativos (%) e há leucócitos totais, os valores absolutos são calculados automaticamente.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}