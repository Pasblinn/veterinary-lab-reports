import { useState } from 'react'

export default function Settings() {
  const [loading, setLoading] = useState(false)

  const handleBackup = async () => {
    try {
      setLoading(true)
      const backupPath = await window.electronAPI.db.backup()
      alert(`Backup criado com sucesso em: ${backupPath}`)
    } catch (error) {
      console.error('Error creating backup:', error)
      alert('Erro ao criar backup')
    } finally {
      setLoading(false)
    }
  }

  const handleExport = async (format: 'csv' | 'json') => {
    try {
      setLoading(true)
      const exportPath = await window.electronAPI.db.export(format)
      alert(`Dados exportados com sucesso em: ${exportPath}`)
    } catch (error) {
      console.error('Error exporting data:', error)
      alert('Erro ao exportar dados')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Configurações</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Gerencie as configurações do sistema</p>
      </div>

      {/* Backup Section */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Backup e Exportação</h2>
        
        <div className="space-y-4">
          <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Backup do Banco de Dados</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Crie uma cópia de segurança completa do banco de dados com todos os laudos e pacientes.
            </p>
            <button
              onClick={handleBackup}
              disabled={loading}
              className="btn-primary"
            >
              {loading ? 'Criando Backup...' : 'Criar Backup'}
            </button>
          </div>

          <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Exportar Dados</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              Exporte todos os laudos em formato CSV ou JSON para análise externa.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => handleExport('csv')}
                disabled={loading}
                className="btn-secondary"
              >
                {loading ? 'Exportando...' : 'Exportar CSV'}
              </button>
              <button
                onClick={() => handleExport('json')}
                disabled={loading}
                className="btn-secondary"
              >
                {loading ? 'Exportando...' : 'Exportar JSON'}
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}