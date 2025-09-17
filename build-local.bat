@echo off
echo ================================================
echo  GESTOR DE LAUDOS - BUILD LOCAL PARA WINDOWS
echo ================================================

echo Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERRO: Node.js nao encontrado!
    echo Instale Node.js 18+ de https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js encontrado: 
node --version

echo.
echo 📦 Instalando dependencias...
call npm install
if %errorlevel% neq 0 (
    echo ❌ ERRO: Falha ao instalar dependencias
    pause
    exit /b 1
)

echo.
echo 🔧 Compilando backend...
call npm run build:main
if %errorlevel% neq 0 (
    echo ❌ ERRO: Falha ao compilar backend
    pause
    exit /b 1
)

echo.
echo 🎨 Compilando frontend...
call npm run build:renderer
if %errorlevel% neq 0 (
    echo ❌ ERRO: Falha ao compilar frontend
    pause
    exit /b 1
)

echo.
echo 🧪 Validando setup...
call node test-setup.js

echo.
echo ================================================
echo  ✅ BUILD CONCLUIDO COM SUCESSO!
echo ================================================
echo.
echo 🚀 Para testar em modo desenvolvimento:
echo    npm run dev
echo.
echo 📦 Para gerar executavel:
echo    npm run build
echo.
echo Pressione qualquer tecla para iniciar o aplicativo...
pause >nul

echo.
echo 🚀 Iniciando aplicativo...
call npm run dev