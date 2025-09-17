import { Link, useLocation } from 'react-router-dom'
import {
  HomeIcon,
  DocumentTextIcon,
  PlusIcon,
  UsersIcon,
  CogIcon,
  BeakerIcon,
  CalendarIcon
} from './icons'
import ThemeToggle from './ThemeToggle'

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'Laudos', href: '/laudos', icon: DocumentTextIcon },
  { name: 'Novo Laudo', href: '/laudos/new', icon: PlusIcon },
  { name: 'Agenda', href: '/calendar', icon: CalendarIcon },
  { name: 'Pacientes', href: '/patients', icon: UsersIcon },
  { name: 'Configurações', href: '/settings', icon: CogIcon },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <div className="flex flex-col w-64 bg-white dark:bg-gray-800 shadow-lg">
      <div className="flex items-center justify-center h-16 px-4 bg-primary-600 dark:bg-primary-500">
        <div className="flex items-center">
          <BeakerIcon className="h-8 w-8 text-white" />
          <div className="ml-3">
            <h1 className="text-lg font-semibold text-white">Gestor de Laudos</h1>
            <p className="text-xs text-primary-100 dark:text-primary-200">Clínica Veterinária</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-primary-50 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 border-r-2 border-primary-600'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <item.icon className={`h-5 w-5 mr-3 ${isActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 dark:text-gray-500'}`} />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <ThemeToggle />
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400">
          <p>© 2024 Gestor de Laudos</p>
          <p>Versão 1.0.0</p>
        </div>
      </div>
    </div>
  )
}