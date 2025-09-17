@echo off
echo ==========================================
echo   Testando Instalador NSIS
echo ==========================================

REM Verificar se o instalador foi criado
if not exist "release\Gestor de Laudos - Clínica Veterinária-Instalador-NSIS.exe" (
    echo ERRO: Instalador não encontrado!
    echo.
    echo Execute primeiro: build-nsis-installer.bat
    pause
    exit /b 1
)

REM Mostrar informações do arquivo
echo Informações do instalador:
echo.
dir "release\Gestor de Laudos - Clínica Veterinária-Instalador-NSIS.exe"
echo.

REM Perguntar se quer executar o instalador
echo Deseja executar o instalador para teste? (S/N)
set /p choice=

if /i "%choice%"=="S" (
    echo.
    echo Executando instalador...
    echo ATENÇÃO: O instalador será executado com privilégios de administrador
    echo.
    "release\Gestor de Laudos - Clínica Veterinária-Instalador-NSIS.exe"
) else (
    echo.
    echo Instalador pronto para distribuição!
    echo.
)

pause