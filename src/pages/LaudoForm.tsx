import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useParams, useNavigate } from 'react-router-dom'
import { PatientSelector } from '../components/PatientSelector'
import { HematologySection } from '../components/form/HematologySection'
import { DifferentialSection } from '../components/form/DifferentialSection'
import { BiochemistrySection } from '../components/form/BiochemistrySection'
import { BloodTypingSection } from '../components/form/BloodTypingSection'
import { DimerDSection } from '../components/form/DimerDSection'
import { useAutoSave } from '../hooks/useAutoSave'

interface LaudoFormData {
  paciente_id: number
  data_exame: string
  medico_responsavel: string
  tipo_exame: string
  descricao_exame: string
  
  // Hematologia
  eritrocitos?: number
  hemoglobina?: number
  hematocrito?: number
  vcm?: number
  chcm?: number
  proteina_total?: number
  leucocitos_totais?: number
  
  // Diferencial leucocitário
  linfocitos_rel?: number
  linfocitos_abs?: number
  monocitos_rel?: number
  monocitos_abs?: number
  segmentados_rel?: number
  segmentados_abs?: number
  eosinofilos_rel?: number
  eosinofilos_abs?: number
  bastonetes_rel?: number
  bastonetes_abs?: number
  basofilos_rel?: number
  basofilos_abs?: number
  linfocitos_atipicos_rel?: number
  linfocitos_atipicos_abs?: number
  
  // Plaquetas
  plaquetas?: number
  
  // Bioquímica
  ureia?: number
  creatinina?: number
  alt?: number
  fosfatase_alcalina?: number
  colesterol?: number
  triglicerides?: number
  albumina?: number
  ggt?: number
  fosforo?: number
  glicose?: number
  bilirrubinas_totais?: number
  bilirrubina_indireta?: number
  bilirrubina_direta?: number

  // Tipagem Sanguínea - Cão
  tipagem_cao_material?: string
  tipagem_cao_metodologia?: string
  tipagem_cao_resultado?: string

  // Tipagem Sanguínea - Gato
  tipagem_gato_material?: string
  tipagem_gato_metodologia?: string
  tipagem_gato_resultado?: string

  // Dímero-D
  dimero_d_material?: string
  dimero_d_metodologia?: string
  dimero_d_resultado?: number

  // Conclusão
  conclusao: string
  observacoes: string
}

export default function LaudoForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [sections, setSections] = useState({
    patient: true,
    hematology: false,
    differential: false,
    biochemistry: false,
    bloodtyping: false,
    dimerd: false,
    conclusion: false
  })

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isDirty }
  } = useForm<LaudoFormData>({
    mode: 'onChange',
    defaultValues: {
      data_exame: new Date().toISOString().split('T')[0],
      tipo_exame: 'Hemograma + Bioquímica',
      medico_responsavel: '',
      conclusao: '',
      observacoes: ''
    }
  })

  const formData = watch()
  const isEdit = Boolean(id)

  // Re-habilitar auto-save
  useAutoSave(formData, id, isDirty)

  // Hook para garantir que campos nunca fiquem presos
  useEffect(() => {
    const forceEnableInputs = () => {
      const form = document.getElementById('laudo-form')
      if (form) {
        const inputs = form.querySelectorAll('input, textarea, select')
        inputs.forEach((input: any) => {
          // Não desabilitar campos, apenas usar visual
          if (input.disabled) {
            input.disabled = false
          }
          // Manter readonly apenas para campos que devem ser
          if (input.readOnly && !input.dataset.shouldBeReadonly) {
            input.readOnly = false
          }
        })
      }
    }

    // Executar periodicamente para garantir que campos não fiquem presos
    const interval = setInterval(forceEnableInputs, 200)

    // Timeout de segurança para resetar loading
    if (loading) {
      const timeout = setTimeout(() => {
        setLoading(false)
      }, 3000)
      return () => {
        clearTimeout(timeout)
        clearInterval(interval)
      }
    }

    return () => clearInterval(interval)
  }, [loading])

  useEffect(() => {
    // Limpar estado sempre que o componente for montado ou ID mudar
    setLoading(false)
    setSelectedPatient(null)

    if (id) {
      loadLaudo(parseInt(id))
    } else {
      // Reset completo do formulário para novo laudo
      reset({
        data_exame: new Date().toISOString().split('T')[0],
        tipo_exame: 'Hemograma + Bioquímica',
        medico_responsavel: '',
        conclusao: '',
        observacoes: ''
      })
    }
  }, [id, reset])

  const loadLaudo = async (laudoId: number) => {
    try {
      setLoading(true)
      const laudo = await window.electronAPI.laudo.getByIdWithPaciente(laudoId)
      
      if (laudo) {
        setSelectedPatient(laudo.paciente)

        // Parse dos dados JSON do laudo
        const dadosLaudo = JSON.parse(laudo.dados_json)

        // Reformatar dados para o formulário
        const formData = {
          paciente_id: laudo.paciente_id,
          data_exame: dadosLaudo.data_exame,
          medico_responsavel: dadosLaudo.medico_responsavel,
          tipo_exame: dadosLaudo.tipo_exame || laudo.tipo_laudo,
          ...dadosLaudo
        }

        // Reset do formulário
        reset(formData)

        // Garantir que loading seja resetado e campos habilitados
        setTimeout(() => {
          setLoading(false)
          const form = document.getElementById('laudo-form')
          if (form) {
            const inputs = form.querySelectorAll('input, textarea, select')
            inputs.forEach((input: any) => {
              input.disabled = false
              if (!input.dataset.shouldBeReadonly) {
                input.readOnly = false
              }
            })
          }
        }, 50)
      }
    } catch (error) {
      console.error('Error loading laudo:', error)
      setLoading(false)
    }
  }

  const onSubmit = async (data: LaudoFormData) => {
    try {
      setLoading(true)

      if (!selectedPatient) {
        alert('Por favor, selecione um paciente')
        return
      }

      // Preparar dados no formato esperado pelo backend
      const { paciente_id, data_exame, medico_responsavel, tipo_exame, ...dadosExame } = data

      // Mapear tipo_exame para tipo_laudo válido no banco
      const mapTipoLaudo = (tipoExame: string): string => {
        switch (tipoExame.toLowerCase()) {
          case 'hemograma':
            return 'hemograma'
          case 'bioquímica':
          case 'bioquimico':
            return 'bioquimico'
          case 'hemograma + bioquímica':
          case 'hemograma bioquímica':
            return 'hemograma_bioquimico'
          case 'urinálise':
            return 'urinálise'
          case 'hemogasometria':
            return 'hemogasometria'
          case 'cultura e bacterioscopia':
          case 'cultura bacterioscopia':
            return 'cultura_bacterioscopia'
          case 'tipagem sanguínea - cães':
          case 'tipagem cães':
            return 'tipagem_caes'
          case 'tipagem sanguínea - gatos':
          case 'tipagem gatos':
            return 'tipagem_gatos'
          case 'dímero-d':
          case 'dimero d':
            return 'dimero_d'
          default:
            return 'hemograma_bioquimico' // Default para compatibilidade
        }
      }

      const formattedData = {
        paciente_id: selectedPatient.id,
        tipo_laudo: mapTipoLaudo(tipo_exame),
        dados_json: JSON.stringify({
          data_exame,
          medico_responsavel,
          tipo_exame,
          ...dadosExame
        })
      }

      let success = false
      if (isEdit) {
        await window.electronAPI.laudo.update(parseInt(id!), formattedData)
        success = true
      } else {
        await window.electronAPI.laudo.create(formattedData)
        success = true
      }

      // Só navegar se foi sucesso
      if (success) {
        navigate('/laudos')
      }
    } catch (error: any) {
      console.error('Error saving laudo:', error)
      console.error('Error details:', error?.message || error)
      alert(`Erro ao salvar laudo: ${error?.message || error}`)
    } finally {
      // Reset loading de forma mais robusta
      setTimeout(() => {
        setLoading(false)
        // Force todos os campos a serem habilitados
        const form = document.getElementById('laudo-form')
        if (form) {
          const inputs = form.querySelectorAll('input, textarea, select')
          inputs.forEach((input: any) => {
            input.disabled = false
            input.readOnly = false
          })
        }
      }, 100)
    }
  }

  const toggleSection = (section: keyof typeof sections) => {
    setSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  // Auto-calculate absolute values when leucocitos_totais or relative values change
  useEffect(() => {
    if (formData.leucocitos_totais) {
      const relativeFields = [
        'linfocitos_rel', 'monocitos_rel', 'segmentados_rel', 'eosinofilos_rel',
        'bastonetes_rel', 'basofilos_rel', 'linfocitos_atipicos_rel'
      ]
      
      relativeFields.forEach(relField => {
        const absField = relField.replace('_rel', '_abs') as keyof LaudoFormData
        const relValue = formData[relField as keyof LaudoFormData] as number
        
        if (relValue !== undefined && formData.leucocitos_totais) {
          const absValue = Math.round(formData.leucocitos_totais * (relValue / 100))
          setValue(absField, absValue)
        }
      })
    }
  }, [formData.leucocitos_totais, formData.linfocitos_rel, formData.monocitos_rel, 
      formData.segmentados_rel, formData.eosinofilos_rel, formData.bastonetes_rel, 
      formData.basofilos_rel, formData.linfocitos_atipicos_rel, setValue])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            {isEdit ? 'Editar Laudo' : 'Novo Laudo'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {isEdit ? 'Edite as informações do laudo' : 'Preencha os dados do laudo laboratorial'}
          </p>
        </div>
        
        <div className="flex space-x-3">
          <button
            type="button"
            onClick={() => navigate('/laudos')}
            className="btn-secondary"
          >
            Cancelar
          </button>
          <button
            type="submit"
            form="laudo-form"
            className={`btn-primary ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={(e) => {
              if (loading) {
                e.preventDefault()
                return
              }
            }}
          >
            {loading ? 'Salvando...' : isEdit ? 'Atualizar' : 'Salvar'}
          </button>
        </div>
      </div>

      <form id="laudo-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Dados do Paciente */}
        <div className="form-section">
          <button
            type="button"
            onClick={() => toggleSection('patient')}
            className="flex items-center justify-between w-full text-left"
          >
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Dados do Paciente</h2>
            <span className="text-gray-400 dark:text-gray-500">
              {sections.patient ? '−' : '+'}
            </span>
          </button>
          
          {sections.patient && (
            <div className="mt-6 space-y-4">
              <PatientSelector
                selectedPatient={selectedPatient}
                onPatientSelect={setSelectedPatient}
                disabled={isEdit}
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Data do Exame *
                  </label>
                  <input
                    type="date"
                    {...register('data_exame', { required: 'Data do exame é obrigatória' })}
                    className="input-field"
                  />
                  {errors.data_exame && (
                    <p className="text-red-500 text-sm mt-1">{errors.data_exame.message}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Médico Responsável
                  </label>
                  <input
                    type="text"
                    {...register('medico_responsavel')}
                    className="input-field"
                    placeholder="Dr(a). Nome do veterinário"
                  />
                </div>
                
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Descrição do Exame
                </label>
                <textarea
                  {...register('descricao_exame')}
                  className="input-field"
                  rows={3}
                  placeholder="Descrição detalhada dos exames solicitados..."
                />
              </div>
            </div>
          )}
        </div>

        {/* Exame Hematológico */}
        <HematologySection
          register={register as any}
          errors={errors}
          isOpen={sections.hematology}
          onToggle={() => toggleSection('hematology')}
        />

        {/* Diferencial Leucocitário */}
        <DifferentialSection
          register={register as any}
          errors={errors}
          watch={watch}
          isOpen={sections.differential}
          onToggle={() => toggleSection('differential')}
        />

        {/* Bioquímica */}
        <BiochemistrySection
          register={register as any}
          errors={errors}
          isOpen={sections.biochemistry}
          onToggle={() => toggleSection('biochemistry')}
        />

        {/* Tipagem Sanguínea */}
        <BloodTypingSection
          register={register as any}
          errors={errors}
          isOpen={sections.bloodtyping}
          onToggle={() => toggleSection('bloodtyping')}
        />

        {/* Dímero-D */}
        <DimerDSection
          register={register as any}
          errors={errors}
          isOpen={sections.dimerd}
          onToggle={() => toggleSection('dimerd')}
        />

        {/* Conclusão */}
        <div className="form-section">
          <button
            type="button"
            onClick={() => toggleSection('conclusion')}
            className="flex items-center justify-between w-full text-left"
          >
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Conclusão e Observações</h2>
            <span className="text-gray-400 dark:text-gray-500">
              {sections.conclusion ? '−' : '+'}
            </span>
          </button>
          
          {sections.conclusion && (
            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Conclusão
                </label>
                <textarea
                  {...register('conclusao')}
                  className="input-field"
                  rows={4}
                  placeholder="Interpretação dos resultados e conclusão do exame..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Observações
                </label>
                <textarea
                  {...register('observacoes')}
                  className="input-field"
                  rows={3}
                  placeholder="Observações adicionais, recomendações, etc..."
                />
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  )
}