import { FieldErrors, UseFormRegister } from 'react-hook-form'

interface HematologyField {
  name: string
  label: string
  unit: string
  placeholder: string
  referenceValues: {
    dog: string
    cat: string
  }
}

const serieEritrocitaria: HematologyField[] = [
  {
    name: 'eritrocitos',
    label: 'Eritrócitos',
    unit: 'milhões/mm³',
    placeholder: '5.5 - 8.5',
    referenceValues: { dog: '5.5 a 8.5', cat: '5 a 10' }
  },
  {
    name: 'hemoglobina',
    label: 'Hemoglobina',
    unit: 'g/dL',
    placeholder: '12 - 18',
    referenceValues: { dog: '12 a 18', cat: '8 a 15' }
  },
  {
    name: 'hematocrito',
    label: 'Hematócrito',
    unit: '%',
    placeholder: '37 - 55',
    referenceValues: { dog: '37 a 55', cat: '24 a 45' }
  },
  {
    name: 'vcm',
    label: 'VCM',
    unit: 'fL',
    placeholder: '60 - 77',
    referenceValues: { dog: '60 a 77', cat: '39 a 55' }
  },
  {
    name: 'chcm',
    label: 'CHCM',
    unit: 'g/dL',
    placeholder: '31 - 37',
    referenceValues: { dog: '31 a 37', cat: '30 a 36' }
  }
]

const serieLeucocitaria: HematologyField[] = [
  {
    name: 'leucocitos_totais',
    label: 'Leucócitos Totais',
    unit: '/mm³',
    placeholder: '6.000 - 18.000',
    referenceValues: { dog: '6.000 a 18.000', cat: '8.000 a 25.000' }
  }
]

const plaquetas: HematologyField[] = [
  {
    name: 'plaquetas',
    label: 'Plaquetas',
    unit: '/mm³',
    placeholder: '180.000 - 400.000',
    referenceValues: { dog: '180.000 a 400.000', cat: '200.000 a 600.000' }
  }
]

const outrosParametros: HematologyField[] = [
  {
    name: 'proteina_total',
    label: 'Proteína Total',
    unit: 'g/dL',
    placeholder: '5.8 - 7.9',
    referenceValues: { dog: '5,8 a 7,9', cat: '6 a 8' }
  }
]

interface HematologySectionProps {
  register: UseFormRegister<Record<string, any>>
  errors: FieldErrors<Record<string, any>>
  isOpen: boolean
  onToggle: () => void
}

export function HematologySection({ register, errors, isOpen, onToggle }: HematologySectionProps) {
  return (
    <div className="form-section">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left"
      >
        <div className="flex items-center">
          <div className="w-1 h-6 bg-red-500 dark:bg-red-400 rounded-full mr-3"></div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Exame Hematológico</h2>
        </div>
        <span className="text-gray-400 dark:text-gray-500">
          {isOpen ? '−' : '+'}
        </span>
      </button>
      
      {isOpen && (
        <div className="mt-6 space-y-6">
          {/* Série Eritrocitária */}
          <div>
            <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-3 pb-2 border-b border-gray-200 dark:border-gray-600">
              Série Eritrocitária
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {serieEritrocitaria.map((field) => (
                <div key={field.name} className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                    {field.label}
                    <span className="text-gray-500 dark:text-gray-400 font-normal"> ({field.unit})</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register(field.name as any, {
                      min: { value: 0, message: 'Valor deve ser positivo' },
                      setValueAs: (value: string) => value === '' ? undefined : parseFloat(value)
                    })}
                    className="input-field"
                    placeholder={field.placeholder}
                  />
                  <div className="text-xs text-gray-500 dark:text-gray-300 space-y-1">
                    <div><span className="font-medium">Cães:</span> {field.referenceValues.dog}</div>
                    <div><span className="font-medium">Gatos:</span> {field.referenceValues.cat}</div>
                  </div>
                  {errors[field.name] && (
                    <p className="text-red-500 text-sm">{String(errors[field.name]?.message)}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Série Leucocitária */}
          <div>
            <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-3 pb-2 border-b border-gray-200 dark:border-gray-600">
              Série Leucocitária
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {serieLeucocitaria.map((field) => (
                <div key={field.name} className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                    {field.label}
                    <span className="text-gray-500 dark:text-gray-400 font-normal"> ({field.unit})</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register(field.name as any, {
                      min: { value: 0, message: 'Valor deve ser positivo' },
                      setValueAs: (value: string) => value === '' ? undefined : parseFloat(value)
                    })}
                    className="input-field"
                    placeholder={field.placeholder}
                  />
                  <div className="text-xs text-gray-500 dark:text-gray-300 space-y-1">
                    <div><span className="font-medium">Cães:</span> {field.referenceValues.dog}</div>
                    <div><span className="font-medium">Gatos:</span> {field.referenceValues.cat}</div>
                  </div>
                  {errors[field.name] && (
                    <p className="text-red-500 text-sm">{String(errors[field.name]?.message)}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Plaquetas */}
          <div>
            <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-3 pb-2 border-b border-gray-200 dark:border-gray-600">
              Plaquetas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {plaquetas.map((field) => (
                <div key={field.name} className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                    {field.label}
                    <span className="text-gray-500 dark:text-gray-400 font-normal"> ({field.unit})</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register(field.name as any, {
                      min: { value: 0, message: 'Valor deve ser positivo' },
                      setValueAs: (value: string) => value === '' ? undefined : parseFloat(value)
                    })}
                    className="input-field"
                    placeholder={field.placeholder}
                  />
                  <div className="text-xs text-gray-500 dark:text-gray-300 space-y-1">
                    <div><span className="font-medium">Cães:</span> {field.referenceValues.dog}</div>
                    <div><span className="font-medium">Gatos:</span> {field.referenceValues.cat}</div>
                  </div>
                  {errors[field.name] && (
                    <p className="text-red-500 text-sm">{String(errors[field.name]?.message)}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Outros Parâmetros */}
          <div>
            <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-3 pb-2 border-b border-gray-200 dark:border-gray-600">
              Outros Parâmetros
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {outrosParametros.map((field) => (
                <div key={field.name} className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                    {field.label}
                    <span className="text-gray-500 dark:text-gray-400 font-normal"> ({field.unit})</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    {...register(field.name as any, {
                      min: { value: 0, message: 'Valor deve ser positivo' },
                      setValueAs: (value: string) => value === '' ? undefined : parseFloat(value)
                    })}
                    className="input-field"
                    placeholder={field.placeholder}
                  />
                  <div className="text-xs text-gray-500 dark:text-gray-300 space-y-1">
                    <div><span className="font-medium">Cães:</span> {field.referenceValues.dog}</div>
                    <div><span className="font-medium">Gatos:</span> {field.referenceValues.cat}</div>
                  </div>
                  {errors[field.name] && (
                    <p className="text-red-500 text-sm">{String(errors[field.name]?.message)}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}