import { FieldErrors, UseFormRegister } from 'react-hook-form'

interface BloodTypingSectionProps {
  register: UseFormRegister<Record<string, any>>
  errors: FieldErrors<any>
  isOpen: boolean
  onToggle: () => void
}

export function BloodTypingSection({ register, errors, isOpen, onToggle }: BloodTypingSectionProps) {
  return (
    <div className="form-section">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left"
      >
        <div className="flex items-center">
          <div className="w-1 h-6 bg-purple-500 dark:bg-purple-400 rounded-full mr-3"></div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Tipagem Sanguínea</h2>
        </div>
        <span className="text-gray-400 dark:text-gray-500">
          {isOpen ? '−' : '+'}
        </span>
      </button>

      {isOpen && (
        <div className="mt-6 space-y-6">
          {/* Tipagem Sanguínea de Cão */}
          <div>
            <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-3 pb-2 border-b border-gray-200 dark:border-gray-600">
              Tipagem Sanguínea de Cão
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Material Utilizado
                  </label>
                  <input
                    type="text"
                    {...register('tipagem_cao_material' as any)}
                    className="input-field"
                    defaultValue="SANGUE TOTAL EM EDTA"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Metodologia
                  </label>
                  <input
                    type="text"
                    {...register('tipagem_cao_metodologia' as any)}
                    className="input-field"
                    defaultValue="ENSAIO IMONOCROMATOGRÁFICO"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Resultado - Grupo Sanguíneo Tipo
                  </label>
                  <select {...register('tipagem_cao_resultado' as any)} className="input-field">
                    <option value="">Selecione...</option>
                    <option value="DEA1 +">DEA1 +</option>
                    <option value="DEA1 -">DEA1 -</option>
                  </select>
                  {errors.tipagem_cao_resultado && (
                    <p className="text-red-500 text-sm mt-1">{String(errors.tipagem_cao_resultado?.message)}</p>
                  )}
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-3">Tabela de Compatibilidade</h4>

                <div className="mb-4">
                  <h5 className="text-sm font-medium text-green-700 mb-2">COMPATÍVEL</h5>
                  <div className="text-xs space-y-1">
                    <div className="grid grid-cols-2 gap-2">
                      <span className="font-medium">DOADOR</span>
                      <span className="font-medium">RECEPTOR</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <span>DEA1 -</span>
                      <span>DEA1 -</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <span>DEA1 -</span>
                      <span>DEA1 +</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <span>DEA1 +</span>
                      <span>DEA1 +</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-medium text-red-700 mb-2">INCOMPATÍVEL</h5>
                  <div className="text-xs space-y-1">
                    <div className="grid grid-cols-2 gap-2">
                      <span className="font-medium">DOADOR</span>
                      <span className="font-medium">RECEPTOR</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <span>DEA1 +</span>
                      <span>DEA1 -</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Comentários:</strong> Dos antígenos eritrocitários caninos, o DEA1 é o mais antigênico e clinicamente importante, podendo causar reações transfusionais em caso de incompatibilidade. Em pacientes que necessitam de transfusões sanguíneas sucessivas, é aconselhável realizar teste de compatibilidade sanguínea (cross match) a fim de assegurar maior segurança ao procedimento transfusional.
              </p>
              <p className="text-xs text-blue-700 mt-2">
                <strong>Referência:</strong> GIGER, U.; RAJ, K.; ACERON, N. (2014). DEA 1 Expression on Dog Erythrocytes Analyzed by Immunochromatographic Technique. J Vet Intern Med, 28: 583-589.
              </p>
            </div>
          </div>

          {/* Tipagem Sanguínea de Gato */}
          <div>
            <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-3 pb-2 border-b border-gray-200 dark:border-gray-600">
              Tipagem Sanguínea de Gato
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Material Utilizado
                  </label>
                  <input
                    type="text"
                    {...register('tipagem_gato_material' as any)}
                    className="input-field"
                    defaultValue="SANGUE TOTAL EM EDTA"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Metodologia
                  </label>
                  <input
                    type="text"
                    {...register('tipagem_gato_metodologia' as any)}
                    className="input-field"
                    defaultValue="ENSAIO IMONOCROMATOGRÁFICO"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Resultado - Grupo Sanguíneo Tipo
                  </label>
                  <select {...register('tipagem_gato_resultado' as any)} className="input-field">
                    <option value="">Selecione...</option>
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="AB">AB</option>
                  </select>
                  {errors.tipagem_gato_resultado && (
                    <p className="text-red-500 text-sm mt-1">{String(errors.tipagem_gato_resultado?.message)}</p>
                  )}
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-3">Tabela de Compatibilidade</h4>

                <div>
                  <h5 className="text-sm font-medium text-green-700 mb-2">COMPATÍVEL</h5>
                  <div className="text-xs space-y-1">
                    <div className="grid grid-cols-2 gap-2">
                      <span className="font-medium">DOADOR</span>
                      <span className="font-medium">RECEPTOR</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <span>A</span>
                      <span>A</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <span>AB</span>
                      <span>AB</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <span>B</span>
                      <span>B</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <span>A* ou B*</span>
                      <span>AB</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Comentários:</strong> Nos gatos têm sido descritos três grupos sanguíneos: Tipo A, Tipo B e Tipo AB. Esses grupos são herdados como traços autossômicos simples, com o tipo A dominante sobre o tipo B. A maioria dos gatos tem antígeno A na membrana dos eritrócitos e cerca de 1-3% têm títulos de anticorpos anti-B. Todos os gatos do tipo B têm naturalmente altos títulos de anticorpos anti-A.
              </p>
              <p className="text-xs text-blue-700 mt-2">
                <strong>Referência:</strong> GIGER, U.; RAJ, K.; ACERON, N. (2014). DEA 1 Expression on Dog Erythrocytes Analyzed by Immunochromatographic Technique. J Vet Intern Med, 28: 583-589.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}