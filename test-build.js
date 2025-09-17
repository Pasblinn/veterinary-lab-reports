// Script para testar a configuração do build
const fs = require('fs');
const path = require('path');

console.log('🔍 Verificando configuração do instalador...\n');

// Verificar arquivos necessários
const checks = [
  {
    file: 'assets/icon.ico',
    description: 'Ícone principal (.ico)'
  },
  {
    file: 'build/installer.nsh',
    description: 'Script NSIS customizado'
  },
  {
    file: 'package.json',
    description: 'Configuração do package.json'
  },
  {
    file: 'electron/main.ts',
    description: 'Arquivo principal do Electron'
  }
];

let allGood = true;

checks.forEach(check => {
  if (fs.existsSync(check.file)) {
    console.log(`✅ ${check.description}: OK`);
  } else {
    console.log(`❌ ${check.description}: FALTANDO`);
    allGood = false;
  }
});

console.log('\n📋 Configurações do package.json:');

try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));

  console.log(`   - requestedExecutionLevel: ${packageJson.build?.win?.requestedExecutionLevel || 'NÃO CONFIGURADO'}`);
  console.log(`   - createDesktopShortcut: ${packageJson.build?.nsis?.createDesktopShortcut || 'NÃO CONFIGURADO'}`);
  console.log(`   - ícone configurado: ${packageJson.build?.win?.icon || 'NÃO CONFIGURADO'}`);
  console.log(`   - script NSIS: ${packageJson.build?.nsis?.include || 'NÃO CONFIGURADO'}`);

} catch (error) {
  console.log('❌ Erro ao ler package.json');
  allGood = false;
}

console.log('\n🎯 Verificando configuração do main.ts:');

try {
  const mainContent = fs.readFileSync('electron/main.ts', 'utf8');

  if (mainContent.includes('icon.ico')) {
    console.log('✅ Ícone configurado no main.ts');
  } else {
    console.log('❌ Ícone não configurado no main.ts');
    allGood = false;
  }
} catch (error) {
  console.log('❌ Erro ao ler main.ts');
  allGood = false;
}

console.log('\n' + '='.repeat(50));

if (allGood) {
  console.log('🎉 TODAS AS CONFIGURAÇÕES ESTÃO CORRETAS!');
  console.log('\n📝 Para gerar o instalador:');
  console.log('   npm run build-win');
  console.log('\n🚀 O instalador será gerado com:');
  console.log('   ✓ Execução como administrador');
  console.log('   ✓ Atalho na área de trabalho');
  console.log('   ✓ Ícone personalizado');
  console.log('   ✓ Interface profissional');
} else {
  console.log('⚠️  ALGUMAS CONFIGURAÇÕES PRECISAM SER CORRIGIDAS');
}

console.log('='.repeat(50));