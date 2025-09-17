@echo off
echo ================================
echo  Gestor de Laudos - Build Script
echo ================================
echo.

echo [1/4] Limpando builds anteriores...
if exist dist rmdir /s /q dist
if exist release rmdir /s /q release

echo [2/4] Construindo renderer (frontend)...
call npm run build:renderer
if %errorlevel% neq 0 (
    echo ERRO: Falha ao construir renderer
    pause
    exit /b 1
)

echo [3/4] Construindo main (backend)...
call npm run build:main
if %errorlevel% neq 0 (
    echo ERRO: Falha ao construir main
    pause
    exit /b 1
)

echo [4/4] Gerando instalador NSIS...
call npm run build-win
if %errorlevel% neq 0 (
    echo ERRO: Falha ao gerar instalador
    pause
    exit /b 1
)

echo.
echo ================================
echo  Build concluído com sucesso!
echo ================================
echo.
echo Instalador gerado em: release/
dir release\*.exe /b
echo.
echo CARACTERÍSTICAS DO INSTALADOR:
echo - Sempre executa como administrador
echo - Cria atalho na área de trabalho automaticamente
echo - Interface profissional em português
echo - Associação de arquivos .laudo
echo - Desinstalação limpa
echo.
pause