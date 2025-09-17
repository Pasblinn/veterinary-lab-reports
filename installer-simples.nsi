; Instalador NSIS Simples para Gestor de Laudos - Clínica Veterinária
; Versão simplificada e funcional

; Configurações básicas
!define APP_NAME "Gestor de Laudos - Clínica Veterinária"
!define APP_VERSION "1.0.0"
!define APP_PUBLISHER "Clínica Veterinária"
!define APP_EXE "Gestor de Laudos - Clínica Veterinária.exe"
!define APP_ICON "assets\icon.ico"
!define UNINSTALLER_NAME "Uninstall.exe"

; Configuração do instalador
Name "${APP_NAME}"
OutFile "release\${APP_NAME}-Instalador-Simples.exe"
InstallDir "$PROGRAMFILES64\${APP_NAME}"
InstallDirRegKey HKLM "Software\${APP_NAME}" "InstallLocation"
RequestExecutionLevel admin

; Configurações visuais
!include "MUI2.nsh"
!define MUI_ABORTWARNING
!define MUI_ICON "${APP_ICON}"
!define MUI_UNICON "${APP_ICON}"

; Páginas do instalador
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH

; Páginas do desinstalador
!insertmacro MUI_UNPAGE_WELCOME
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_UNPAGE_FINISH

; Idiomas
!insertmacro MUI_LANGUAGE "English"

; Função executada no início da instalação
Function .onInit
  ; Verificar se já está instalado
  ReadRegStr $R0 HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "UninstallString"
  StrCmp $R0 "" done

  MessageBox MB_OKCANCEL|MB_ICONEXCLAMATION \
    "${APP_NAME} já está instalado. $\n$\nClique 'OK' para remover a versão anterior ou 'Cancelar' para cancelar esta instalação." \
    IDOK uninst
  Abort

  uninst:
    ClearErrors
    ExecWait '$R0 _?=$INSTDIR'

    IfErrors no_remove_uninstaller done
    no_remove_uninstaller:

  done:
FunctionEnd

; Seção principal de instalação
Section "MainSection" SEC01
  SectionIn RO

  ; Definir diretório de saída
  SetOutPath "$INSTDIR"

  ; Instalar todos os arquivos do win-unpacked
  File /r "release\win-unpacked\*.*"

  ; Criar atalho na área de trabalho
  CreateShortCut "$DESKTOP\${APP_NAME}.lnk" "$INSTDIR\${APP_EXE}" "" "$INSTDIR\${APP_EXE}" 0

  ; Criar atalho no menu iniciar
  CreateDirectory "$SMPROGRAMS\${APP_NAME}"
  CreateShortCut "$SMPROGRAMS\${APP_NAME}\${APP_NAME}.lnk" "$INSTDIR\${APP_EXE}" "" "$INSTDIR\${APP_EXE}" 0
  CreateShortCut "$SMPROGRAMS\${APP_NAME}\Desinstalar.lnk" "$INSTDIR\${UNINSTALLER_NAME}" "" "$INSTDIR\${UNINSTALLER_NAME}" 0

  ; Criar desinstalador
  WriteUninstaller "$INSTDIR\${UNINSTALLER_NAME}"

  ; Registrar no sistema
  WriteRegStr HKLM "Software\${APP_NAME}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKLM "Software\${APP_NAME}" "Version" "${APP_VERSION}"

  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "DisplayName" "${APP_NAME}"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "UninstallString" "$INSTDIR\${UNINSTALLER_NAME}"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "DisplayIcon" "$INSTDIR\${APP_EXE}"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "DisplayVersion" "${APP_VERSION}"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "Publisher" "${APP_PUBLISHER}"
  WriteRegDWORD HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "NoModify" 1
  WriteRegDWORD HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "NoRepair" 1

  ; Mostrar mensagem de sucesso
  MessageBox MB_OK "Instalação concluída com sucesso!$\n$\nO ${APP_NAME} foi instalado em:$\n$INSTDIR$\n$\nUse o atalho na área de trabalho para executar."
SectionEnd

; Função do desinstalador
Function un.onUninstSuccess
  HideWindow
  MessageBox MB_ICONINFORMATION|MB_OK "${APP_NAME} foi removido com sucesso do seu computador."
FunctionEnd

Function un.onInit
  MessageBox MB_ICONQUESTION|MB_YESNO|MB_DEFBUTTON2 "Tem certeza que deseja remover completamente ${APP_NAME} e todos os seus componentes?" IDYES +2
  Abort
FunctionEnd

; Seção de desinstalação
Section Uninstall
  ; Remover desinstalador
  Delete "$INSTDIR\${UNINSTALLER_NAME}"

  ; Remover todos os arquivos da aplicação
  Delete "$INSTDIR\${APP_EXE}"
  Delete "$INSTDIR\*.dll"
  Delete "$INSTDIR\*.pak"
  Delete "$INSTDIR\*.dat"
  Delete "$INSTDIR\*.bin"
  Delete "$INSTDIR\*.json"
  Delete "$INSTDIR\*.txt"
  Delete "$INSTDIR\*.html"

  ; Remover pastas
  RMDir /r "$INSTDIR\locales"
  RMDir /r "$INSTDIR\resources"

  ; Remover atalhos
  Delete "$DESKTOP\${APP_NAME}.lnk"
  Delete "$SMPROGRAMS\${APP_NAME}\*.*"
  RMDir "$SMPROGRAMS\${APP_NAME}"

  ; Remover diretório de instalação
  RMDir "$INSTDIR"

  ; Remover entradas do registro
  DeleteRegKey HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}"
  DeleteRegKey HKLM "Software\${APP_NAME}"

  SetAutoClose true
SectionEnd