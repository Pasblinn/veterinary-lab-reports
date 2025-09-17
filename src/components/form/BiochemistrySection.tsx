import { FieldErrors, UseFormRegister } from 'react-hook-form'

interface BiochemistryField {
  name: string
  label: string
  unit: string
  placeholder: string
  referenceValues: {
    dog: string
    cat: string
  }
}

const biochemistryFields: BiochemistryField[] = [
  {
    name: 'ureia',
    label: 'Uréia',
    unit: 'mg/dL',
    placeholder: '10 - 60',
    referenceValues: { dog: '10 a 60', cat: '32 a 75' }
  },
  {
    name: 'creatinina',
    label: 'Creatinina',
    unit: 'mg/dL',
    placeholder: '0.5 - 1.5',
    referenceValues: { dog: '0,5 a 1,5', cat: '0,8 a 2' }
  },
  {
    name: 'alt',
    label: 'ALT',
    unit: 'U/L',
    placeholder: '15 - 60',
    referenceValues: { dog: '15 a 60', cat: '10 a 90' }
  },
  {
    name: 'fosfatase_alcalina',
    label: 'Fosfatase Alcalina',
    unit: 'U/L',
    placeholder: '20 - 150',
    referenceValues: { dog: '20 a 150', cat: '10 a 150' }
  },
  {
    name: 'colesterol',
    label: 'Colesterol',
    unit: 'mg/dL',
    placeholder: '125 - 270',
    referenceValues: { dog: '125 a 270', cat: '95 a 130' }
  },
  {
    name: 'triglicerides',
    label: 'Triglicérides',
    unit: 'mg/dL',
    placeholder: '26 - 115',
    referenceValues: { dog: '26 a 115', cat: '20 a 150' }
  },
  {
    name: 'albumina',
    label: 'Albumina',
    unit: 'g/dL',
    placeholder: '2.6 - 3.9',
    referenceValues: { dog: '2,6 a 3,9', cat: '2,6 a 4,3' }
  },
  {
    name: 'ggt',
    label: 'GGT',
    unit: 'U/L',
    placeholder: 'até 10',
    referenceValues: { dog: 'até 10', cat: '2,0 a 25' }
  },
  {
    name: 'fosforo',
    label: 'Fósforo',
    unit: 'mg/dL',
    placeholder: '2.5 - 5.5',
    referenceValues: { dog: '2,5 a 5,5', cat: '2,6 a 9,2' }
  },
  {
    name: 'glicose',
    label: 'Glicose',
    unit: 'mg/dL',
    placeholder: '60 - 110',
    referenceValues: { dog: '60 a 110', cat: '70 a 110' }
  },
  {
    name: 'bilirrubinas_totais',
    label: 'Bilirrubinas Totais',
    unit: 'mg/dL',
    placeholder: '0.1 - 0.5',
    referenceValues: { dog: '0,1 a 0,5', cat: '0,1 a 0,70' }
  },
  {
    name: 'bilirrubina_indireta',
    label: 'Bilirrubina Indireta',
    unit: 'mg/dL',
    placeholder: '0.01 - 0.49',
    referenceValues: { dog: '0,01 a 0,49', cat: '0,01 a 0,50' }
  },
  {
    name: 'bilirrubina_direta',
    label: 'Bilirrubina Direta',
    unit: 'mg/dL',
    placeholder: '0.06 - 0.12',
    referenceValues: { dog: '0,06 a 0,12', cat: '0,04 a 0,30' }
  }
]

// Group fields by category
const fieldGroups = [
  {
    title: 'Função Renal',
    fields: biochemistryFields.filter(f => ['ureia', 'creatinina'].includes(f.name))
  },
  {
    title: 'Função Hepática',
    fields: biochemistryFields.filter(f => ['alt', 'fosfatase_alcalina', 'ggt', 'bilirrubinas_totais', 'bilirrubina_indireta', 'bilirrubina_direta'].includes(f.name))
  },
  {
    title: 'Metabolismo',
    fields: biochemistryFields.filter(f => ['glicose', 'colesterol', 'triglicerides'].includes(f.name))
  },
  {
    title: 'Proteínas e Eletrólitos',
    fields: biochemistryFields.filter(f => ['albumina', 'fosforo'].includes(f.name))
  }
]

interface BiochemistrySectionProps {
  register: UseFormRegister<Record<string, any>>
  errors: FieldErrors<any>
  isOpen: boolean
  onToggle: () => void
}

export function BiochemistrySection({ register, errors, isOpen, onToggle }: BiochemistrySectionProps) {
  return (
    <div className="form-section">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left"
      >
        <div className="flex items-center">
          <div className="w-1 h-6 bg-blue-500 dark:bg-blue-400 rounded-full mr-3"></div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Bioquímica Sanguínea</h2>
        </div>
        <span className="text-gray-400 dark:text-gray-500">
          {isOpen ? '−' : '+'}
        </span>
      </button>
      
      {isOpen && (
        <div className="mt-6 space-y-8">
          {fieldGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-md font-medium text-gray-800 dark:text-gray-200 mb-4 pb-2 border-b border-gray-200 dark:border-gray-600">
                {group.title}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.fields.map((field) => (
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
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      <span className="font-medium">Ref (Cão):</span> {field.referenceValues.dog}
                      <br />
                      <span className="font-medium">Ref (Gato):</span> {field.referenceValues.cat}
                    </div>
                    {errors[field.name] && (
                      <p className="text-red-500 text-sm">{String(errors[field.name]?.message)}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          
          <div className="mt-4 p-3 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>Interpretação:</strong> Os valores de referência podem variar conforme a metodologia e equipamento utilizado. Sempre considere a história clínica do paciente.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}