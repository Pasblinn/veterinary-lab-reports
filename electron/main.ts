import { app, BrowserWindow, ipcMain } from 'electron'
import * as path from 'path'
import { DatabaseManager } from './database/DatabaseManager'
import { LaudoService } from './services/LaudoService'
import { PacienteService } from './services/PacienteService'
import { ExcelService } from './services/ExcelService'

class App {
  private mainWindow: BrowserWindow | null = null
  private dbManager: DatabaseManager
  private laudoService: LaudoService
  private pacienteService: PacienteService
  private excelService: ExcelService

  constructor() {
    this.dbManager = new DatabaseManager()
    this.laudoService = new LaudoService(this.dbManager)
    this.pacienteService = new PacienteService(this.dbManager)
    this.excelService = new ExcelService()
    
    this.setupEventHandlers()
    this.setupIpcHandlers()
  }

  private setupEventHandlers() {
    app.whenReady().then(() => {
      this.createWindow()
      this.dbManager.initialize()

      app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
          this.createWindow()
        }
      })
    })

    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit()
      }
    })

    app.on('before-quit', () => {
      this.dbManager.close()
    })
  }

  private createWindow() {
    this.mainWindow = new BrowserWindow({
      width: 1400,
      height: 900,
      minWidth: 1200,
      minHeight: 800,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        webSecurity: true,
        preload: path.join(__dirname, 'preload.js'),
      },
      titleBarStyle: 'default',
      show: false,
      frame: true,
      autoHideMenuBar: true,
      icon: path.join(__dirname, '../assets/icon.ico'),
      title: 'Gestor de Laudos - Clínica Veterinária'
    })

    const isDev = process.env.NODE_ENV === 'development'
    
    if (isDev) {
      this.mainWindow.loadURL('http://localhost:5173')
      this.mainWindow.webContents.openDevTools()
    } else {
      this.mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
    }

    this.mainWindow.once('ready-to-show', () => {
      this.mainWindow?.show()
    })
  }

  private setupIpcHandlers() {
    // Paciente handlers
    ipcMain.handle('paciente:create', async (_, paciente) => {
      return this.pacienteService.create(paciente)
    })

    ipcMain.handle('paciente:update', async (_, id, paciente) => {
      return this.pacienteService.update(id, paciente)
    })

    ipcMain.handle('paciente:delete', async (_, id) => {
      return this.pacienteService.delete(id)
    })

    ipcMain.handle('paciente:getById', async (_, id) => {
      return this.pacienteService.getById(id)
    })

    ipcMain.handle('paciente:search', async (_, query) => {
      return this.pacienteService.search(query)
    })

    ipcMain.handle('paciente:getAll', async () => {
      return this.pacienteService.getAll()
    })

    // Laudo handlers
    ipcMain.handle('laudo:create', async (_, laudo) => {
      return await this.laudoService.create(laudo)
    })

    ipcMain.handle('laudo:update', async (_, id, laudo) => {
      return await this.laudoService.update(id, laudo)
    })

    ipcMain.handle('laudo:delete', async (_, id) => {
      return this.laudoService.delete(id)
    })

    ipcMain.handle('laudo:getById', async (_, id) => {
      return this.laudoService.getById(id)
    })

    ipcMain.handle('laudo:getByIdWithPaciente', async (_, id) => {
      return this.laudoService.getByIdWithPaciente(id)
    })

    ipcMain.handle('laudo:getByPacienteId', async (_, pacienteId) => {
      return this.laudoService.getByPacienteId(pacienteId)
    })

    ipcMain.handle('laudo:search', async (_, filters) => {
      return this.laudoService.search(filters)
    })

    ipcMain.handle('laudo:getAll', async (_, pagination) => {
      return this.laudoService.getAll(pagination)
    })

    // Excel handlers
    ipcMain.handle('excel:generate', async (_, laudoId) => {
      return this.excelService.generateLaudoExcel(laudoId, this.laudoService, this.pacienteService)
    })

    // Database handlers
    ipcMain.handle('db:backup', async () => {
      return this.dbManager.backup()
    })

    ipcMain.handle('db:export', async (_, format) => {
      return this.laudoService.exportData(format)
    })
  }
}

new App()