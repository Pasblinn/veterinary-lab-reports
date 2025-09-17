# 🖥️ Como Executar no Windows

## 📋 Instruções Passo a Passo

### 1. Copie os arquivos
1. Copie toda a pasta `laudo` para o Windows
2. Exemplo: `C:\Users\SeuUsuario\Desktop\laudo`

### 2. Abra o PowerShell ou CMD
1. Pressione `Win + R`
2. Digite `cmd` ou `powershell`
3. Navegue até a pasta: `cd C:\Users\SeuUsuario\Desktop\laudo`

### 3. Execute o script automático
```bash
# Execute o script que faz tudo automaticamente:
build-local.bat
```

**OU execute manualmente:**

### 4. Instalação manual
```bash
# Instalar dependências
npm install

# Compilar o projeto
npm run build:main
npm run build:renderer

# Validar setup
node test-setup.js

# Executar em desenvolvimento
npm run dev
```

## 🔧 Comandos Disponíveis

### Desenvolvimento
```bash
npm run dev                # Executa o app em modo desenvolvimento
npm run dev:vite          # Apenas o frontend (navegador)
npm run dev:electron      # Apenas o backend (Electron)
```

### Build
```bash
npm run build            # Build completo
npm run build-win        # Build específico para Windows  
npm run build-win-portable # Versão portátil para Windows
```

### Utilitários
```bash
npm run typecheck        # Verificar tipos TypeScript
npm run lint             # Verificar código
node test-setup.js       # Validar configuração
```

## 🎯 O que esperar

### 1. Primeiro boot (npm run dev)
- Frontend carrega em: http://localhost:5173
- Janela Electron abre automaticamente
- Console mostra: "Database initialized successfully"

### 2. Interface
- ✅ Menu lateral com navegação
- ✅ Dashboard com estatísticas
- ✅ Formulários de paciente e laudo
- ✅ Sistema de busca e filtros

### 3. Funcionalidades
- ✅ Criar/editar pacientes
- ✅ Criar laudos (9 tipos diferentes)
- ✅ Auto-save durante edição
- ✅ Gerar PDFs profissionais
- ✅ Backup e exportação

## 🐛 Possíveis Problemas

### Erro: "libnss3.so not found"
**Solução**: Ignore, isso é específico do Linux. No Windows funcionará.

### Erro: "Cannot find module 'electron'"
**Solução**: 
```bash
npm install electron
```

### Erro: "Permission denied"
**Solução**: Execute como Administrador

### Erro: "Port 5173 already in use"
**Solução**: 
```bash
# Mate o processo e tente novamente
taskkill /f /im node.exe
npm run dev
```

### Interface não carrega
**Solução**: 
1. Abra http://localhost:5173 no navegador
2. Verifique o console para erros
3. Tente recompilar: `npm run build:renderer`

## 📱 Como Testar

### 1. Teste Básico
1. Aplicativo abre sem erros ✅
2. Menu lateral funciona ✅
3. Dashboard mostra dados ✅

### 2. Teste de Pacientes
1. Ir para "Pacientes"
2. Verificar se lista vazia
3. Criar um paciente teste
4. Editar as informações
5. Buscar o paciente

### 3. Teste de Laudos
1. Ir para "Novo Laudo"
2. Escolher "Hemograma + Bioquímico"
3. Selecionar/criar paciente
4. Preencher alguns campos
5. Verificar auto-save (aguardar 3 segundos)
6. Salvar o laudo

### 4. Teste de PDF
1. Ir para "Laudos"
2. Clicar no ícone de impressora
3. Verificar se PDF é gerado
4. Abrir e verificar layout

### 5. Teste de Backup
1. Ir para "Configurações"
2. Clicar em "Criar Backup"
3. Verificar se arquivo é salvo

## 📞 Se der problema

Se encontrar algum erro, me envie:

1. **Comando executado**
2. **Mensagem de erro completa**
3. **Print da tela** (se relevante)
4. **Console do DevTools** (F12 no Electron)

### Exemplo:
```
Erro ao executar: npm run dev
Mensagem: "Cannot find module 'react'"
Console: TypeError at line 25 of App.tsx
Print: [anexar screenshot]
```

## 🚀 Build Final (quando tudo funcionar)

Quando o aplicativo estiver funcionando perfeitamente:

```bash
# Gerar executável final
npm run build-win

# Arquivos serão criados em:
# ./release/Gestor-de-Laudos-v1.0.0-x64.exe (instalador)
# ./release/Gestor-de-Laudos-v1.0.0-portable-x64.exe (portátil)
```

---

**💡 Dica**: Mantenha o terminal aberto para ver logs de erro em tempo real!