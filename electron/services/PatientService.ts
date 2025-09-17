import { DatabaseManager } from '../database/DatabaseManager'

export interface Patient {
  id?: number
  nome: string
  tutor?: string
  especie?: string
  raca?: string
  idade?: number
  sexo?: 'Macho' | 'Fêmea' | 'Outro'
  contato?: string
  created_at?: string
  updated_at?: string
}

export class PatientService {
  private dbManager: DatabaseManager

  constructor(dbManager: DatabaseManager) {
    this.dbManager = dbManager
  }

  create(patient: Omit<Patient, 'id' | 'created_at' | 'updated_at'>): Patient {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare(`
      INSERT INTO patients (nome, tutor, especie, raca, idade, sexo, contato)
      VALUES (@nome, @tutor, @especie, @raca, @idade, @sexo, @contato)
    `)
    
    const result = stmt.run(patient)
    
    return this.getById(result.lastInsertRowid as number)!
  }

  update(id: number, patient: Partial<Patient>): Patient {
    const db = this.dbManager.getDatabase()
    
    const fields = Object.keys(patient).filter(key => key !== 'id' && key !== 'created_at' && key !== 'updated_at')
    const setClause = fields.map(field => `${field} = @${field}`).join(', ')
    
    const stmt = db.prepare(`
      UPDATE patients 
      SET ${setClause}, updated_at = CURRENT_TIMESTAMP
      WHERE id = @id
    `)
    
    stmt.run({ ...patient, id })
    
    return this.getById(id)!
  }

  delete(id: number): boolean {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare('DELETE FROM patients WHERE id = ?')
    const result = stmt.run(id)
    
    return result.changes > 0
  }

  getById(id: number): Patient | null {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare('SELECT * FROM patients WHERE id = ?')
    const row = stmt.get(id) as Patient | undefined
    
    return row || null
  }

  search(query: string): Patient[] {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare(`
      SELECT * FROM patients 
      WHERE nome LIKE ? OR tutor LIKE ? OR especie LIKE ?
      ORDER BY nome ASC
    `)
    
    const searchTerm = `%${query}%`
    return stmt.all(searchTerm, searchTerm, searchTerm) as Patient[]
  }

  getAll(limit?: number, offset?: number): Patient[] {
    const db = this.dbManager.getDatabase()
    
    let sql = 'SELECT * FROM patients ORDER BY nome ASC'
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
    return stmt.all(...params) as Patient[]
  }

  getByName(nome: string): Patient[] {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare('SELECT * FROM patients WHERE nome LIKE ? ORDER BY nome ASC')
    return stmt.all(`%${nome}%`) as Patient[]
  }

  count(): number {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare('SELECT COUNT(*) as count FROM patients')
    const result = stmt.get() as { count: number }
    
    return result.count
  }

  // Get patients with their laudo count
  getWithLaudoCount(): (Patient & { laudoCount: number })[] {
    const db = this.dbManager.getDatabase()
    
    const stmt = db.prepare(`
      SELECT p.*, COUNT(l.id) as laudoCount
      FROM patients p
      LEFT JOIN laudos l ON p.id = l.patient_id
      GROUP BY p.id
      ORDER BY p.nome ASC
    `)
    
    return stmt.all() as (Patient & { laudoCount: number })[]
  }
}