import Database from 'better-sqlite3'
import * as path from 'path'
import * as fs from 'fs'
import { app } from 'electron'

export class DatabaseManager {
  private db: Database.Database | null = null
  private dbPath: string

  constructor() {
    const userDataPath = app.getPath('userData')
    this.dbPath = path.join(userDataPath, 'laudos.db')
  }

  initialize(): void {
    try {
      // Ensure the directory exists
      const dbDir = path.dirname(this.dbPath)
      if (!fs.existsSync(dbDir)) {
        fs.mkdirSync(dbDir, { recursive: true })
      }

      this.db = new Database(this.dbPath)
      this.db.pragma('journal_mode = WAL')
      this.db.pragma('foreign_keys = ON')

      this.createTables()
      this.createIndexes()

      console.log('Database initialized successfully at:', this.dbPath)
    } catch (error) {
      console.error('Failed to initialize database:', error)
      throw error
    }
  }

  private createTables(): void {
    if (!this.db) throw new Error('Database not initialized')

    // Create patients table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS pacientes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        paciente TEXT NOT NULL,
        especie TEXT NOT NULL,
        tutor TEXT NOT NULL,
        veterinario TEXT NOT NULL,
        data DATE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create laudos table with JSON storage for flexibility
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS laudos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        paciente_id INTEGER NOT NULL,
        tipo_laudo TEXT NOT NULL CHECK (tipo_laudo IN (
          'hemograma', 
          'bioquimico', 
          'urinálise', 
          'hemogasometria', 
          'cultura_bacterioscopia', 
          'tipagem_caes', 
          'tipagem_gatos', 
          'dimero_d', 
          'hemograma_bioquimico'
        )),
        dados_json TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        printed INTEGER DEFAULT 0 CHECK (printed IN (0, 1)),
        printed_at TIMESTAMP,
        pdf_path TEXT,
        FOREIGN KEY (paciente_id) REFERENCES pacientes(id) ON DELETE CASCADE
      )
    `)

    // Create audit log table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS audit_log (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        table_name TEXT NOT NULL,
        record_id INTEGER NOT NULL,
        action TEXT NOT NULL CHECK (action IN ('CREATE', 'UPDATE', 'DELETE')),
        old_values TEXT,
        new_values TEXT,
        user_id TEXT,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
  }

  private createIndexes(): void {
    if (!this.db) throw new Error('Database not initialized')

    this.db.exec(`
      CREATE INDEX IF NOT EXISTS idx_laudos_paciente ON laudos(paciente_id);
      CREATE INDEX IF NOT EXISTS idx_laudos_tipo ON laudos(tipo_laudo);
      CREATE INDEX IF NOT EXISTS idx_pacientes_nome ON pacientes(paciente);
      CREATE INDEX IF NOT EXISTS idx_pacientes_data ON pacientes(data);
      CREATE INDEX IF NOT EXISTS idx_pacientes_tutor ON pacientes(tutor);
      CREATE INDEX IF NOT EXISTS idx_audit_table_record ON audit_log(table_name, record_id);
    `)
  }

  getDatabase(): Database.Database {
    if (!this.db) {
      throw new Error('Database not initialized')
    }
    return this.db
  }

  close(): void {
    if (this.db) {
      this.db.close()
      this.db = null
    }
  }

  backup(): string {
    if (!this.db) throw new Error('Database not initialized')
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const backupPath = path.join(path.dirname(this.dbPath), `laudos-backup-${timestamp}.db`)
    
    this.db.backup(backupPath)
    return backupPath
  }

  // Trigger function for updating updated_at timestamp
  setupTriggers(): void {
    if (!this.db) throw new Error('Database not initialized')

    this.db.exec(`
      CREATE TRIGGER IF NOT EXISTS update_pacientes_timestamp 
      AFTER UPDATE ON pacientes
      BEGIN
        UPDATE pacientes SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
      END;
    `)

    this.db.exec(`
      CREATE TRIGGER IF NOT EXISTS update_laudos_timestamp 
      AFTER UPDATE ON laudos
      BEGIN
        UPDATE laudos SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
      END;
    `)
  }
}