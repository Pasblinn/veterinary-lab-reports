import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BeakerIcon, DocumentTextIcon } from '../components/icons'

type TipoLaudo = 
  | 'hemograma' 
  | 'bioquimico' 
  | 'urinálise' 
  | 'hemogasometria' 
  | 'cultura_bacterioscopia' 
  | 'tipagem_caes' 
  | 'tipagem_gatos' 
  | 'dimero_d' 
  | 'hemograma_bioquimico'

interface TipoExame {
  id: TipoLaudo
  nome: string
  descricao: string
  categoria: string
  icon: typeof DocumentTextIcon
}

const tiposExame: TipoExame[] = [
  {
    id: 'hemograma',
    nome: 'Hemograma',
    descricao: 'Análise completa das células sanguíneas',
    categoria: 'Hematologia',
    icon: DocumentTextIcon
  },
  {
    id: 'bioquimico',
    nome: 'Bioquímico',
    descricao: 'Análise de parâmetros bioquímicos do sangue',
    categoria: 'Bioquímica',
    icon: BeakerIcon
  },
  {
    id: 'hemograma_bioquimico',
    nome: 'Hemograma + Bioquímico',
    descricao: 'Análise completa hematológica e bioquímica',
    categoria: 'Completo',
    icon: DocumentTextIcon
  },
  {
    id: 'urinálise',
    nome: 'Urinálise',
    descricao: 'Análise física, química e microscópica da urina',
    categoria: 'Urinário',
    icon: BeakerIcon
  },
  {
    id: 'hemogasometria',
    nome: 'Hemogasometria',
    descricao: 'Análise dos gases sanguíneos e equilíbrio ácido-base',
    categoria: 'Gasometria',
    icon: BeakerIcon
  },
  {
    id: 'cultura_bacterioscopia',
    nome: 'Cultura e Bacterioscopia',
    descricao: 'Identificação de microorganismos em amostras',
    categoria: 'Microbiologia',
    icon: BeakerIcon
  },
  {
    id: 'tipagem_caes',
    nome: 'Tipagem Sanguínea - Cães',
    descricao: 'Determinação do tipo sanguíneo canino (DEA)',
    categoria: 'Imuno-hematologia',
    icon: DocumentTextIcon
  },
  {
    id: 'tipagem_gatos',
    nome: 'Tipagem Sanguínea - Gatos',
    descricao: 'Determinação do tipo sanguíneo felino (A, B, AB)',
    categoria: 'Imuno-hematologia',
    icon: DocumentTextIcon
  },
  {
    id: 'dimero_d',
    nome: 'Dímero-D',
    descricao: 'Marcador de formação e degradação de fibrina',
    categoria: 'Coagulação',
    icon: BeakerIcon
  }
]

// Group exams by category
const categorias = tiposExame.reduce((acc, exame) => {
  if (!acc[exame.categoria]) {
    acc[exame.categoria] = []
  }
  acc[exame.categoria].push(exame)
  return acc
}, {} as Record<string, TipoExame[]>)

export default function NovoLaudo() {
  const navigate = useNavigate()
  const [, setSelectedTipo] = useState<TipoLaudo | null>(null)

  const handleTipoSelect = (tipo: TipoLaudo) => {
    setSelectedTipo(tipo)
    // Navigate to the specific exam form
    navigate(`/laudos/new/${tipo}`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Novo Laudo Laboratorial</h1>
        <p className="text-gray-600 mt-2">
          Selecione o tipo de exame que deseja realizar
        </p>
      </div>

      {/* Categories */}
      <div className="space-y-8">
        {Object.entries(categorias).map(([categoria, exames]) => (
          <div key={categoria} className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 pb-2 border-b border-gray-200 dark:border-gray-600">
              {categoria}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {exames.map((exame) => {
                const IconComponent = exame.icon
                return (
                  <button
                    key={exame.id}
                    onClick={() => handleTipoSelect(exame.id)}
                    className="flex items-start p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors duration-200 text-left group"
                  >
                    <div className="flex-shrink-0 p-2 rounded-lg bg-gray-100 group-hover:bg-primary-100 mr-3">
                      <IconComponent className="h-6 w-6 text-gray-600 group-hover:text-primary-600" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 group-hover:text-primary-900">
                        {exame.nome}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {exame.descricao}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Access */}
      <div className="card p-6 bg-blue-50 border-blue-200">
        <h2 className="text-lg font-semibold text-blue-900 mb-3">Exames Mais Utilizados</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {['hemograma_bioquimico', 'hemograma', 'urinálise'].map(tipo => {
            const exame = tiposExame.find(e => e.id === tipo)!
            const IconComponent = exame.icon
            return (
              <button
                key={tipo}
                onClick={() => handleTipoSelect(tipo as TipoLaudo)}
                className="flex items-center p-3 bg-white dark:bg-gray-800 border border-blue-200 dark:border-blue-600 rounded-lg hover:border-blue-300 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200"
              >
                <IconComponent className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-3" />
                <span className="font-medium text-blue-900 dark:text-blue-100">{exame.nome}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Cancel Button */}
      <div className="flex justify-center">
        <button
          onClick={() => navigate('/laudos')}
          className="btn-secondary"
        >
          Cancelar
        </button>
      </div>
    </div>
  )
}