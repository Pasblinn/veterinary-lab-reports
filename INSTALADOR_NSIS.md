# Instalador NSIS - Gestor de Laudos

Este documento explica como usar o instalador NSIS criado do zero para o Gestor de Laudos.

## 📁 Arquivos Criados

- `installer.nsi` - Script principal do instalador NSIS
- `LICENSE` - Arquivo de licença MIT
- `build-nsis-installer.bat` - Script para compilar o instalador
- `test-installer.bat` - Script para testar o instalador

## 🚀 Como Usar

### 1. Pré-requisitos

1. **Instalar NSIS**: Baixe e instale de https://nsis.sourceforge.io/Download
2. **Build da aplicação**: Execute `npm run build-win` para gerar o `win-unpacked`

### 2. Compilar o Instalador

Execute o script de compilação:
```cmd
build-nsis-installer.bat
```

### 3. Testar o Instalador

Execute o script de teste:
```cmd
test-installer.bat
```

## ✨ Funcionalidades do Instalador

### ✅ Execução como Administrador
- O aplicativo sempre será executado com privilégios de administrador
- Criado um arquivo `run-as-admin.bat` que usa PowerShell para elevar privilégios

### ✅ Atalho na Área de Trabalho
- Cria automaticamente um atalho na área de trabalho
- O atalho executa a aplicação como administrador

### ✅ Atalho no Menu Iniciar
- Cria pasta no menu iniciar com atalhos para:
  - Executar a aplicação
  - Desinstalar
  - Website (opcional)

### ✅ Instalação Completa
- Instala todos os arquivos necessários em `Program Files`
- Registra a aplicação no sistema para desinstalação
- Cria desinstalador funcional

### ✅ Desinstalação Limpa
- Remove todos os arquivos da aplicação
- Remove atalhos da área de trabalho e menu iniciar
- Limpa entradas do registro

## 🔧 Personalização

### Alterar Diretório de Instalação
Edite a linha no `installer.nsi`:
```nsis
InstallDir "$PROGRAMFILES64\${APP_NAME}"
```

### Alterar Ícone
Substitua o arquivo `assets\icon.ico` pelo seu ícone personalizado.

### Alterar Informações da Empresa
Edite as constantes no início do `installer.nsi`:
```nsis
!define APP_PUBLISHER "Sua Empresa"
!define APP_URL "http://www.suaempresa.com"
```

## 🐛 Solução de Problemas

### NSIS não encontrado
```
ERRO: NSIS não está instalado ou não está no PATH
```
**Solução**: Instale o NSIS e adicione ao PATH do sistema.

### win-unpacked não encontrado
```
ERRO: Diretório release\win-unpacked não encontrado
```
**Solução**: Execute `npm run build-win` primeiro.

### Executável principal não encontrado
```
ERRO: Executável principal não encontrado
```
**Solução**: Verifique se o build do Electron foi concluído com sucesso.

## 📋 Arquivo Gerado

O instalador será criado como:
```
release\Gestor de Laudos - Clínica Veterinária-Instalador-NSIS.exe
```

Este arquivo pode ser distribuído aos usuários finais.

## 🔒 Segurança

- O instalador requer privilégios de administrador
- Todos os arquivos são instalados em locais protegidos do sistema
- A aplicação sempre executa com privilégios elevados conforme necessário