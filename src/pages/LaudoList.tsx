import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  PrinterIcon,
  DocumentTextIcon
} from '../components/icons'
import { getExamTypeColor, getAnimalTypeColor } from '../utils/colorSchemes'

interface SearchFilters {
  patientName: string
  dateFrom: string
  dateTo: string
  species: string
  veterinarian: string
}

interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

export default function LaudoList() {
  const [laudos, setLaudos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<SearchFilters>({
    patientName: '',
    dateFrom: '',
    dateTo: '',
    species: '',
    veterinarian: ''
  })
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0
  })
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    loadLaudos()
  }, [pagination.page, pagination.limit])

  useEffect(() => {
    // Reset to first page when filters change
    if (pagination.page !== 1) {
      setPagination(prev => ({ ...prev, page: 1 }))
    } else {
      loadLaudos()
    }
  }, [filters])

  const loadLaudos = async () => {
    try {
      setLoading(true)
      
      // Check if any filters are applied
      const hasFilters = Object.values(filters).some(value => value.trim() !== '')
      
      let result: any
      if (hasFilters) {
        // Use search with filters
        result = await window.electronAPI.laudo.search({
          pacienteName: filters.patientName || undefined,
          dateFrom: filters.dateFrom || undefined,
          dateTo: filters.dateTo || undefined,
          species: filters.species || undefined,
          veterinarian: filters.veterinarian || undefined
        })
        
        // For search results, manually paginate
        const startIndex = (pagination.page - 1) * pagination.limit
        const endIndex = startIndex + pagination.limit
        const paginatedLaudos = result.slice(startIndex, endIndex)
        
        setLaudos(paginatedLaudos)
        setPagination(prev => ({
          ...prev,
          total: result.length,
          totalPages: Math.ceil(result.length / pagination.limit)
        }))
      } else {
        // Use getAll with pagination
        result = await window.electronAPI.laudo.getAll({
          page: pagination.page,
          limit: pagination.limit
        })
        
        setLaudos(result.laudos)
        setPagination(prev => ({
          ...prev,
          total: result.total,
          totalPages: Math.ceil(result.total / pagination.limit)
        }))
      }
    } catch (error) {
      console.error('Error loading laudos:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: number, patientName: string) => {
    if (window.confirm(`Tem certeza que deseja excluir o laudo do paciente "${patientName}"?`)) {
      try {
        await window.electronAPI.laudo.delete(id)
        loadLaudos()
      } catch (error) {
        console.error('Error deleting laudo:', error)
        alert('Erro ao excluir laudo')
      }
    }
  }

  const handlePrint = async (id: number) => {
    try {
      setLoading(true)
      const excelPath = await window.electronAPI.excel.generate(id)
      alert(`Arquivo Excel gerado com sucesso em: ${excelPath}`)
      loadLaudos() // Reload to update printed status
    } catch (error) {
      console.error('Error generating Excel:', error)
      alert('Erro ao gerar arquivo Excel')
    } finally {
      setLoading(false)
    }
  }

  const resetFilters = () => {
    setFilters({
      patientName: '',
      dateFrom: '',
      dateTo: '',
      species: '',
      veterinarian: ''
    })
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR')
  }

  const hasActiveFilters = Object.values(filters).some(value => value.trim() !== '')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Laudos Laboratoriais</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {pagination.total} laudo{pagination.total !== 1 ? 's' : ''} encontrado{pagination.total !== 1 ? 's' : ''}
          </p>
        </div>
        
        <Link to="/laudos/new" className="btn-primary">
          <PlusIcon className="h-5 w-5 mr-2" />
          Novo Laudo
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Pesquisar Laudos</h2>
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            {showFilters ? 'Ocultar Filtros' : 'Mostrar Filtros'}
          </button>
        </div>

        <div className="space-y-4">
          {/* Quick Search */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nome do paciente..."
              value={filters.patientName}
              onChange={(e) => setFilters({ ...filters, patientName: e.target.value })}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Data Inicial
                </label>
                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
                  className="input-field"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Data Final
                </label>
                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
                  className="input-field"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Espécie
                </label>
                <select
                  value={filters.species}
                  onChange={(e) => setFilters({ ...filters, species: e.target.value })}
                  className="input-field"
                >
                  <option value="">Todas as espécies</option>
                  <option value="Cão">Cão</option>
                  <option value="Gato">Gato</option>
                  <option value="Outro">Outro</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Veterinário
                </label>
                <input
                  type="text"
                  placeholder="Nome do veterinário"
                  value={filters.veterinarian}
                  onChange={(e) => setFilters({ ...filters, veterinarian: e.target.value })}
                  className="input-field"
                />
              </div>
            </div>
          )}

          {/* Filter Actions */}
          {hasActiveFilters && (
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Filtros ativos: {Object.values(filters).filter(v => v.trim() !== '').length}
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm text-gray-600 hover:text-gray-800"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : laudos.length > 0 ? (
        <>
          {/* Table */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Paciente
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Data do Exame
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Espécie
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Tipo de Exame
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Médico
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {laudos.map((laudo) => {
                    // Parse dos dados JSON para obter informações do exame
                    let dadosLaudo: any = {}
                    try {
                      dadosLaudo = JSON.parse(laudo.dados_json || '{}')
                    } catch (error) {
                      console.error('Error parsing dados_json:', error)
                    }

                    return (
                      <tr key={laudo.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="font-medium text-gray-900 dark:text-gray-100">{laudo.paciente.paciente}</div>
                            {laudo.paciente.tutor && (
                              <div className="text-sm text-gray-500 dark:text-gray-400">Tutor: {laudo.paciente.tutor}</div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                          {formatDate(dadosLaudo.data_exame || laudo.created_at)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {laudo.paciente.especie ? (
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getAnimalTypeColor(laudo.paciente.especie).badge}`}>
                              {laudo.paciente.especie}
                            </span>
                          ) : (
                            <span className="text-sm text-gray-500 dark:text-gray-400">N/A</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {laudo.tipo_laudo ? (
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getExamTypeColor(laudo.tipo_laudo).badge}`}>
                              {dadosLaudo.tipo_exame || laudo.tipo_laudo}
                            </span>
                          ) : (
                            <span className="text-sm text-gray-500 dark:text-gray-400">N/A</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                          {dadosLaudo.medico_responsavel || 'N/A'}
                        </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {laudo.printed ? (
                            <div className="flex items-center text-green-600">
                              <PrinterIcon className="h-4 w-4 mr-1" />
                              <span className="text-sm">Exportado</span>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-500 dark:text-gray-400">Não exportado</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <Link
                            to={`/laudos/edit/${laudo.id}`}
                            className="text-primary-600 hover:text-primary-900"
                            title="Editar"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => handlePrint(laudo.id)}
                            className="text-green-600 hover:text-green-900"
                            title="Exportar para Excel"
                          >
                            <PrinterIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(laudo.id, laudo.paciente.paciente)}
                            className="text-red-600 hover:text-red-900"
                            title="Excluir"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Mostrando {(pagination.page - 1) * pagination.limit + 1} a{' '}
                {Math.min(pagination.page * pagination.limit, pagination.total)} de{' '}
                {pagination.total} resultados
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                  disabled={pagination.page === 1}
                  className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Anterior
                </button>
                
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Página {pagination.page} de {pagination.totalPages}
                </span>
                
                <button
                  onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                  disabled={pagination.page === pagination.totalPages}
                  className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Próxima
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="card p-12 text-center">
          <DocumentTextIcon className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            {hasActiveFilters ? 'Nenhum resultado encontrado' : 'Nenhum laudo encontrado'}
          </h3>
          <p className="text-gray-600 mb-6">
            {hasActiveFilters 
              ? 'Tente ajustar os filtros de pesquisa ou remover alguns critérios.'
              : 'Comece criando seu primeiro laudo laboratorial.'
            }
          </p>
          {hasActiveFilters ? (
            <button onClick={resetFilters} className="btn-secondary">
              Limpar Filtros
            </button>
          ) : (
            <Link to="/laudos/new" className="btn-primary">
              Criar Primeiro Laudo
            </Link>
          )}
        </div>
      )}
    </div>
  )
}