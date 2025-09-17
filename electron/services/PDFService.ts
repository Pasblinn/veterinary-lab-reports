import puppeteer from 'puppeteer'
import * as path from 'path'
import * as fs from 'fs'
import { app } from 'electron'
import { LaudoService } from './LaudoService'
import { PacienteService } from './PacienteService'

export class PDFService {
  private templatePath: string

  constructor() {
    const userDataPath = app.getPath('userData')
    this.templatePath = path.join(userDataPath, 'pdf-templates')
    
    // Ensure templates directory exists
    if (!fs.existsSync(this.templatePath)) {
      fs.mkdirSync(this.templatePath, { recursive: true })
    }
  }

  async generateLaudoPDF(
    laudoId: number, 
    laudoService: LaudoService, 
    pacienteService: PacienteService
  ): Promise<string> {
    const laudo = laudoService.getByIdWithPaciente(laudoId)
    
    if (!laudo) {
      throw new Error(`Laudo with ID ${laudoId} not found`)
    }

    const html = this.generateLaudoHTML(laudo)
    const pdfPath = await this.htmlToPDF(html, `laudo-${laudoId}`)
    
    // Mark laudo as printed
    laudoService.markAsPrinted(laudoId, pdfPath)
    
    return pdfPath
  }

  private generateLaudoHTML(laudo: any): string {
    // Parse dos dados JSON do laudo
    let dadosLaudo = {}
    try {
      dadosLaudo = JSON.parse(laudo.dados_json || '{}')
    } catch (error) {
      console.error('Error parsing dados_json for PDF:', error)
    }

    // Combinar dados do laudo com dados parseados
    const fullLaudo = { ...laudo, ...dadosLaudo }

    const referenceValues = this.getReferenceValues()

    return `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Laudo Laboratorial - ${laudo.paciente.paciente}</title>
        <style>
            ${this.getStyles()}
        </style>
    </head>
    <body>
        <div class="container">
            ${this.generateHeader()}
            ${this.generatePatientInfo(laudo)}
            ${this.generateHematologySection(laudo, referenceValues)}
            ${this.generateDifferentialSection(laudo)}
            ${this.generatePlateletSection(laudo)}
            ${this.generateBiochemistrySection(laudo, referenceValues)}
            ${this.generateConclusionSection(laudo)}
            ${this.generateFooter(laudo)}
        </div>
    </body>
    </html>
    `
  }

  private getStyles(): string {
    return `
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      
      body {
        font-family: 'Arial', sans-serif;
        font-size: 12px;
        line-height: 1.4;
        color: #333;
      }
      
      .container {
        max-width: 210mm;
        margin: 0 auto;
        padding: 20px;
      }
      
      .header {
        text-align: center;
        border-bottom: 2px solid #2563eb;
        padding-bottom: 15px;
        margin-bottom: 20px;
      }
      
      .clinic-name {
        font-size: 24px;
        font-weight: bold;
        color: #2563eb;
        margin-bottom: 5px;
      }
      
      .clinic-info {
        font-size: 14px;
        color: #666;
      }
      
      .section {
        margin-bottom: 25px;
      }
      
      .section-title {
        background-color: #f3f4f6;
        padding: 8px 12px;
        font-weight: bold;
        font-size: 14px;
        color: #374151;
        border-left: 4px solid #2563eb;
        margin-bottom: 10px;
      }
      
      .patient-info {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px;
        margin-bottom: 20px;
      }
      
      .info-group {
        display: flex;
        margin-bottom: 8px;
      }
      
      .info-label {
        font-weight: bold;
        min-width: 120px;
        color: #4b5563;
      }
      
      .info-value {
        color: #111827;
      }
      
      table {
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 15px;
      }
      
      th, td {
        border: 1px solid #d1d5db;
        padding: 8px;
        text-align: left;
      }
      
      th {
        background-color: #f9fafb;
        font-weight: bold;
        color: #374151;
      }
      
      .value-cell {
        text-align: center;
        font-weight: 500;
      }
      
      .unit-cell {
        text-align: center;
        color: #6b7280;
        font-size: 11px;
      }
      
      .reference-cell {
        text-align: center;
        color: #6b7280;
        font-size: 10px;
      }
      
      .conclusion {
        background-color: #f9fafb;
        padding: 15px;
        border-radius: 5px;
        border-left: 4px solid #10b981;
      }
      
      .conclusion-title {
        font-weight: bold;
        margin-bottom: 8px;
        color: #065f46;
      }
      
      .footer {
        margin-top: 40px;
        border-top: 1px solid #d1d5db;
        padding-top: 15px;
        display: flex;
        justify-content: space-between;
        align-items: end;
      }
      
      .signature-area {
        text-align: center;
      }
      
      .signature-line {
        border-top: 1px solid #333;
        width: 200px;
        margin: 30px auto 5px;
      }
      
      .method-info {
        font-size: 10px;
        color: #6b7280;
      }
      
      .no-value {
        color: #9ca3af;
        font-style: italic;
      }
    `
  }

  private generateHeader(): string {
    return `
      <div class="header">
        <div class="clinic-name">CLÍNICA VETERINÁRIA</div>
        <div class="clinic-info">
          Laboratório de Análises Clínicas Veterinárias<br>
          Endereço da Clínica • Telefone: (XX) XXXX-XXXX<br>
          Email: contato@clinica.com.br
        </div>
      </div>
    `
  }

  private generatePatientInfo(laudo: any): string {
    return `
      <div class="section">
        <div class="section-title">DADOS DO PACIENTE</div>
        <div class="patient-info">
          <div>
            <div class="info-group">
              <span class="info-label">Paciente:</span>
              <span class="info-value">${laudo.paciente.paciente || 'N/A'}</span>
            </div>
            <div class="info-group">
              <span class="info-label">Espécie:</span>
              <span class="info-value">${laudo.paciente.especie || 'N/A'}</span>
            </div>
            <div class="info-group">
              <span class="info-label">Raça:</span>
              <span class="info-value">${laudo.paciente.raca || 'N/A'}</span>
            </div>
            <div class="info-group">
              <span class="info-label">Idade:</span>
              <span class="info-value">${laudo.paciente.idade ? laudo.paciente.idade + ' anos' : 'N/A'}</span>
            </div>
          </div>
          <div>
            <div class="info-group">
              <span class="info-label">Tutor:</span>
              <span class="info-value">${laudo.paciente.tutor || 'N/A'}</span>
            </div>
            <div class="info-group">
              <span class="info-label">Sexo:</span>
              <span class="info-value">${laudo.paciente.sexo || 'N/A'}</span>
            </div>
            <div class="info-group">
              <span class="info-label">Data do Exame:</span>
              <span class="info-value">${this.formatDate(laudo.data_exame || laudo.created_at)}</span>
            </div>
            <div class="info-group">
              <span class="info-label">Médico:</span>
              <span class="info-value">${laudo.medico_responsavel || 'N/A'}</span>
            </div>
          </div>
        </div>
      </div>
    `
  }

  private generateHematologySection(laudo: any, referenceValues: any): string {
    const hematologyData = [
      { name: 'Eritrócitos', value: laudo.eritrocitos, unit: 'milhões/mm³', ref: referenceValues.dog.eritrocitos },
      { name: 'Hemoglobina', value: laudo.hemoglobina, unit: 'g/dL', ref: referenceValues.dog.hemoglobina },
      { name: 'Hematócrito', value: laudo.hematocrito, unit: '%', ref: referenceValues.dog.hematocrito },
      { name: 'VCM', value: laudo.vcm, unit: 'fL', ref: referenceValues.dog.vcm },
      { name: 'CHCM', value: laudo.chcm, unit: 'g/dL', ref: referenceValues.dog.chcm },
      { name: 'Proteína Total', value: laudo.proteina_total, unit: 'g/dL', ref: referenceValues.dog.proteina_total },
      { name: 'Leucócitos Totais', value: laudo.leucocitos_totais, unit: '/mm³', ref: referenceValues.dog.leucocitos_totais },
    ]

    return `
      <div class="section">
        <div class="section-title">EXAME HEMATOLÓGICO</div>
        <table>
          <thead>
            <tr>
              <th>Parâmetro</th>
              <th>Resultado</th>
              <th>Unidade</th>
              <th>Valores de Referência (Cães)</th>
            </tr>
          </thead>
          <tbody>
            ${hematologyData.map(item => `
              <tr>
                <td>${item.name}</td>
                <td class="value-cell">${item.value !== null && item.value !== undefined ? item.value : '<span class="no-value">N/R</span>'}</td>
                <td class="unit-cell">${item.unit}</td>
                <td class="reference-cell">${item.ref}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `
  }

  private generateDifferentialSection(laudo: any): string {
    const differentialData = [
      { name: 'Linfócitos', rel: laudo.linfocitos_rel, abs: laudo.linfocitos_abs },
      { name: 'Monócitos', rel: laudo.monocitos_rel, abs: laudo.monocitos_abs },
      { name: 'Segmentados', rel: laudo.segmentados_rel, abs: laudo.segmentados_abs },
      { name: 'Eosinófilos', rel: laudo.eosinofilos_rel, abs: laudo.eosinofilos_abs },
      { name: 'Bastonetes', rel: laudo.bastonetes_rel, abs: laudo.bastonetes_abs },
      { name: 'Basófilos', rel: laudo.basofilos_rel, abs: laudo.basofilos_abs },
      { name: 'Linfócitos Atípicos', rel: laudo.linfocitos_atipicos_rel, abs: laudo.linfocitos_atipicos_abs },
    ]

    return `
      <div class="section">
        <div class="section-title">DIFERENCIAL LEUCOCITÁRIO</div>
        <table>
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Relativo (%)</th>
              <th>Absoluto (/µL)</th>
            </tr>
          </thead>
          <tbody>
            ${differentialData.map(item => `
              <tr>
                <td>${item.name}</td>
                <td class="value-cell">${item.rel !== null && item.rel !== undefined ? item.rel : '<span class="no-value">N/R</span>'}</td>
                <td class="value-cell">${item.abs !== null && item.abs !== undefined ? item.abs : '<span class="no-value">N/R</span>'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `
  }

  private generatePlateletSection(laudo: any): string {
    return `
      <div class="section">
        <div class="section-title">PLAQUETAS</div>
        <table>
          <thead>
            <tr>
              <th>Parâmetro</th>
              <th>Resultado</th>
              <th>Unidade</th>
              <th>Valores de Referência</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Plaquetas</td>
              <td class="value-cell">${laudo.plaquetas !== null && laudo.plaquetas !== undefined ? laudo.plaquetas : '<span class="no-value">N/R</span>'}</td>
              <td class="unit-cell">/mm³</td>
              <td class="reference-cell">200.000 - 500.000</td>
            </tr>
          </tbody>
        </table>
        ${laudo.observacoes ? `
          <div style="margin-top: 15px;">
            <strong>Observações:</strong><br>
            ${laudo.observacoes}
          </div>
        ` : ''}
      </div>
    `
  }

  private generateBiochemistrySection(laudo: any, referenceValues: any): string {
    const biochemistryData = [
      { name: 'Ureia', value: laudo.ureia, unit: 'mg/dL', ref: referenceValues.dog.ureia },
      { name: 'Creatinina', value: laudo.creatinina, unit: 'mg/dL', ref: referenceValues.dog.creatinina },
      { name: 'ALT (TGP)', value: laudo.alt, unit: 'U/L', ref: referenceValues.dog.alt },
      { name: 'Fosfatase Alcalina', value: laudo.fosfatase_alcalina, unit: 'U/L', ref: referenceValues.dog.fosfatase_alcalina },
      { name: 'Colesterol', value: laudo.colesterol, unit: 'mg/dL', ref: referenceValues.dog.colesterol },
      { name: 'Triglicérides', value: laudo.triglicerides, unit: 'mg/dL', ref: referenceValues.dog.triglicerides },
      { name: 'Albumina', value: laudo.albumina, unit: 'g/dL', ref: referenceValues.dog.albumina },
      { name: 'GGT', value: laudo.ggt, unit: 'U/L', ref: referenceValues.dog.ggt },
      { name: 'Fósforo', value: laudo.fosforo, unit: 'mg/dL', ref: referenceValues.dog.fosforo },
      { name: 'Glicose', value: laudo.glicose, unit: 'mg/dL', ref: referenceValues.dog.glicose },
      { name: 'Bilirrubinas Totais', value: laudo.bilirrubinas_totais, unit: 'mg/dL', ref: referenceValues.dog.bilirrubinas_totais },
      { name: 'Bilirrubina Indireta', value: laudo.bilirrubina_indireta, unit: 'mg/dL', ref: referenceValues.dog.bilirrubina_indireta },
      { name: 'Bilirrubina Direta', value: laudo.bilirrubina_direta, unit: 'mg/dL', ref: referenceValues.dog.bilirrubina_direta },
    ]

    return `
      <div class="section">
        <div class="section-title">BIOQUÍMICA SANGUÍNEA</div>
        <table>
          <thead>
            <tr>
              <th>Parâmetro</th>
              <th>Resultado</th>
              <th>Unidade</th>
              <th>Valores de Referência (Cães)</th>
            </tr>
          </thead>
          <tbody>
            ${biochemistryData.map(item => `
              <tr>
                <td>${item.name}</td>
                <td class="value-cell">${item.value !== null && item.value !== undefined ? item.value : '<span class="no-value">N/R</span>'}</td>
                <td class="unit-cell">${item.unit}</td>
                <td class="reference-cell">${item.ref}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `
  }

  private generateConclusionSection(laudo: any): string {
    return `
      <div class="section">
        <div class="conclusion">
          <div class="conclusion-title">CONCLUSÃO</div>
          <div>${laudo.conclusao || 'Sem observações específicas.'}</div>
        </div>
      </div>
    `
  }

  private generateFooter(laudo: any): string {
    return `
      <div class="footer">
        <div class="method-info">
          <strong>Método:</strong> Colorimétrico automatizado<br>
          <strong>Data de emissão:</strong> ${this.formatDate(new Date().toISOString())}<br>
          <strong>ID do Laudo:</strong> ${laudo.id}
        </div>
        <div class="signature-area">
          <div class="signature-line"></div>
          <div><strong>${laudo.medico_responsavel || 'Médico Veterinário'}</strong></div>
          <div>CRMV-XX XXXXX</div>
        </div>
      </div>
    `
  }

  private async htmlToPDF(html: string, filename: string): Promise<string> {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    })
    
    try {
      const page = await browser.newPage()
      await page.setContent(html, { waitUntil: 'networkidle0' })
      
      const userDataPath = app.getPath('userData')
      const pdfDir = path.join(userDataPath, 'pdfs')
      
      if (!fs.existsSync(pdfDir)) {
        fs.mkdirSync(pdfDir, { recursive: true })
      }
      
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
      const pdfPath = path.join(pdfDir, `${filename}-${timestamp}.pdf`)
      
      await page.pdf({
        path: pdfPath,
        format: 'A4',
        margin: {
          top: '20mm',
          bottom: '20mm',
          left: '15mm',
          right: '15mm'
        },
        printBackground: true
      })
      
      return pdfPath
    } finally {
      await browser.close()
    }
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
      },
      cat: {
        eritrocitos: '5.0 - 10.0',
        hemoglobina: '8.0 - 15.0',
        hematocrito: '24 - 45',
        vcm: '39 - 55',
        chcm: '30 - 36',
        proteina_total: '5.4 - 7.8',
        leucocitos_totais: '5.500 - 19.500',
        ureia: '16 - 60',
        creatinina: '0.8 - 2.4',
        alt: '6 - 83',
        fosfatase_alcalina: '14 - 111',
        colesterol: '82 - 218',
        triglicerides: '25 - 133',
        albumina: '2.1 - 3.3',
        ggt: '0 - 5',
        fosforo: '3.1 - 7.5',
        glicose: '71 - 159',
        bilirrubinas_totais: '0.1 - 0.4',
        bilirrubina_indireta: '0.1 - 0.2',
        bilirrubina_direta: '0.0 - 0.1'
      }
    }
  }
}