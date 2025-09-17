import { useState, useEffect } from 'react'
import { MagnifyingGlassIcon, PlusIcon, XMarkIcon } from './icons'

interface Patient {
  id: number
  nome: string
  tutor?: string
  especie?: string
  raca?: string
  idade?: number
  sexo?: string
  contato?: string
}

interface PatientSelectorProps {
  selectedPatient: Patient | null
  onPatientSelect: (patient: Patient | null) => void
  disabled?: boolean
}

export function PatientSelector({ selectedPatient, onPatientSelect, disabled }: PatientSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [patients, setPatients] = useState<Patient[]>([])
  const [showNewPatientForm, setShowNewPatientForm] = useState(false)
  const [newPatient, setNewPatient] = useState({
    nome: '',
    tutor: '',
    especie: 'Cão',
    raca: '',
    idade: '',
    sexo: 'Macho',
    contato: ''
  })

  useEffect(() => {
    if (isOpen) {
      loadPatients()
    }
  }, [isOpen, searchTerm])

  const loadPatients = async () => {
    try {
      const allPatients = searchTerm
        ? await window.electronAPI.paciente.search(searchTerm)
        : await window.electronAPI.paciente.getAll()

      // Mapear os dados do backend para o formato esperado pelo frontend
      const mappedPatients = allPatients.map((p: any) => ({
        id: p.id,
        nome: p.paciente,
        tutor: p.tutor,
        especie: p.especie
      }))

      setPatients(mappedPatients)
    } catch (error) {
      console.error('Error loading patients:', error)
    }
  }

  const handleCreatePatient = async () => {
    try {
      if (!newPatient.nome.trim()) {
        alert('Nome do paciente é obrigatório')
        return
      }

      const patientData = {
        paciente: newPatient.nome,
        especie: newPatient.especie,
        tutor: newPatient.tutor || 'Não informado',
        veterinario: 'Dr. Padrão', // TODO: Implementar seleção de veterinário
        data: new Date().toISOString().split('T')[0] // Data atual no formato YYYY-MM-DD
      }

      const createdPatient = await window.electronAPI.paciente.create(patientData)

      // Mapear o paciente criado para o formato esperado pelo frontend
      const mappedPatient = {
        id: createdPatient.id,
        nome: createdPatient.paciente,
        tutor: createdPatient.tutor,
        especie: createdPatient.especie
      }

      onPatientSelect(mappedPatient)
      setShowNewPatientForm(false)
      setIsOpen(false)
      setNewPatient({
        nome: '',
        tutor: '',
        especie: 'Cão',
        raca: '',
        idade: '',
        sexo: 'Macho',
        contato: ''
      })
    } catch (error: any) {
      console.error('Error creating patient:', error)
      console.error('Error details:', error?.message || error)
      alert(`Erro ao criar paciente: ${error?.message || error}`)
    }
  }

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
        Paciente *
      </label>
      
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(true)}
        disabled={disabled}
        className={`w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-left focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
          disabled ? 'bg-gray-100 dark:bg-gray-700 cursor-not-allowed text-gray-500 dark:text-gray-400' : 'bg-white dark:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-500 text-gray-900 dark:text-gray-100'
        }`}
      >
        {selectedPatient ? (
          <div className="flex items-center justify-between">
            <div>
              <span className="font-medium">{selectedPatient.nome}</span>
              {selectedPatient.especie && (
                <span className="text-gray-500 dark:text-gray-400 ml-2">({selectedPatient.especie})</span>
              )}
              {selectedPatient.tutor && (
                <span className="text-gray-500 dark:text-gray-400 text-sm block">Tutor: {selectedPatient.tutor}</span>
              )}
            </div>
            {!disabled && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onPatientSelect(null)
                }}
                className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <XMarkIcon className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : (
          <span className="text-gray-500 dark:text-gray-400">Selecionar paciente...</span>
        )}
      </button>

      {isOpen && !disabled && (
        <div className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg">
          <div className="p-3 border-b border-gray-200 dark:border-gray-700">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Buscar paciente..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
                autoFocus
              />
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto">
            {patients.map((patient) => (
              <button
                key={patient.id}
                type="button"
                onClick={() => {
                  onPatientSelect(patient)
                  setIsOpen(false)
                }}
                className="w-full px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 focus:bg-gray-50 dark:focus:bg-gray-700 focus:outline-none text-gray-900 dark:text-gray-100"
              >
                <div className="font-medium">{patient.nome}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {patient.especie} • {patient.tutor || 'Sem tutor'}
                </div>
              </button>
            ))}

            {patients.length === 0 && searchTerm && (
              <div className="px-3 py-2 text-gray-500 dark:text-gray-400 text-sm">
                Nenhum paciente encontrado
              </div>
            )}
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 p-3">
            <button
              type="button"
              onClick={() => setShowNewPatientForm(true)}
              className="flex items-center w-full px-3 py-2 text-sm text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg"
            >
              <PlusIcon className="h-4 w-4 mr-2" />
              Novo Paciente
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="absolute top-2 right-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <XMarkIcon className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* New Patient Form Modal */}
      {showNewPatientForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Novo Paciente</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Nome do Paciente *
                </label>
                <input
                  type="text"
                  value={newPatient.nome}
                  onChange={(e) => setNewPatient({ ...newPatient, nome: e.target.value })}
                  className="input-field"
                  placeholder="Nome do animal"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                  Tutor
                </label>
                <input
                  type="text"
                  value={newPatient.tutor}
                  onChange={(e) => setNewPatient({ ...newPatient, tutor: e.target.value })}
                  className="input-field"
                  placeholder="Nome do responsável"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Espécie
                  </label>
                  <select
                    value={newPatient.especie}
                    onChange={(e) => setNewPatient({ ...newPatient, especie: e.target.value })}
                    className="input-field"
                  >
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
                    value={newPatient.sexo}
                    onChange={(e) => setNewPatient({ ...newPatient, sexo: e.target.value })}
                    className="input-field"
                  >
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
                    value={newPatient.raca}
                    onChange={(e) => setNewPatient({ ...newPatient, raca: e.target.value })}
                    className="input-field"
                    placeholder="Raça do animal"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Idade (anos)
                  </label>
                  <input
                    type="number"
                    value={newPatient.idade}
                    onChange={(e) => setNewPatient({ ...newPatient, idade: e.target.value })}
                    className="input-field"
                    placeholder="Idade"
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
                  value={newPatient.contato}
                  onChange={(e) => setNewPatient({ ...newPatient, contato: e.target.value })}
                  className="input-field"
                  placeholder="Telefone ou email"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                type="button"
                onClick={() => setShowNewPatientForm(false)}
                className="btn-secondary"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleCreatePatient}
                className="btn-primary"
              >
                Criar Paciente
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}