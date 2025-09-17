import { FieldErrors, UseFormRegister } from 'react-hook-form'

interface DimerDSectionProps {
  register: UseFormRegister<Record<string, any>>
  errors: FieldErrors<any>
  isOpen: boolean
  onToggle: () => void
}

export function DimerDSection({ register, errors, isOpen, onToggle }: DimerDSectionProps) {
  return (
    <div className="form-section">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left"
      >
        <div className="flex items-center">
          <div className="w-1 h-6 bg-green-500 dark:bg-green-400 rounded-full mr-3"></div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Exame Dímero-D</h2>
        </div>
        <span className="text-gray-400 dark:text-gray-500">
          {isOpen ? '−' : '+'}
        </span>
      </button>

      {isOpen && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Material Utilizado
                </label>
                <input
                  type="text"
                  {...register('dimero_d_material' as any)}
                  className="input-field"
                  defaultValue="PLASMA"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Metodologia
                </label>
                <input
                  type="text"
                  {...register('dimero_d_metodologia' as any)}
                  className="input-field"
                  defaultValue="IMUNOENSAIO DE FLUORESCÊNCIA QUANTITATIVA"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Resultado
                  <span className="text-gray-500 dark:text-gray-400 font-normal"> (µg/mL)</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  {...register('dimero_d_resultado' as any, {
                    min: { value: 0, message: 'Valor deve ser positivo' },
                    setValueAs: (value: string) => value === '' ? undefined : parseFloat(value)
                  })}
                  className="input-field"
                  placeholder="0.00"
                />
                {errors.dimero_d_resultado && (
                  <p className="text-red-500 text-sm mt-1">{String(errors.dimero_d_resultado?.message)}</p>
                )}
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
              <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-3">Valores de Referência</h4>
              <div className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-green-700">&lt; 0,3 µg/mL</span>
                  <span className="font-medium">NORMAL</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-700">&gt; 0,3 µg/mL</span>
                  <span className="font-medium">ALTERADO</span>
                </div>
              </div>

              <h5 className="font-medium text-gray-800 dark:text-gray-200 mt-4 mb-2">Interpretação</h5>
              <div className="text-xs space-y-1">
                <div>
                  <span className="font-medium">0 - 0,25 µg/mL:</span> plasma normal em paciente saudável
                </div>
                <div>
                  <span className="font-medium">2,5 - 5 µg/mL:</span> pode ocorrer inflamação ou pós operatório
                </div>
                <div>
                  <span className="font-medium">&gt; 5 µg/mL:</span> fortemente sugestivo de trombose, CIVD ou doenças graves
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-xs text-blue-700 dark:text-blue-300">
              <strong>Referência:</strong>
              <br />1 - Kaneko, JJ et al. Clinical Biochemistry of domestic animals. Academic, 2008.
              <br />2 - Cornell University - Animal Health Diagnostic Center, 2016.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}