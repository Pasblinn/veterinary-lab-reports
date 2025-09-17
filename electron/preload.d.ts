export interface ElectronAPI {
  paciente: {
    create: (paciente: any) => Promise<any>
    update: (id: any, paciente: any) => Promise<any>
    delete: (id: any) => Promise<boolean>
    getById: (id: any) => Promise<any>
    search: (query: any) => Promise<any[]>
    getAll: () => Promise<any[]>
  }

  patient: {
    create: (paciente: any) => Promise<any>
    update: (id: any, paciente: any) => Promise<any>
    delete: (id: any) => Promise<boolean>
    getById: (id: any) => Promise<any>
    search: (query: any) => Promise<any[]>
    getAll: () => Promise<any[]>
  }

  laudo: {
    create: (laudo: any) => Promise<any>
    update: (id: any, laudo: any) => Promise<any>
    delete: (id: any) => Promise<boolean>
    getById: (id: any) => Promise<any>
    getByIdWithPaciente: (id: any) => Promise<any>
    getByPacienteId: (pacienteId: any) => Promise<any[]>
    search: (filters: any) => Promise<any[]>
    getAll: (pagination: any) => Promise<any>
  }

  excel: {
    generate: (laudoId: any) => Promise<string>
  }

  db: {
    backup: () => Promise<string>
    export: (format: any) => Promise<string>
  }
}