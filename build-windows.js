const { build } = require('electron-builder');

async function buildForWindows() {
  try {
    console.log('🚀 Iniciando build para Windows...');
    
    await build({
      targets: [
        {
          target: 'nsis',
          arch: ['x64', 'ia32']
        },
        {
          target: 'portable',
          arch: ['x64']
        }
      ],
      config: {
        appId: 'com.clinica.gestor-laudos',
        productName: 'Gestor de Laudos - Clínica Veterinária',
        directories: {
          output: 'release'
        },
        files: [
          'dist/**/*',
          'node_modules/**/*',
          '!node_modules/**/test/**/*',
          '!node_modules/**/.bin/**/*',
          '!node_modules/**/docs/**/*',
          '!node_modules/**/example/**/*',
          '!node_modules/**/examples/**/*'
        ],
        win: {
          target: [
            {
              target: 'nsis',
              arch: ['x64', 'ia32']
            },
            {
              target: 'portable',
              arch: ['x64']
            }
          ],
          icon: 'assets/icon.ico',
          requestedExecutionLevel: 'asInvoker',
          artifactName: '${productName}-${version}-${arch}.${ext}',
          publisherName: 'Clínica Veterinária'
        },
        nsis: {
          oneClick: false,
          allowToChangeInstallationDirectory: true,
          createDesktopShortcut: true,
          createStartMenuShortcut: true,
          shortcutName: 'Gestor de Laudos',
          installerIcon: 'assets/icon.ico',
          uninstallerIcon: 'assets/icon.ico',
          installerHeaderIcon: 'assets/icon.ico',
          license: 'LICENSE.txt',
          warningsAsErrors: false
        },
        compression: 'normal',
        nodeGypRebuild: false,
        buildDependenciesFromSource: false
      }
    });
    
    console.log('✅ Build concluído com sucesso!');
    console.log('📦 Arquivos gerados na pasta "release/"');
    console.log('💿 Instalador NSIS: .exe (x64 e x86)');
    console.log('📱 Versão portátil: .exe (x64)');
    
  } catch (error) {
    console.error('❌ Erro durante o build:', error);
    process.exit(1);
  }
}

buildForWindows();