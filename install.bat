@echo off
echo ================================
echo  Gestor de Laudos - Instalacao
echo ================================
echo.

echo Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERRO: Node.js nao encontrado!
    echo Por favor, instale Node.js 18+ de https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js encontrado!
echo.

echo Instalando dependencias...
call npm install
if %errorlevel% neq 0 (
    echo ERRO: Falha ao instalar dependencias!
    pause
    exit /b 1
)

echo.
echo Compilando aplicacao...
call npm run build:renderer
if %errorlevel% neq 0 (
    echo ERRO: Falha ao compilar frontend!
    pause
    exit /b 1
)

call npm run build:main
if %errorlevel% neq 0 (
    echo ERRO: Falha ao compilar backend!
    pause
    exit /b 1
)

echo.
echo Gerando executavel para Windows...
call node build-windows.js
if %errorlevel% neq 0 (
    echo ERRO: Falha ao gerar executavel!
    pause
    exit /b 1
)

echo.
echo ================================
echo  INSTALACAO CONCLUIDA!
echo ================================
echo.
echo Arquivos gerados em: release/
echo - Instalador NSIS (.exe)
echo - Versao portatil (.exe)
echo.
echo Pressione qualquer tecla para sair...
pause >nul