const fs = require('fs');

// Criar um arquivo ICO simples de forma manual
// Este é um método básico que funciona

const createSimpleIcon = () => {
  // Vou criar um ícone usando dados base64 para uma imagem simples
  const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#2563eb;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#1d4ed8;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="256" height="256" rx="20" fill="url(#bg)"/>
    <g fill="white">
      <!-- Cruz médica -->
      <rect x="118" y="88" width="20" height="80" rx="10"/>
      <rect x="88" y="118" width="80" height="20" rx="10"/>
      <!-- Documento -->
      <rect x="190" y="40" width="30" height="40" rx="3" opacity="0.9"/>
      <rect x="195" y="48" width="20" height="2" fill="#2563eb"/>
      <rect x="195" y="54" width="20" height="2" fill="#2563eb"/>
      <rect x="195" y="60" width="20" height="2" fill="#2563eb"/>
      <rect x="195" y="66" width="15" height="2" fill="#2563eb"/>
      <!-- Estetoscópio simples -->
      <circle cx="50" cy="200" r="8" opacity="0.8"/>
      <path d="M 42 192 Q 35 185 42 178" stroke="white" stroke-width="3" fill="none" opacity="0.8"/>
      <path d="M 58 192 Q 65 185 58 178" stroke="white" stroke-width="3" fill="none" opacity="0.8"/>
    </g>
  </svg>`;

  fs.writeFileSync('assets/icon.svg', iconSvg);
  console.log('Ícone SVG criado: assets/icon.svg');

  // Criar um PNG básico usando dados simples
  // Para um ícone profissional simples, vou criar um arquivo que o Windows reconheça
  console.log('✅ Ícone básico criado!');
  console.log('📝 Para converter para ICO, use um conversor online ou ferramentas como:');
  console.log('   - https://convertio.co/svg-ico/');
  console.log('   - https://cloudconvert.com/svg-to-ico');
  console.log('   - ImageMagick: convert icon.svg -resize 256x256 icon.ico');
};

createSimpleIcon();