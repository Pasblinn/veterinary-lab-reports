import { useEffect, useState } from 'react'
import { MagnifyingGlassIcon, PencilIcon, TrashIcon, UsersIcon } from '../components/icons'

interface Patient {
  id: number
  nome: string
  tutor?: string
  especie?: string
  raca?: string
  idade?: number
  sexo?: string
  contato?: string
  laudoCount?: number
}

export default function PatientList() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null)
  const [showEditModal, setShowEditModal] = useState(false)

  useEffect(() => {
    loadPatients()
  }, [searchTerm])

  const loadPatients = async () => {
    try {
      setLoading(true)
      const result = searchTerm
        ? await window.electronAPI.paciente.search(searchTerm)
        : await window.electronAPI.paciente.getAll()

      // Mapear os dados do backend para o formato esperado pelo frontend
      const mappedPatients = result.map((p: any) => ({
        id: p.id,
        nome: p.paciente,
        tutor: p.tutor,
        especie: p.especie,
        laudoCount: p.laudoCount || 0
      }))

      setPatients(mappedPatients)
    } catch (error) {
      console.error('Error loading patients:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (patient: Patient) => {
    setEditingPatient({ ...patient })
    setShowEditModal(true)
  }

  const handleSaveEdit = async () => {
    if (!editingPatient) return

    try {
      // Mapear dados para o formato esperado pelo backend
      const patientData = {
        paciente: editingPatient.nome,
        especie: editingPatient.especie,
        tutor: editingPatient.tutor || 'Não informado',
        veterinario: 'Dr. Padrão', // TODO: Implementar seleção de veterinário
        data: new Date().toISOString().split('T')[0]
      }

      await window.electronAPI.paciente.update(editingPatient.id, patientData)
      setShowEditModal(false)
      setEditingPatient(null)
      loadPatients()
    } catch (error) {
      console.error('Error updating patient:', error)
      alert('Erro ao atualizar paciente')
    }
  }

  const handleDelete = async (id: number, nome: string) => {
    if (window.confirm(`Tem certeza que deseja excluir o paciente "${nome}"? Todos os laudos relacionados também serão excluídos.`)) {
      try {
        await window.electronAPI.paciente.delete(id)
        loadPatients()
      } catch (error) {
        console.error('Error deleting patient:', error)
        alert('Erro ao excluir paciente')
      }
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Pacientes</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          {patients.length} paciente{patients.length !== 1 ? 's' : ''} cadastrado{patients.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Search */}
      <div className="card p-6">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder="Buscar paciente por nome, tutor ou espécie..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : patients.length > 0 ? (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Paciente
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Tutor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Espécie/Raça
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Idade/Sexo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Contato
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {patients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900 dark:text-gray-100">{patient.nome}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                      {patient.tutor || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                      <div>
                        <div>{patient.especie || 'N/A'}</div>
                        {patient.raca && (
                          <div className="text-gray-500 dark:text-gray-400">{patient.raca}</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                      <div>
                        {patient.idade ? `${patient.idade} anos` : 'N/A'}
                        {patient.sexo && (
                          <div className="text-gray-500 dark:text-gray-400">{patient.sexo}</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                      {patient.contato || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => handleEdit(patient)}
                          className="text-primary-600 dark:text-primary-400 hover:text-primary-900 dark:hover:text-primary-300"
                          title="Editar"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(patient.id, patient.nome)}
                          className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300"
                          title="Excluir"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="card p-12 text-center">
          <UsersIcon className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            {searchTerm ? 'Nenhum paciente encontrado' : 'Nenhum paciente cadastrado'}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {searchTerm 
              ? 'Tente ajustar o termo de pesquisa.'
              : 'Os pacientes serão criados automaticamente ao criar novos laudos.'
            }
          </p>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editingPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Editar Paciente</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Nome do Paciente *
                </label>
                <input
                  type="text"
                  value={editingPatient.nome}
                  onChange={(e) => setEditingPatient({ ...editingPatient, nome: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Tutor
                </label>
                <input
                  type="text"
                  value={editingPatient.tutor || ''}
                  onChange={(e) => setEditingPatient({ ...editingPatient, tutor: e.target.value })}
                  className="input-field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Espécie
                  </label>
                  <select
                    value={editingPatient.especie || ''}
                    onChange={(e) => setEditingPatient({ ...editingPatient, especie: e.target.value })}
                    className="input-field"
                  >
                    <option value="">Selecionar</option>
                    <option value="Cão">Cão</option>
                    <option value="Gato">Gato</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Sexo
                  </label>
                  <select
                    value={editingPatient.sexo || ''}
                    onChange={(e) => setEditingPatient({ ...editingPatient, sexo: e.target.value })}
                    className="input-field"
                  >
                    <option value="">Selecionar</option>
                    <option value="Macho">Macho</option>
                    <option value="Fêmea">Fêmea</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Raça
                  </label>
                  <input
                    type="text"
                    value={editingPatient.raca || ''}
                    onChange={(e) => setEditingPatient({ ...editingPatient, raca: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Idade (anos)
                  </label>
                  <input
                    type="number"
                    value={editingPatient.idade || ''}
                    onChange={(e) => setEditingPatient({ ...editingPatient, idade: e.target.value ? parseInt(e.target.value) : undefined })}
                    className="input-field"
                    min="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Contato
                </label>
                <input
                  type="text"
                  value={editingPatient.contato || ''}
                  onChange={(e) => setEditingPatient({ ...editingPatient, contato: e.target.value })}
                  className="input-field"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="btn-secondary"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                className="btn-primary"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}