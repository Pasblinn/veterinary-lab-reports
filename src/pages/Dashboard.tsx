import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  DocumentTextIcon, 
  UsersIcon, 
  PlusIcon,
  PrinterIcon,
  ChartBarIcon,
  CalendarDaysIcon
} from '../components/icons'

interface DashboardStats {
  totalLaudos: number
  totalPatients: number
  laudosThisMonth: number
  recentLaudos: any[]
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalLaudos: 0,
    totalPatients: 0,
    laudosThisMonth: 0,
    recentLaudos: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      
      // Load patients count
      const patients = await window.electronAPI.paciente.getAll()
      
      // Load laudos data
      const laudosResult = await window.electronAPI.laudo.getAll({ page: 1, limit: 10 })
      
      // Calculate this month's laudos
      const thisMonth = new Date().getMonth()
      const thisYear = new Date().getFullYear()
      const laudosThisMonth = laudosResult.laudos.filter((laudo: any) => {
        const laudoDate = new Date(laudo.data_exame)
        return laudoDate.getMonth() === thisMonth && laudoDate.getFullYear() === thisYear
      }).length

      setStats({
        totalLaudos: laudosResult.total,
        totalPatients: patients.length,
        laudosThisMonth,
        recentLaudos: laudosResult.laudos.slice(0, 5)
      })
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Visão geral do sistema de laudos</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6 border-l-4 border-blue-500 dark:border-blue-400">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <DocumentTextIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total de Laudos</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.totalLaudos}</p>
            </div>
          </div>
        </div>

        <div className="card p-6 border-l-4 border-medical-500 dark:border-medical-400">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-medical-100 dark:bg-medical-900/30">
              <UsersIcon className="h-6 w-6 text-medical-600 dark:text-medical-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pacientes</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.totalPatients}</p>
            </div>
          </div>
        </div>

        <div className="card p-6 border-l-4 border-amber-500 dark:border-amber-400">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-amber-100 dark:bg-amber-900/30">
              <CalendarDaysIcon className="h-6 w-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Este Mês</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.laudosThisMonth}</p>
            </div>
          </div>
        </div>

        <div className="card p-6 border-l-4 border-purple-500 dark:border-purple-400">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
              <ChartBarIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Média Mensal</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{Math.round(stats.totalLaudos / 12)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Ações Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/laudos/new"
            className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-200"
          >
            <PlusIcon className="h-8 w-8 text-primary-600" />
            <div className="ml-3">
              <p className="font-medium text-gray-900 dark:text-gray-100">Novo Laudo</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Criar novo laudo laboratorial</p>
            </div>
          </Link>

          <Link
            to="/laudos"
            className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-200"
          >
            <DocumentTextIcon className="h-8 w-8 text-primary-600" />
            <div className="ml-3">
              <p className="font-medium text-gray-900 dark:text-gray-100">Ver Laudos</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Listar todos os laudos</p>
            </div>
          </Link>

          <Link
            to="/patients"
            className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-200"
          >
            <UsersIcon className="h-8 w-8 text-primary-600" />
            <div className="ml-3">
              <p className="font-medium text-gray-900 dark:text-gray-100">Pacientes</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Gerenciar pacientes</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Laudos */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Laudos Recentes</h2>
          <Link
            to="/laudos"
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            Ver todos
          </Link>
        </div>
        
        {stats.recentLaudos.length > 0 ? (
          <div className="space-y-3">
            {stats.recentLaudos.map((laudo: any) => (
              <div
                key={laudo.id}
                className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <div className="flex items-center">
                  <div className="p-2 rounded-lg bg-primary-100">
                    <DocumentTextIcon className="h-4 w-4 text-primary-600" />
                  </div>
                  <div className="ml-3">
                    <p className="font-medium text-gray-900 dark:text-gray-100">{laudo.paciente.paciente}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {laudo.paciente.especie} • {formatDate(laudo.created_at)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {laudo.printed && (
                    <div className="p-1 rounded bg-green-100">
                      <PrinterIcon className="h-4 w-4 text-green-600" />
                    </div>
                  )}
                  <Link
                    to={`/laudos/edit/${laudo.id}`}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Editar
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <DocumentTextIcon className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>Nenhum laudo encontrado</p>
            <Link
              to="/laudos/new"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Criar primeiro laudo
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}