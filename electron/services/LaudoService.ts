import { DatabaseManager } from '../database/DatabaseManager'
import { Paciente } from './PacienteService'

export type TipoLaudo = 
  | 'hemograma' 
  | 'bioquimico' 
  | 'urinálise' 
  | 'hemogasometria' 
  | 'cultura_bacterioscopia' 
  | 'tipagem_caes' 
  | 'tipagem_gatos' 
  | 'dimero_d' 
  | 'hemograma_bioquimico'

export interface Laudo {
  id?: number
  paciente_id: number
  tipo_laudo: TipoLaudo
  dados_json: string
  created_at?: string
  updated_at?: string
  printed?: boolean
  printed_at?: string
  pdf_path?: string
}

export interface LaudoWithPaciente extends Laudo {
  paciente: Paciente
}

export interface SearchFilters {
  pacienteName?: string
  tutorName?: string
  dateFrom?: string
  dateTo?: string
  tipoLaudo?: TipoLaudo
}

export interface Pagination {
  page: number
  limit: number
}

// Estruturas específicas para cada tipo de laudo
export interface DadosHemograma {
  eritrocitos?: string
  hemoglobina?: string
  hematocrito?: string
  vcm?: string
  chcm?: string
  proteina_total?: string
  leucocitos_totais?: string
  linfocitos?: string
  monocitos?: string
  segmentados?: string
  eosinofilos?: string
  bastonetes?: string
  basofilos?: string
  linfocitos_atipicos?: string
  plaquetas?: string
  observacoes?: string
}

export interface DadosBioquimico {
  ureia?: string
  creatinina?: string
  alt?: string
  fosfatase_alcalina?: string
  colesterol?: string
  triglicerideos?: string
  albumina?: string
  ggt?: string
  fosforo?: string
  glicose?: string
  bilirrubinas_totais?: string
  bilirrubina_indireta?: string
  bilirrubina_direta?: string
}

export interface DadosUrinalise {
  cor?: string
  aspecto?: string
  densidade?: string
  ph?: string
  proteinas?: string
  glicose?: string
  cetonas?: string
  bilirrubina?: string
  urobilinogenio?: string
  hemoglobina?: string
  leucocitos?: string
  cilindros?: string
  cristais?: string
  observacoes?: string
}

export interface DadosHemogasometria {
  ph?: string
  pco2?: string
  po2?: string
  hco3?: string
  be?: string
  so2?: string
  lactato?: string
  observacoes?: string
}

export interface DadosCulturaBacterioscopia {
  amostra?: string
  metodo?: string
  resultado_bacterioscopia?: string
  cultura?: string
  observacoes?: string
}

export interface DadosTipagemCaes {
  dea_1_1?: string
  dea_1_2?: string
  dea_3?: string
  dea_4?: string
  dea_5?: string
  dea_7?: string
  observacoes?: string
}

export interface DadosTipagemGatos {
  tipo?: 'A' | 'B' | 'AB' | ''
  observacoes?: string
}

export interface DadosDimeroD {
  valor?: string
  unidade?: string
  observacoes?: string
}

export type DadosLaudo = DadosHemograma | DadosBioquimico | DadosUrinalise | 
  DadosHemogasometria | DadosCulturaBacterioscopia | DadosTipagemCaes | 
  DadosTipagemGatos | DadosDimeroD | (DadosHemograma & DadosBioquimico)

export class LaudoService {
  private dbManager: DatabaseManager

  constructor(dbManager: DatabaseManager) {
    this.dbManager = dbManager
  }

  async create(laudo: Omit<Laudo, 'id' | 'created_at' | 'updated_at'>): Promise<Laudo> {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare(`
      INSERT INTO laudos (paciente_id, tipo_laudo, dados_json)
      VALUES (@paciente_id, @tipo_laudo, @dados_json)
    `)
    
    const result = stmt.run(laudo)
    
    return this.getById(result.lastInsertRowid as number)!
  }

  async update(id: number, laudo: Partial<Laudo>): Promise<Laudo> {
    const db = this.dbManager.getDatabase()
    
    const fields = Object.keys(laudo).filter(key => 
      key !== 'id' && 
      key !== 'created_at' && 
      key !== 'updated_at' && 
      laudo[key as keyof Laudo] !== undefined
    )
    
    const setClause = fields.map(field => `${field} = @${field}`).join(', ')
    
    const stmt = db.prepare(`
      UPDATE laudos 
      SET ${setClause}, updated_at = CURRENT_TIMESTAMP
      WHERE id = @id
    `)
    
    stmt.run({ ...laudo, id })
    
    return this.getById(id)!
  }

  delete(id: number): boolean {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare('DELETE FROM laudos WHERE id = ?')
    const result = stmt.run(id)
    
    return result.changes > 0
  }

  getById(id: number): Laudo | null {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare('SELECT * FROM laudos WHERE id = ?')
    const row = stmt.get(id) as any
    
    if (!row) return null
    
    return {
      ...row,
      printed: Boolean(row.printed)
    }
  }

  getByIdWithPaciente(id: number): LaudoWithPaciente | null {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare(`
      SELECT
        l.id as laudo_id,
        l.paciente_id,
        l.tipo_laudo,
        l.dados_json,
        l.created_at,
        l.updated_at,
        l.printed,
        l.printed_at,
        l.pdf_path,
        p.id as paciente_id_p,
        p.paciente as nome,
        p.especie,
        p.tutor,
        p.veterinario,
        p.data as data_exame
      FROM laudos l
      JOIN pacientes p ON l.paciente_id = p.id
      WHERE l.id = ?
    `)
    
    const row = stmt.get(id) as any
    
    if (!row) return null
    
    return this.transformRowToLaudoWithPaciente(row)
  }

  getByPacienteId(pacienteId: number): Laudo[] {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare('SELECT * FROM laudos WHERE paciente_id = ? ORDER BY created_at DESC')
    const rows = stmt.all(pacienteId) as any[]
    
    return rows.map(row => ({
      ...row,
      printed: Boolean(row.printed)
    }))
  }

  search(filters: SearchFilters): LaudoWithPaciente[] {
    const db = this.dbManager.getDatabase()
    
    let whereConditions: string[] = []
    let params: any[] = []
    
    if (filters.pacienteName) {
      whereConditions.push('p.paciente LIKE ?')
      params.push(`%${filters.pacienteName}%`)
    }
    
    if (filters.tutorName) {
      whereConditions.push('p.tutor LIKE ?')
      params.push(`%${filters.tutorName}%`)
    }
    
    if (filters.dateFrom) {
      whereConditions.push('p.data >= ?')
      params.push(filters.dateFrom)
    }
    
    if (filters.dateTo) {
      whereConditions.push('p.data <= ?')
      params.push(filters.dateTo)
    }
    
    if (filters.tipoLaudo) {
      whereConditions.push('l.tipo_laudo = ?')
      params.push(filters.tipoLaudo)
    }
    
    const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : ''
    
    const stmt = db.prepare(`
      SELECT
        l.id as laudo_id,
        l.paciente_id,
        l.tipo_laudo,
        l.dados_json,
        l.created_at,
        l.updated_at,
        l.printed,
        l.printed_at,
        l.pdf_path,
        p.id as paciente_id_p,
        p.paciente as nome,
        p.especie,
        p.tutor,
        p.veterinario,
        p.data as data_exame
      FROM laudos l
      JOIN pacientes p ON l.paciente_id = p.id
      ${whereClause}
      ORDER BY l.created_at DESC
    `)
    
    const rows = stmt.all(...params) as any[]
    return rows.map(row => this.transformRowToLaudoWithPaciente(row))
  }

  getAll(pagination?: Pagination): { laudos: LaudoWithPaciente[], total: number } {
    const db = this.dbManager.getDatabase()
    
    // Get total count
    const countStmt = db.prepare('SELECT COUNT(*) as count FROM laudos')
    const totalResult = countStmt.get() as { count: number }
    const total = totalResult.count
    
    // Get paginated data
    let sql = `
      SELECT
        l.id as laudo_id,
        l.paciente_id,
        l.tipo_laudo,
        l.dados_json,
        l.created_at,
        l.updated_at,
        l.printed,
        l.printed_at,
        l.pdf_path,
        p.id as paciente_id_p,
        p.paciente as nome,
        p.especie,
        p.tutor,
        p.veterinario,
        p.data as data_exame
      FROM laudos l
      JOIN pacientes p ON l.paciente_id = p.id
      ORDER BY l.created_at DESC
    `
    
    let params: any[] = []
    
    if (pagination) {
      sql += ' LIMIT ? OFFSET ?'
      params.push(pagination.limit, (pagination.page - 1) * pagination.limit)
    }
    
    const stmt = db.prepare(sql)
    const rows = stmt.all(...params) as any[]
    const laudos = rows.map(row => this.transformRowToLaudoWithPaciente(row))
    
    return { laudos, total }
  }

  markAsPrinted(id: number, pdfPath: string): void {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare(`
      UPDATE laudos 
      SET printed = 1, printed_at = CURRENT_TIMESTAMP, pdf_path = ?
      WHERE id = ?
    `)
    
    stmt.run(pdfPath, id)
  }

  exportData(format: 'csv' | 'json'): string {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare(`
      SELECT l.*, p.paciente, p.tutor, p.especie, p.veterinario, p.data as data_paciente
      FROM laudos l
      JOIN pacientes p ON l.paciente_id = p.id
      ORDER BY l.created_at DESC
    `)
    
    const data = stmt.all()
    
    if (format === 'json') {
      return JSON.stringify(data, null, 2)
    } else {
      // CSV format
      if (data.length === 0) return ''
      
      const headers = Object.keys(data[0] as Record<string, any>)
      const csvRows = [
        headers.join(','),
        ...data.map(row => headers.map(header => {
          const value = (row as any)[header]
          return value !== null && value !== undefined ? `"${value.toString().replace(/"/g, '""')}"` : ''
        }).join(','))
      ]
      
      return csvRows.join('\n')
    }
  }

  private transformRowToLaudoWithPaciente(row: any): LaudoWithPaciente {
    const paciente: Paciente = {
      id: row.paciente_id_p,
      paciente: row.nome,
      especie: row.especie,
      tutor: row.tutor,
      veterinario: row.veterinario,
      data: row.data_exame
    }

    const laudo: Laudo = {
      id: row.laudo_id,
      paciente_id: row.paciente_id,
      tipo_laudo: row.tipo_laudo,
      dados_json: row.dados_json,
      created_at: row.created_at,
      updated_at: row.updated_at,
      printed: Boolean(row.printed),
      printed_at: row.printed_at,
      pdf_path: row.pdf_path
    }

    return { ...laudo, paciente }
  }

  // Helper methods to work with different exam types
  async createHemograma(pacienteId: number, dados: DadosHemograma): Promise<Laudo> {
    return await this.create({
      paciente_id: pacienteId,
      tipo_laudo: 'hemograma',
      dados_json: JSON.stringify(dados)
    })
  }

  async createBioquimico(pacienteId: number, dados: DadosBioquimico): Promise<Laudo> {
    return await this.create({
      paciente_id: pacienteId,
      tipo_laudo: 'bioquimico',
      dados_json: JSON.stringify(dados)
    })
  }

  async createHemogramaBioquimico(pacienteId: number, dados: DadosHemograma & DadosBioquimico): Promise<Laudo> {
    return await this.create({
      paciente_id: pacienteId,
      tipo_laudo: 'hemograma_bioquimico',
      dados_json: JSON.stringify(dados)
    })
  }

  async createUrinalise(pacienteId: number, dados: DadosUrinalise): Promise<Laudo> {
    return await this.create({
      paciente_id: pacienteId,
      tipo_laudo: 'urinálise',
      dados_json: JSON.stringify(dados)
    })
  }

  async createHemogasometria(pacienteId: number, dados: DadosHemogasometria): Promise<Laudo> {
    return await this.create({
      paciente_id: pacienteId,
      tipo_laudo: 'hemogasometria',
      dados_json: JSON.stringify(dados)
    })
  }

  async createCulturaBacterioscopia(pacienteId: number, dados: DadosCulturaBacterioscopia): Promise<Laudo> {
    return await this.create({
      paciente_id: pacienteId,
      tipo_laudo: 'cultura_bacterioscopia',
      dados_json: JSON.stringify(dados)
    })
  }

  async createTipagemCaes(pacienteId: number, dados: DadosTipagemCaes): Promise<Laudo> {
    return await this.create({
      paciente_id: pacienteId,
      tipo_laudo: 'tipagem_caes',
      dados_json: JSON.stringify(dados)
    })
  }

  async createTipagemGatos(pacienteId: number, dados: DadosTipagemGatos): Promise<Laudo> {
    return await this.create({
      paciente_id: pacienteId,
      tipo_laudo: 'tipagem_gatos',
      dados_json: JSON.stringify(dados)
    })
  }

  async createDimeroD(pacienteId: number, dados: DadosDimeroD): Promise<Laudo> {
    return await this.create({
      paciente_id: pacienteId,
      tipo_laudo: 'dimero_d',
      dados_json: JSON.stringify(dados)
    })
  }

  // Method to parse JSON data based on exam type
  parseDadosJson<T = DadosLaudo>(laudo: Laudo): T {
    try {
      return JSON.parse(laudo.dados_json) as T
    } catch (error) {
      console.error('Error parsing dados_json:', error)
      return {} as T
    }
  }
}