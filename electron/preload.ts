const { contextBridge, ipcRenderer } = require('electron')

const electronAPI = {
  paciente: {
    create: (paciente: any) => ipcRenderer.invoke('paciente:create', paciente),
    update: (id: any, paciente: any) => ipcRenderer.invoke('paciente:update', id, paciente),
    delete: (id: any) => ipcRenderer.invoke('paciente:delete', id),
    getById: (id: any) => ipcRenderer.invoke('paciente:getById', id),
    search: (query: any) => ipcRenderer.invoke('paciente:search', query),
    getAll: () => ipcRenderer.invoke('paciente:getAll'),
  },

  patient: {
    create: (paciente: any) => ipcRenderer.invoke('paciente:create', paciente),
    update: (id: any, paciente: any) => ipcRenderer.invoke('paciente:update', id, paciente),
    delete: (id: any) => ipcRenderer.invoke('paciente:delete', id),
    getById: (id: any) => ipcRenderer.invoke('paciente:getById', id),
    search: (query: any) => ipcRenderer.invoke('paciente:search', query),
    getAll: () => ipcRenderer.invoke('paciente:getAll'),
  },

  laudo: {
    create: (laudo: any) => ipcRenderer.invoke('laudo:create', laudo),
    update: (id: any, laudo: any) => ipcRenderer.invoke('laudo:update', id, laudo),
    delete: (id: any) => ipcRenderer.invoke('laudo:delete', id),
    getById: (id: any) => ipcRenderer.invoke('laudo:getById', id),
    getByIdWithPaciente: (id: any) => ipcRenderer.invoke('laudo:getByIdWithPaciente', id),
    getByPacienteId: (pacienteId: any) => ipcRenderer.invoke('laudo:getByPacienteId', pacienteId),
    search: (filters: any) => ipcRenderer.invoke('laudo:search', filters),
    getAll: (pagination: any) => ipcRenderer.invoke('laudo:getAll', pagination),
  },

  excel: {
    generate: (laudoId: any) => ipcRenderer.invoke('excel:generate', laudoId),
  },

  db: {
    backup: () => ipcRenderer.invoke('db:backup'),
    export: (format: any) => ipcRenderer.invoke('db:export', format),
  },
}

// Usar contextBridge para expor a API de forma segura
contextBridge.exposeInMainWorld('electronAPI', electronAPI)

export {}