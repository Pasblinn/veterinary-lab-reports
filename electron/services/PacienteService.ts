import { DatabaseManager } from '../database/DatabaseManager'

export interface Paciente {
  id?: number
  paciente: string
  especie: string
  tutor: string
  veterinario: string
  data: string
  created_at?: string
  updated_at?: string
}

export class PacienteService {
  private dbManager: DatabaseManager

  constructor(dbManager: DatabaseManager) {
    this.dbManager = dbManager
  }

  async create(paciente: Omit<Paciente, 'id' | 'created_at' | 'updated_at'>): Promise<Paciente> {
    const db = this.dbManager.getDatabase()

    // Validar campos obrigatórios
    if (!paciente.paciente?.trim() || !paciente.especie?.trim() || !paciente.tutor?.trim() || !paciente.veterinario?.trim() || !paciente.data?.trim()) {
      throw new Error(`Campos obrigatórios faltando: ${JSON.stringify(paciente)}`)
    }

    const stmt = db.prepare(`
      INSERT INTO pacientes (paciente, especie, tutor, veterinario, data)
      VALUES (@paciente, @especie, @tutor, @veterinario, @data)
    `)

    const result = stmt.run(paciente)
    const createdPatient = this.getById(result.lastInsertRowid as number)

    if (!createdPatient) {
      throw new Error('Falha ao recuperar paciente criado')
    }

    return createdPatient
  }

  update(id: number, paciente: Partial<Paciente>): Paciente {
    const db = this.dbManager.getDatabase()
    
    const fields = Object.keys(paciente).filter(key => 
      key !== 'id' && 
      key !== 'created_at' && 
      key !== 'updated_at' &&
      paciente[key as keyof Paciente] !== undefined
    )
    const setClause = fields.map(field => `${field} = @${field}`).join(', ')
    
    const stmt = db.prepare(`
      UPDATE pacientes 
      SET ${setClause}, updated_at = CURRENT_TIMESTAMP
      WHERE id = @id
    `)
    
    stmt.run({ ...paciente, id })
    
    return this.getById(id)!
  }

  delete(id: number): boolean {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare('DELETE FROM pacientes WHERE id = ?')
    const result = stmt.run(id)
    
    return result.changes > 0
  }

  getById(id: number): Paciente | null {
    const db = this.dbManager.getDatabase()
    const stmt = db.prepare('SELECT * FROM pacientes WHERE id = ?')
    const row = stmt.get(id) as Paciente | undefined
    return row || null
  }

  search(query: string): Paciente[] {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare(`
      SELECT * FROM pacientes 
      WHERE paciente LIKE ? OR tutor LIKE ? OR especie LIKE ? OR veterinario LIKE ?
      ORDER BY data DESC, paciente ASC
    `)
    
    const searchTerm = `%${query}%`
    return stmt.all(searchTerm, searchTerm, searchTerm, searchTerm) as Paciente[]
  }

  getAll(limit?: number, offset?: number): Paciente[] {
    const db = this.dbManager.getDatabase()
    
    let sql = 'SELECT * FROM pacientes ORDER BY data DESC, paciente ASC'
    const params: any[] = []
    
    if (limit) {
      sql += ' LIMIT ?'
      params.push(limit)
      
      if (offset) {
        sql += ' OFFSET ?'
        params.push(offset)
      }
    }
    
    const stmt = db.prepare(sql)
    return stmt.all(...params) as Paciente[]
  }

  getByName(nome: string): Paciente[] {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare('SELECT * FROM pacientes WHERE paciente LIKE ? ORDER BY data DESC')
    return stmt.all(`%${nome}%`) as Paciente[]
  }

  getByTutor(tutor: string): Paciente[] {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare('SELECT * FROM pacientes WHERE tutor LIKE ? ORDER BY data DESC')
    return stmt.all(`%${tutor}%`) as Paciente[]
  }

  getByDate(dateFrom?: string, dateTo?: string): Paciente[] {
    const db = this.dbManager.getDatabase()
    
    let sql = 'SELECT * FROM pacientes WHERE 1=1'
    const params: any[] = []
    
    if (dateFrom) {
      sql += ' AND data >= ?'
      params.push(dateFrom)
    }
    
    if (dateTo) {
      sql += ' AND data <= ?'
      params.push(dateTo)
    }
    
    sql += ' ORDER BY data DESC'
    
    const stmt = db.prepare(sql)
    return stmt.all(...params) as Paciente[]
  }

  count(): number {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare('SELECT COUNT(*) as count FROM pacientes')
    const result = stmt.get() as { count: number }
    
    return result.count
  }

  // Get patients with their laudo count
  getWithLaudoCount(): (Paciente & { laudoCount: number })[] {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare(`
      SELECT p.*, COUNT(l.id) as laudoCount
      FROM pacientes p
      LEFT JOIN laudos l ON p.id = l.paciente_id
      GROUP BY p.id
      ORDER BY p.data DESC, p.paciente ASC
    `)
    
    return stmt.all() as (Paciente & { laudoCount: number })[]
  }
}