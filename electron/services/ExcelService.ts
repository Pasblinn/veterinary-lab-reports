import * as XLSX from 'xlsx'
import * as path from 'path'
import * as fs from 'fs'
import { app } from 'electron'
import { LaudoService } from './LaudoService'
import { PacienteService } from './PacienteService'

export class ExcelService {
  private excelDir: string

  constructor() {
    // Usar pasta Downloads do usuário
    this.excelDir = app.getPath('downloads')

    if (!fs.existsSync(this.excelDir)) {
      fs.mkdirSync(this.excelDir, { recursive: true })
    }
  }

  async generateLaudoExcel(
    laudoId: number,
    laudoService: LaudoService,
    pacienteService: PacienteService
  ): Promise<string> {
    const laudo = laudoService.getByIdWithPaciente(laudoId)

    if (!laudo) {
      throw new Error(`Laudo with ID ${laudoId} not found`)
    }

    // Parse dos dados JSON do laudo
    let dadosLaudo = {}
    try {
      dadosLaudo = JSON.parse(laudo.dados_json || '{}')
    } catch (error) {
      console.error('Error parsing dados_json for Excel:', error)
    }

    // Combinar dados do laudo com dados parseados
    const fullLaudo = { ...laudo, ...dadosLaudo }

    const excelPath = await this.createLaudoWorkbook(fullLaudo)

    // Mark laudo as printed
    laudoService.markAsPrinted(laudoId, excelPath)

    return excelPath
  }

  private async createLaudoWorkbook(laudo: any): Promise<string> {
    const workbook = XLSX.utils.book_new()

    // Aba 1: Informações do Paciente
    const patientSheet = this.createPatientSheet(laudo)
    XLSX.utils.book_append_sheet(workbook, patientSheet, 'Dados do Paciente')

    // Aba 2: Exame Hematológico
    const hematologySheet = this.createHematologySheet(laudo)
    XLSX.utils.book_append_sheet(workbook, hematologySheet, 'Hematologia')

    // Aba 3: Diferencial Leucocitário
    const differentialSheet = this.createDifferentialSheet(laudo)
    XLSX.utils.book_append_sheet(workbook, differentialSheet, 'Diferencial')

    // Aba 4: Bioquímica
    const biochemistrySheet = this.createBiochemistrySheet(laudo)
    XLSX.utils.book_append_sheet(workbook, biochemistrySheet, 'Bioquímica')

    // Aba 5: Conclusão
    const conclusionSheet = this.createConclusionSheet(laudo)
    XLSX.utils.book_append_sheet(workbook, conclusionSheet, 'Conclusão')

    // Salvar arquivo
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const fileName = `laudo-${laudo.id}-${timestamp}.xlsx`
    const excelPath = path.join(this.excelDir, fileName)

    XLSX.writeFile(workbook, excelPath)

    return excelPath
  }

  private createPatientSheet(laudo: any) {
    const data = [
      ['DADOS DO PACIENTE', ''],
      ['', ''],
      ['Paciente:', laudo.paciente?.paciente || 'N/A'],
      ['Espécie:', laudo.paciente?.especie || 'N/A'],
      ['Raça:', laudo.paciente?.raca || 'N/A'],
      ['Idade:', laudo.paciente?.idade ? laudo.paciente.idade + ' anos' : 'N/A'],
      ['Sexo:', laudo.paciente?.sexo || 'N/A'],
      ['Tutor:', laudo.paciente?.tutor || 'N/A'],
      ['Veterinário:', laudo.paciente?.veterinario || 'N/A'],
      ['Data do Exame:', this.formatDate(laudo.data_exame || laudo.created_at)],
      ['Médico Responsável:', laudo.medico_responsavel || 'N/A'],
      ['', ''],
      ['ID do Laudo:', laudo.id],
      ['Data de Criação:', this.formatDate(laudo.created_at)],
    ]

    const worksheet = XLSX.utils.aoa_to_sheet(data)

    // Aplicar formatação
    worksheet['!cols'] = [
      { width: 20 },
      { width: 30 }
    ]

    return worksheet
  }

  private createHematologySheet(laudo: any) {
    const referenceValues = this.getReferenceValues()

    const data = [
      ['EXAME HEMATOLÓGICO', '', '', ''],
      ['', '', '', ''],
      ['Parâmetro', 'Resultado', 'Unidade', 'Valores de Referência (Cães)'],
      ['Eritrócitos', laudo.eritrocitos || 'N/R', 'milhões/mm³', referenceValues.dog.eritrocitos],
      ['Hemoglobina', laudo.hemoglobina || 'N/R', 'g/dL', referenceValues.dog.hemoglobina],
      ['Hematócrito', laudo.hematocrito || 'N/R', '%', referenceValues.dog.hematocrito],
      ['VCM', laudo.vcm || 'N/R', 'fL', referenceValues.dog.vcm],
      ['CHCM', laudo.chcm || 'N/R', 'g/dL', referenceValues.dog.chcm],
      ['Proteína Total', laudo.proteina_total || 'N/R', 'g/dL', referenceValues.dog.proteina_total],
      ['Leucócitos Totais', laudo.leucocitos_totais || 'N/R', '/mm³', referenceValues.dog.leucocitos_totais],
      ['Plaquetas', laudo.plaquetas || 'N/R', '/mm³', '200.000 - 500.000'],
    ]

    const worksheet = XLSX.utils.aoa_to_sheet(data)

    worksheet['!cols'] = [
      { width: 20 },
      { width: 15 },
      { width: 15 },
      { width: 25 }
    ]

    return worksheet
  }

  private createDifferentialSheet(laudo: any) {
    const data = [
      ['DIFERENCIAL LEUCOCITÁRIO', '', ''],
      ['', '', ''],
      ['Tipo', 'Relativo (%)', 'Absoluto (/µL)'],
      ['Linfócitos', laudo.linfocitos_rel || 'N/R', laudo.linfocitos_abs || 'N/R'],
      ['Monócitos', laudo.monocitos_rel || 'N/R', laudo.monocitos_abs || 'N/R'],
      ['Segmentados', laudo.segmentados_rel || 'N/R', laudo.segmentados_abs || 'N/R'],
      ['Eosinófilos', laudo.eosinofilos_rel || 'N/R', laudo.eosinofilos_abs || 'N/R'],
      ['Bastonetes', laudo.bastonetes_rel || 'N/R', laudo.bastonetes_abs || 'N/R'],
      ['Basófilos', laudo.basofilos_rel || 'N/R', laudo.basofilos_abs || 'N/R'],
      ['Linfócitos Atípicos', laudo.linfocitos_atipicos_rel || 'N/R', laudo.linfocitos_atipicos_abs || 'N/R'],
    ]

    const worksheet = XLSX.utils.aoa_to_sheet(data)

    worksheet['!cols'] = [
      { width: 20 },
      { width: 15 },
      { width: 15 }
    ]

    return worksheet
  }

  private createBiochemistrySheet(laudo: any) {
    const referenceValues = this.getReferenceValues()

    const data = [
      ['BIOQUÍMICA SANGUÍNEA', '', '', ''],
      ['', '', '', ''],
      ['Parâmetro', 'Resultado', 'Unidade', 'Valores de Referência (Cães)'],
      ['Ureia', laudo.ureia || 'N/R', 'mg/dL', referenceValues.dog.ureia],
      ['Creatinina', laudo.creatinina || 'N/R', 'mg/dL', referenceValues.dog.creatinina],
      ['ALT (TGP)', laudo.alt || 'N/R', 'U/L', referenceValues.dog.alt],
      ['Fosfatase Alcalina', laudo.fosfatase_alcalina || 'N/R', 'U/L', referenceValues.dog.fosfatase_alcalina],
      ['Colesterol', laudo.colesterol || 'N/R', 'mg/dL', referenceValues.dog.colesterol],
      ['Triglicérides', laudo.triglicerides || 'N/R', 'mg/dL', referenceValues.dog.triglicerides],
      ['Albumina', laudo.albumina || 'N/R', 'g/dL', referenceValues.dog.albumina],
      ['GGT', laudo.ggt || 'N/R', 'U/L', referenceValues.dog.ggt],
      ['Fósforo', laudo.fosforo || 'N/R', 'mg/dL', referenceValues.dog.fosforo],
      ['Glicose', laudo.glicose || 'N/R', 'mg/dL', referenceValues.dog.glicose],
      ['Bilirrubinas Totais', laudo.bilirrubinas_totais || 'N/R', 'mg/dL', referenceValues.dog.bilirrubinas_totais],
      ['Bilirrubina Indireta', laudo.bilirrubina_indireta || 'N/R', 'mg/dL', referenceValues.dog.bilirrubina_indireta],
      ['Bilirrubina Direta', laudo.bilirrubina_direta || 'N/R', 'mg/dL', referenceValues.dog.bilirrubina_direta],
    ]

    const worksheet = XLSX.utils.aoa_to_sheet(data)

    worksheet['!cols'] = [
      { width: 20 },
      { width: 15 },
      { width: 15 },
      { width: 25 }
    ]

    return worksheet
  }

  private createConclusionSheet(laudo: any) {
    const data = [
      ['CONCLUSÃO E OBSERVAÇÕES', ''],
      ['', ''],
      ['Conclusão:', ''],
      [laudo.conclusao || 'Sem observações específicas.', ''],
      ['', ''],
      ['Observações:', ''],
      [laudo.observacoes || 'Nenhuma observação adicional.', ''],
      ['', ''],
      ['', ''],
      ['Informações do Exame:', ''],
      ['Método:', 'Colorimétrico automatizado'],
      ['Data de Emissão:', this.formatDate(new Date().toISOString())],
      ['ID do Laudo:', laudo.id],
      ['', ''],
      ['Médico Responsável:', laudo.medico_responsavel || 'Médico Veterinário'],
      ['CRMV:', 'CRMV-XX XXXXX'],
    ]

    const worksheet = XLSX.utils.aoa_to_sheet(data)

    worksheet['!cols'] = [
      { width: 25 },
      { width: 50 }
    ]

    return worksheet
  }

  private formatDate(dateString: string): string {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR')
  }

  private getReferenceValues(): any {
    return {
      dog: {
        eritrocitos: '5.5 - 8.5',
        hemoglobina: '12.0 - 18.0',
        hematocrito: '37 - 55',
        vcm: '60 - 77',
        chcm: '32 - 36',
        proteina_total: '5.4 - 7.1',
        leucocitos_totais: '6.000 - 17.000',
        ureia: '10 - 60',
        creatinina: '0.5 - 1.5',
        alt: '10 - 80',
        fosfatase_alcalina: '20 - 150',
        colesterol: '135 - 270',
        triglicerides: '20 - 150',
        albumina: '2.3 - 4.0',
        ggt: '0 - 7',
        fosforo: '2.6 - 6.2',
        glicose: '70 - 110',
        bilirrubinas_totais: '0.1 - 0.5',
        bilirrubina_indireta: '0.1 - 0.3',
        bilirrubina_direta: '0.0 - 0.2'
      }
    }
  }
}