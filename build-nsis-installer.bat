@echo off
echo ==========================================
echo   Compilando Instalador NSIS
echo ==========================================

REM Verificar se o NSIS está instalado
where makensis >nul 2>nul
if %errorlevel% neq 0 (
    echo ERRO: NSIS não está instalado ou não está no PATH
    echo.
    echo Por favor, instale o NSIS de: https://nsis.sourceforge.io/Download
    echo E adicione o diretório de instalação ao PATH do sistema
    pause
    exit /b 1
)

REM Verificar se existe o diretório win-unpacked
if not exist "release\win-unpacked" (
    echo ERRO: Diretório release\win-unpacked não encontrado
    echo.
    echo Execute primeiro o build do Electron:
    echo   npm run build-win
    pause
    exit /b 1
)

REM Verificar se o executável principal existe
if not exist "release\win-unpacked\Gestor de Laudos - Clínica Veterinária.exe" (
    echo ERRO: Executável principal não encontrado em release\win-unpacked\
    echo.
    echo Verifique se o build do Electron foi executado corretamente
    pause
    exit /b 1
)

REM Criar diretório de release se não existir
if not exist "release" mkdir release

echo.
echo Compilando instalador NSIS...
echo.

REM Compilar o instalador
makensis installer.nsi

REM Verificar se a compilação foi bem-sucedida
if %errorlevel% equ 0 (
    echo.
    echo ==========================================
    echo   Instalador criado com sucesso!
    echo ==========================================
    echo.
    echo Arquivo gerado: release\Gestor de Laudos - Clínica Veterinária-Instalador-NSIS.exe
    echo.
    echo O instalador irá:
    echo - Instalar a aplicação em Program Files
    echo - Criar atalho na área de trabalho
    echo - Criar atalho no menu iniciar
    echo - Configurar execução como administrador
    echo - Instalar desinstalador
    echo.
) else (
    echo.
    echo ==========================================
    echo   ERRO na compilação do instalador!
    echo ==========================================
    echo.
    echo Verifique os erros acima e corrija o script installer.nsi
    echo.
)

pause