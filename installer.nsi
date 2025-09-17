; Instalador NSIS para Gestor de Laudos - Clínica Veterinária
; Criado do zero para funcionar corretamente

; Configurações básicas
!define APP_NAME "Gestor de Laudos - Clínica Veterinária"
!define APP_VERSION "1.0.0"
!define APP_PUBLISHER "Clínica Veterinária"
!define APP_URL "http://www.clinicaveterinaria.com"
!define APP_EXE "Gestor de Laudos - Clínica Veterinária.exe"
!define APP_ICON "assets\icon.ico"
!define UNINSTALLER_NAME "Uninstall.exe"

; Configuração do instalador
Name "${APP_NAME}"
OutFile "release\${APP_NAME}-Instalador-NSIS.exe"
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
!insertmacro MUI_PAGE_LICENSE "LICENSE"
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
!insertmacro MUI_LANGUAGE "PortugueseBR"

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

  ; Criar arquivo de licença se não existir
  IfFileExists "$INSTDIR\LICENSE.txt" +3 0
    FileOpen $9 "$INSTDIR\LICENSE.txt" w
    FileWrite $9 "MIT License - ${APP_NAME}"
    FileClose $9

  ; Criar atalho na área de trabalho (execução direta)
  CreateShortCut "$DESKTOP\${APP_NAME}.lnk" "$INSTDIR\${APP_EXE}" "" "$INSTDIR\${APP_EXE}" 0

  ; Criar atalho no menu iniciar
  CreateDirectory "$SMPROGRAMS\${APP_NAME}"
  CreateShortCut "$SMPROGRAMS\${APP_NAME}\${APP_NAME}.lnk" "$INSTDIR\${APP_EXE}" "" "$INSTDIR\${APP_EXE}" 0
  CreateShortCut "$SMPROGRAMS\${APP_NAME}\Desinstalar.lnk" "$INSTDIR\${UNINSTALLER_NAME}" "" "$INSTDIR\${UNINSTALLER_NAME}" 0

  ; Configurar atalhos para sempre executar como administrador usando propriedades do Windows
  ; Criar arquivo VBS para configurar execução como administrador
  FileOpen $9 "$INSTDIR\configure-admin.vbs" w
  FileWrite $9 'Set objShell = CreateObject("WScript.Shell")$\r$\n'
  FileWrite $9 'Set objDesktopLink = objShell.CreateShortcut("$DESKTOP\${APP_NAME}.lnk")$\r$\n'
  FileWrite $9 'objDesktopLink.TargetPath = "$INSTDIR\${APP_EXE}"$\r$\n'
  FileWrite $9 'objDesktopLink.WorkingDirectory = "$INSTDIR"$\r$\n'
  FileWrite $9 'objDesktopLink.IconLocation = "$INSTDIR\${APP_EXE}"$\r$\n'
  FileWrite $9 'objDesktopLink.Save$\r$\n'
  FileWrite $9 'Set objStartLink = objShell.CreateShortcut("$SMPROGRAMS\${APP_NAME}\${APP_NAME}.lnk")$\r$\n'
  FileWrite $9 'objStartLink.TargetPath = "$INSTDIR\${APP_EXE}"$\r$\n'
  FileWrite $9 'objStartLink.WorkingDirectory = "$INSTDIR"$\r$\n'
  FileWrite $9 'objStartLink.IconLocation = "$INSTDIR\${APP_EXE}"$\r$\n'
  FileWrite $9 'objStartLink.Save$\r$\n'
  FileClose $9

  ; Executar o script VBS para configurar os atalhos
  Exec 'cscript.exe "$INSTDIR\configure-admin.vbs" //NoLogo'

  ; Aguardar um momento e limpar o arquivo temporário
  Sleep 1000
  Delete "$INSTDIR\configure-admin.vbs"
SectionEnd

; Seção de criação do desinstalador
Section -AdditionalIcons
  WriteIniStr "$INSTDIR\${APP_NAME}.url" "InternetShortcut" "URL" "${APP_URL}"
  CreateShortCut "$SMPROGRAMS\${APP_NAME}\Website.lnk" "$INSTDIR\${APP_NAME}.url"
  CreateShortCut "$SMPROGRAMS\${APP_NAME}\Desinstalar.lnk" "$INSTDIR\${UNINSTALLER_NAME}"
SectionEnd

; Seção de informações do registro
Section -Post
  WriteUninstaller "$INSTDIR\${UNINSTALLER_NAME}"
  WriteRegStr HKLM "Software\${APP_NAME}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKLM "Software\${APP_NAME}" "Version" "${APP_VERSION}"

  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "DisplayName" "${APP_NAME}"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "UninstallString" "$INSTDIR\${UNINSTALLER_NAME}"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "DisplayIcon" "$INSTDIR\${APP_EXE}"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "DisplayVersion" "${APP_VERSION}"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "Publisher" "${APP_PUBLISHER}"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "URLInfoAbout" "${APP_URL}"
  WriteRegDWORD HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "NoModify" 1
  WriteRegDWORD HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APP_NAME}" "NoRepair" 1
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
  ; Remover arquivos e atalhos
  Delete "$INSTDIR\${APP_NAME}.url"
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