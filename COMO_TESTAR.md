# 🧪 Como Testar o Gestor de Laudos Localmente

## ⚠️ Limitação do Ambiente Atual

Como estamos executando em um ambiente WSL (Windows Subsystem for Linux), o Electron não pode ser executado diretamente aqui por falta de interface gráfica. 

**Para testar o aplicativo, você precisará executar os comandos no Windows.**

## 🚀 Instruções para Teste no Windows

### 1. Copie os arquivos para o Windows
Copie toda a pasta `laudo` para um diretório no Windows (ex: `C:\projetos\laudo`)

### 2. Instale o Node.js (se não tiver)
- Baixe e instale Node.js 18+ de: https://nodejs.org/
- Verifique a instalação: `node --version`

### 3. Instale as dependências
```bash
cd C:\projetos\laudo
npm install
```

### 4. Execute em modo desenvolvimento
```bash
npm run dev
```

## 📋 O que esperar

### Frontend (Vite) - http://localhost:5173
- Interface React rodando na porta 5173
- Auto-reload quando você modificar arquivos
- Console do navegador mostrará erros se houver

### Backend (Electron)
- Janela do aplicativo desktop será aberta
- Banco SQLite será criado automaticamente
- DevTools do Electron estarão disponíveis

## 🔧 Estrutura de Testes

### 1. Teste Básico - Inicialização
- ✅ Aplicativo abre sem erros
- ✅ Interface carrega corretamente
- ✅ Banco de dados é criado

### 2. Teste de Navegação
- ✅ Menu lateral funciona
- ✅ Páginas carregam corretamente
- ✅ Dashboard mostra estatísticas

### 3. Teste de Pacientes
- ✅ Criar novo paciente
- ✅ Buscar pacientes
- ✅ Editar informações
- ✅ Validações funcionam

### 4. Teste de Laudos
- ✅ Selecionar tipo de exame
- ✅ Preencher formulário
- ✅ Auto-save funciona
- ✅ Validações de campos
- ✅ Cálculos automáticos

### 5. Teste de PDF
- ✅ Gerar PDF do laudo
- ✅ Layout profissional
- ✅ Dados corretos

### 6. Teste de Backup
- ✅ Criar backup manual
- ✅ Exportar dados

## 🐛 Problemas Conhecidos para Corrigir

### 1. Tipos TypeScript
Alguns tipos podem precisar de ajustes nos arquivos React.

### 2. API Integration
As chamadas para `window.electronAPI` podem precisar de ajustes.

### 3. Formulários
Validações e campos específicos para cada tipo de exame.

### 4. Roteamento
Navegação entre páginas pode precisar de ajustes.

## 📝 Lista de Verificação para Teste

### Funcionalidades Principais:
- [ ] Aplicativo inicia sem erros
- [ ] Dashboard carrega e mostra dados
- [ ] Menu lateral funciona
- [ ] Criar novo paciente
- [ ] Criar novo laudo (todos os tipos)
- [ ] Auto-save durante edição
- [ ] Busca e filtros de laudos
- [ ] Editar laudo existente
- [ ] Gerar PDF
- [ ] Backup e exportação

### Interface:
- [ ] Layout responsivo
- [ ] Cores e tipografia corretas
- [ ] Ícones carregam
- [ ] Formulários bem organizados
- [ ] Validações visuais

### Performance:
- [ ] Aplicativo carrega rapidamente
- [ ] Navegação é fluida
- [ ] Busca é rápida
- [ ] PDF gera em tempo razoável

## 🔄 Ciclo de Desenvolvimento

1. **Teste** → Identifique problemas
2. **Reporte** → Me informe os problemas encontrados
3. **Correção** → Eu corrigirei os problemas
4. **Reteste** → Teste novamente
5. **Refinamento** → Ajustes e melhorias

## 📞 Como Reportar Problemas

Quando encontrar problemas, por favor inclua:

1. **Descrição**: O que estava tentando fazer
2. **Erro**: Mensagem de erro (se houver)
3. **Console**: Erros no console do DevTools
4. **Steps**: Passos para reproduzir
5. **Screenshots**: Se relevante

### Exemplo de Reporte:
```
Problema: Não consegue criar novo paciente
Erro: "Cannot read property 'nome' of undefined"
Console: TypeError na linha X do arquivo Y
Steps: 
1. Cliquei em "Novo Laudo"
2. Tentei selecionar paciente
3. Cliquei em "Novo Paciente"
4. Preenchimento nome e cliquei "Criar"
```

## 🎯 Foco dos Testes

### Prioridade Alta:
1. Fluxo completo de criação de laudo
2. Geração de PDF
3. Auto-save
4. Validações de campos

### Prioridade Média:
1. Busca e filtros
2. Edição de laudos
3. Backup/Exportação
4. Interface responsiva

### Prioridade Baixa:
1. Animações e transições
2. Tooltips e ajuda
3. Configurações avançadas

---

**💡 Dica**: Execute `npm run dev` e mantenha o terminal aberto para ver logs de erro em tempo real!