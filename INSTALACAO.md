# 📥 Guia de Instalação - Gestor de Laudos

## Requisitos do Sistema

### Windows (Recomendado)
- **Sistema Operacional**: Windows 10 ou Windows 11 (64-bit)
- **RAM**: Mínimo 4GB, recomendado 8GB
- **Espaço em Disco**: 500MB livres para instalação
- **Resolução**: Mínimo 1280x720, recomendado 1366x768 ou superior

### Outros Sistemas (Suporte Limitado)
- Linux Ubuntu 18.04+ ou equivalente
- macOS 10.14+ (Mojave)

## 🚀 Instalação para Usuários Finais

### Opção 1: Instalador NSIS (Recomendado)
1. Baixe o arquivo `Gestor-de-Laudos-v1.0.0-x64.exe`
2. Execute o instalador como Administrador
3. Siga as instruções do assistente:
   - Aceite os termos de licença
   - Escolha o diretório de instalação (padrão: `C:\Program Files\Gestor de Laudos`)
   - Marque as opções de atalho (Desktop e Menu Iniciar)
4. Clique em "Instalar" e aguarde a conclusão
5. Execute o programa através do atalho criado

### Opção 2: Versão Portátil
1. Baixe o arquivo `Gestor-de-Laudos-v1.0.0-portable-x64.exe`
2. Coloque o arquivo em uma pasta de sua escolha
3. Execute diretamente (não requer instalação)
4. Ideal para uso em pendrive ou computadores sem permissões de administrador

## 🛠️ Instalação para Desenvolvimento

### Pré-requisitos
- Node.js 18+ (https://nodejs.org/)
- npm ou yarn
- Git (opcional)

### Passos
1. **Clone ou baixe o projeto**
   ```bash
   git clone [url-do-repositorio]
   cd laudo
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute em modo desenvolvimento**
   ```bash
   npm run dev
   ```

4. **Build para produção**
   ```bash
   npm run build
   ```

5. **Gerar executável para Windows**
   ```bash
   node build-windows.js
   ```

## 📂 Estrutura de Arquivos

Após a instalação, o programa criará os seguintes diretórios:

### Windows
- **Programa**: `C:\Program Files\Gestor de Laudos\`
- **Dados do Usuário**: `%APPDATA%\Gestor de Laudos\`
  - `laudos.db` - Banco de dados SQLite
  - `pdfs/` - PDFs gerados
  - `backups/` - Backups automáticos

### Versão Portátil
- **Programa**: Pasta onde foi colocado o executável
- **Dados**: Mesma pasta do executável
  - `data/laudos.db` - Banco de dados
  - `data/pdfs/` - PDFs gerados
  - `data/backups/` - Backups

## 🔧 Primeira Configuração

### 1. Primeira Execução
- O programa criará automaticamente o banco de dados SQLite
- A interface será exibida em português brasileiro
- Todas as configurações são automáticas

### 2. Configurações Recomendadas
1. **Backup Automático** (Configurações → Backup)
   - Configure backup semanal
   - Escolha local seguro para backups

2. **Informações da Clínica** (para PDFs)
   - Nome da clínica veterinária
   - Endereço e telefone
   - Logo (opcional)

## 🚨 Resolução de Problemas

### Problema: "Aplicativo não pode ser executado"
- **Causa**: Windows SmartScreen ou antivírus
- **Solução**: Clique em "Mais informações" → "Executar assim mesmo"
- **Alternativa**: Adicione exceção no antivírus

### Problema: "Erro ao criar banco de dados"
- **Causa**: Falta de permissões
- **Solução**: Execute como Administrador na primeira vez

### Problema: "PDF não é gerado"
- **Causa**: Falta de dependências do Chromium
- **Solução**: Reinstale o programa ou use versão portátil

### Problema: Performance lenta
- **Causa**: Muitos laudos no banco de dados
- **Solução**: 
  - Faça backup e limpe laudos antigos
  - Aumente a RAM disponível
  - Feche outros programas

## 🔄 Migração e Backup

### Backup Manual
1. Acesse Configurações → Backup
2. Clique em "Criar Backup"
3. Salve o arquivo `.db` em local seguro

### Restaurar Backup
1. Feche o programa
2. Substitua o arquivo `laudos.db` pelo backup
3. Reinicie o programa

### Migração Entre Computadores
1. Faça backup do banco de dados
2. Instale o programa no novo computador
3. Substitua o banco de dados pelo backup
4. Copie a pasta `pdfs/` se necessário

## 🆘 Suporte Técnico

### Logs de Erro
- **Windows**: `%APPDATA%\Gestor de Laudos\logs\`
- **Portátil**: `data/logs/`

### Informações Úteis para Suporte
- Versão do Windows
- Versão do programa
- Arquivo de log mais recente
- Descrição detalhada do problema

### Contato
- Para problemas técnicos, inclua sempre os logs
- Descreva os passos que levaram ao erro
- Informe se o problema é recorrente

## ✅ Verificação da Instalação

Para verificar se a instalação foi bem-sucedida:

1. ✅ O programa abre sem erros
2. ✅ É possível criar um novo laudo
3. ✅ É possível gerar PDF
4. ✅ A busca funciona corretamente
5. ✅ O backup pode ser criado

Se todos os itens estão funcionando, a instalação foi concluída com sucesso!

## 📋 Próximos Passos

1. **Leia o Manual do Usuário** (`README.md`)
2. **Configure backup automático**
3. **Crie seu primeiro laudo de teste**
4. **Personalize as informações da clínica**
5. **Treine a equipe no uso do sistema**

---

**💡 Dica**: Mantenha sempre backups atualizados e teste a restauração periodicamente!