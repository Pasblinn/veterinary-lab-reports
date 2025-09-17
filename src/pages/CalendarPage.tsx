import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar } from '../components/Calendar'
import { CalendarIcon, EyeIcon, UserIcon } from '../components/icons'
import { getExamTypeColor } from '../utils/colorSchemes'

interface Laudo {
  id: number
  paciente_id: number
  tipo_laudo: string
  dados_json: string
  created_at: string
  updated_at: string
  printed?: boolean
  printed_at?: string
  pdf_path?: string
  data_exame?: string
  tipo_exame?: string
  medico_responsavel?: string
  paciente: {
    id: number
    paciente: string
    especie?: string
    tutor?: string
  }
}

export default function CalendarPage() {
  const [laudos, setLaudos] = useState<Laudo[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [laudosByDate, setLaudosByDate] = useState<Record<string, Laudo[]>>({})

  useEffect(() => {
    loadLaudos()
  }, [])

  const loadLaudos = async () => {
    try {
      setLoading(true)
      const result = await window.electronAPI.laudo.getAll({ page: 1, limit: 1000 }) // Carregar todos os laudos
      setLaudos(result.laudos || result) // Compatibilidade com diferentes formatos de resposta
    } catch (error) {
      console.error('Error loading laudos:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Organizar laudos por data
    const grouped: Record<string, Laudo[]> = {}

    laudos.forEach(laudo => {
      // Parse dos dados JSON para obter a data do exame
      let dataExame = laudo.created_at // fallback para created_at
      try {
        const dadosLaudo = JSON.parse(laudo.dados_json || '{}')
        if (dadosLaudo.data_exame) {
          dataExame = dadosLaudo.data_exame
        }
      } catch (error) {
        console.error('Error parsing dados_json for date:', error)
      }

      const dateKey = dataExame.split('T')[0] // Extrair apenas a data (YYYY-MM-DD)
      if (!grouped[dateKey]) {
        grouped[dateKey] = []
      }

      // Criar um laudo transformado com os dados corretos
      const transformedLaudo = {
        ...laudo,
        data_exame: dataExame,
        tipo_exame: (() => {
          try {
            const dadosLaudo = JSON.parse(laudo.dados_json || '{}')
            return dadosLaudo.tipo_exame || laudo.tipo_laudo
          } catch {
            return laudo.tipo_laudo
          }
        })(),
        medico_responsavel: (() => {
          try {
            const dadosLaudo = JSON.parse(laudo.dados_json || '{}')
            return dadosLaudo.medico_responsavel || ''
          } catch {
            return ''
          }
        })()
      }

      grouped[dateKey].push(transformedLaudo)
    })

    setLaudosByDate(grouped)
  }, [laudos])

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
  }

  const getSelectedDateLaudos = () => {
    if (!selectedDate) return []
    const dateKey = selectedDate.toISOString().split('T')[0]
    return laudosByDate[dateKey] || []
  }


  const getTotalLaudosInMonth = () => {
    if (!selectedDate) return 0
    const currentMonth = selectedDate.getMonth()
    const currentYear = selectedDate.getFullYear()

    return laudos.filter(laudo => {
      const dataExame = laudo.data_exame || laudo.created_at
      const laudoDate = new Date(dataExame)
      return laudoDate.getMonth() === currentMonth && laudoDate.getFullYear() === currentYear
    }).length
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Agenda de Laudos</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Visualize os laudos organizados por data de exame
        </p>
      </div>

      {/* Stats */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card p-6">
            <div className="flex items-center">
              <CalendarIcon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total de Laudos</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{laudos.length}</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center">
              <UserIcon className="h-8 w-8 text-green-600 dark:text-green-400" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {selectedDate ? `Este Mês (${selectedDate.toLocaleDateString('pt-BR', { month: 'long' })})` : 'Este Mês'}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{getTotalLaudosInMonth()}</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center">
              <EyeIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Dia Selecionado</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {selectedDate ? getSelectedDateLaudos().length : 0}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Calendar and Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          {loading ? (
            <div className="card p-6 flex items-center justify-center h-96">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <Calendar
              selectedDate={selectedDate || undefined}
              onDateSelect={handleDateSelect}
              laudosByDate={laudosByDate}
            />
          )}
        </div>

        {/* Selected Date Details */}
        <div className="space-y-6">
          {/* Date Info */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {selectedDate ? (
                <>
                  {selectedDate.toLocaleDateString('pt-BR', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </>
              ) : (
                'Selecione uma data'
              )}
            </h3>

            {selectedDate ? (
              <div className="space-y-2">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>{getSelectedDateLaudos().length}</strong> laudo{getSelectedDateLaudos().length !== 1 ? 's' : ''} nesta data
                </p>

                {getSelectedDateLaudos().length > 0 && (
                  <div className="pt-2">
                    <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                      {getSelectedDateLaudos().slice(0, 3).map(laudo => (
                        <div key={laudo.id} className="flex items-center justify-between">
                          <span className="truncate">{laudo.paciente.paciente}</span>
                          <span className={`ml-2 text-xs px-2 py-1 rounded ${getExamTypeColor(laudo.tipo_exame || 'Exame').badge}`}>
                            {laudo.tipo_exame || 'Exame'}
                          </span>
                        </div>
                      ))}
                      {getSelectedDateLaudos().length > 3 && (
                        <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                          +{getSelectedDateLaudos().length - 3} mais
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Clique em uma data no calendário para ver os laudos
              </p>
            )}
          </div>

          {/* Laudos List for Selected Date */}
          {selectedDate && getSelectedDateLaudos().length > 0 && (
            <div className="card p-6">
              <h4 className="text-md font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Laudos do Dia
              </h4>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {getSelectedDateLaudos().map(laudo => (
                  <div key={laudo.id} className="border border-gray-200 dark:border-gray-600 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h5 className="font-medium text-gray-900 dark:text-gray-100 truncate">
                          {laudo.paciente.paciente}
                        </h5>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {laudo.paciente.especie} • {laudo.paciente.tutor || 'Sem tutor'}
                        </p>
                        <span className={`inline-flex items-center text-xs px-2 py-1 rounded-full font-medium mt-1 ${getExamTypeColor(laudo.tipo_exame || 'Exame').badge}`}>
                          {laudo.tipo_exame || 'Exame Laboratorial'}
                        </span>
                        {laudo.medico_responsavel && (
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Dr(a). {laudo.medico_responsavel}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center space-x-2 ml-3">
                        <Link
                          to={`/laudos/edit/${laudo.id}`}
                          className="p-1.5 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded"
                          title="Visualizar/Editar"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="card p-6">
            <h4 className="text-md font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Ações Rápidas
            </h4>

            <div className="space-y-3">
              <Link
                to="/laudos/new"
                className="flex items-center w-full p-3 text-left bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-900/30 rounded-lg transition-colors"
              >
                <CalendarIcon className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3" />
                <span className="font-medium text-primary-700 dark:text-primary-300">Novo Laudo</span>
              </Link>

              <Link
                to="/laudos"
                className="flex items-center w-full p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <EyeIcon className="h-5 w-5 text-gray-600 dark:text-gray-400 mr-3" />
                <span className="font-medium text-gray-700 dark:text-gray-300">Todos os Laudos</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}