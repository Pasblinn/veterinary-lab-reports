// Script de validação rápida do setup
const fs = require('fs');
const path = require('path');

console.log('🔍 Validando setup do Gestor de Laudos...\n');

const checks = [
  {
    name: 'package.json existe',
    check: () => fs.existsSync('./package.json'),
    fix: 'Execute: npm init'
  },
  {
    name: 'node_modules instalado',
    check: () => fs.existsSync('./node_modules'),
    fix: 'Execute: npm install'
  },
  {
    name: 'Backend compilado',
    check: () => fs.existsSync('./dist/main.js'),
    fix: 'Execute: npm run build:main'
  },
  {
    name: 'Frontend compilado',
    check: () => fs.existsSync('./dist/renderer'),
    fix: 'Execute: npm run build:renderer'
  },
  {
    name: 'Electron disponível',
    check: () => {
      try {
        require('electron');
        return true;
      } catch (e) {
        return false;
      }
    },
    fix: 'Execute: npm install electron'
  },
  {
    name: 'TypeScript configurado',
    check: () => fs.existsSync('./tsconfig.json'),
    fix: 'Arquivo tsconfig.json está faltando'
  },
  {
    name: 'Tailwind configurado',
    check: () => fs.existsSync('./tailwind.config.js'),
    fix: 'Arquivo tailwind.config.js está faltando'
  },
  {
    name: 'Estrutura src/ existe',
    check: () => fs.existsSync('./src'),
    fix: 'Pasta src/ está faltando'
  },
  {
    name: 'Estrutura electron/ existe',
    check: () => fs.existsSync('./electron'),
    fix: 'Pasta electron/ está faltando'
  },
  {
    name: 'Arquivos de build existem',
    check: () => fs.existsSync('./dist'),
    fix: 'Execute: npm run build'
  }
];

let allPassed = true;
let passedCount = 0;

checks.forEach((check, index) => {
  const passed = check.check();
  const status = passed ? '✅' : '❌';
  const message = passed ? 'OK' : `FALHOU - ${check.fix}`;
  
  console.log(`${status} ${check.name}: ${message}`);
  
  if (passed) {
    passedCount++;
  } else {
    allPassed = false;
  }
});

console.log(`\n📊 Resultado: ${passedCount}/${checks.length} verificações passaram`);

if (allPassed) {
  console.log('\n🎉 Setup está completo! Você pode executar:');
  console.log('   npm run dev    # Para modo desenvolvimento');
  console.log('   npm run build  # Para build de produção');
} else {
  console.log('\n⚠️  Alguns problemas foram encontrados. Corrija-os antes de executar o aplicativo.');
}

// Verificações de dependências críticas
console.log('\n🔗 Verificando dependências críticas...');

const criticalDeps = [
  'react',
  'react-dom', 
  'electron',
  'better-sqlite3',
  'puppeteer',
  'react-hook-form',
  'react-router-dom'
];

try {
  const packageJson = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
  const allDeps = { ...packageJson.dependencies, ...packageJson.devDependencies };
  
  criticalDeps.forEach(dep => {
    if (allDeps[dep]) {
      console.log(`✅ ${dep}: ${allDeps[dep]}`);
    } else {
      console.log(`❌ ${dep}: NÃO INSTALADO`);
      allPassed = false;
    }
  });
} catch (e) {
  console.log('❌ Erro ao ler package.json');
  allPassed = false;
}

console.log('\n' + '='.repeat(50));

if (allPassed) {
  console.log('🚀 TUDO PRONTO! O aplicativo está configurado corretamente.');
  console.log('\n📋 Próximos passos:');
  console.log('1. Execute "npm run dev" para iniciar em modo desenvolvimento');
  console.log('2. O aplicativo abrirá automaticamente');
  console.log('3. Teste as funcionalidades conforme descrito em COMO_TESTAR.md');
} else {
  console.log('🔧 SETUP INCOMPLETO! Corrija os problemas acima primeiro.');
}