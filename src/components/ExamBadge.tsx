import { getExamTypeColor, getAnimalTypeColor, getStatusColor } from '../utils/colorSchemes'

interface ExamBadgeProps {
  type: 'exam' | 'animal' | 'status'
  value: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'solid' | 'soft' | 'outline'
}

export function ExamBadge({ type, value, size = 'md', variant = 'soft' }: ExamBadgeProps) {
  const getColorScheme = () => {
    switch (type) {
      case 'exam':
        return getExamTypeColor(value)
      case 'animal':
        return getAnimalTypeColor(value)
      case 'status':
        return getStatusColor(value)
      default:
        return getExamTypeColor(value)
    }
  }

  const colors = getColorScheme()

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-2.5 py-1.5 text-sm',
    lg: 'px-3 py-2 text-base'
  }

  const variantClasses = {
    solid: `${colors.icon} bg-opacity-100 text-white`,
    soft: colors.badge,
    outline: `${colors.text} ${colors.border} border bg-transparent`
  }

  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-full
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        transition-colors duration-200
      `}
    >
      {value}
    </span>
  )
}

// Exemplo de uso com diferentes combinações
export function ExamBadgeShowcase() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">Tipos de Exame</h3>
        <div className="flex flex-wrap gap-2">
          <ExamBadge type="exam" value="Hematologia" />
          <ExamBadge type="exam" value="Bioquímica" />
          <ExamBadge type="exam" value="Tipagem Sanguínea" />
          <ExamBadge type="exam" value="Dímero-D" />
          <ExamBadge type="exam" value="Diferencial" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Tipos de Animal</h3>
        <div className="flex flex-wrap gap-2">
          <ExamBadge type="animal" value="Cão" />
          <ExamBadge type="animal" value="Gato" />
          <ExamBadge type="animal" value="Outro" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Status</h3>
        <div className="flex flex-wrap gap-2">
          <ExamBadge type="status" value="Concluído" />
          <ExamBadge type="status" value="Em Andamento" />
          <ExamBadge type="status" value="Pendente" />
          <ExamBadge type="status" value="Urgente" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Variantes</h3>
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <ExamBadge type="exam" value="Hematologia" variant="soft" />
            <ExamBadge type="exam" value="Hematologia" variant="outline" />
          </div>
          <div className="flex flex-wrap gap-2">
            <ExamBadge type="status" value="Concluído" variant="soft" />
            <ExamBadge type="status" value="Concluído" variant="outline" />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Tamanhos</h3>
        <div className="flex flex-wrap items-center gap-2">
          <ExamBadge type="exam" value="Hematologia" size="sm" />
          <ExamBadge type="exam" value="Hematologia" size="md" />
          <ExamBadge type="exam" value="Hematologia" size="lg" />
        </div>
      </div>
    </div>
  )
}