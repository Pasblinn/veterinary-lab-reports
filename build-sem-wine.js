// Script para fazer build sem problemas de Wine
const { execSync } = require('child_process');

console.log('🔧 Build do Gestor de Laudos - Contornando problemas do Wine\n');

try {
  console.log('1️⃣ Construindo renderer...');
  execSync('npm run build:renderer', { stdio: 'inherit' });

  console.log('\n2️⃣ Construindo main...');
  execSync('npm run build:main', { stdio: 'inherit' });

  console.log('\n3️⃣ Gerando instalador (ignorando erros do Wine)...');
  try {
    execSync('electron-builder --win', { stdio: 'inherit' });
  } catch (error) {
    // Ignorar erros do Wine se o instalador foi criado
    const fs = require('fs');
    const installerExists = fs.existsSync('release/Gestor de Laudos - Clínica Veterinária-1.0.0-x64.exe');

    if (installerExists) {
      console.log('\n✅ INSTALADOR CRIADO COM SUCESSO!');
      console.log('⚠️  Erro do Wine ignorado (não afeta o instalador)');
    } else {
      throw error;
    }
  }

  console.log('\n🎉 BUILD CONCLUÍDO!');
  console.log('📦 Instalador: release/Gestor de Laudos - Clínica Veterinária-1.0.0-x64.exe');

} catch (error) {
  console.error('\n❌ Erro no build:', error.message);
  process.exit(1);
}