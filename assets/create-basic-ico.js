// Script para criar um arquivo ICO básico
const fs = require('fs');

// Criar um arquivo ICO muito simples (16x16) usando dados hexadecimais
// Este é um ícone básico que o Windows reconhecerá

const createBasicICO = () => {
  // Cabeçalho do arquivo ICO
  const iconDir = Buffer.alloc(6);
  iconDir.writeUInt16LE(0, 0);     // Reserved
  iconDir.writeUInt16LE(1, 2);     // Type (1 = ICO)
  iconDir.writeUInt16LE(1, 4);     // Number of images

  // Entrada do diretório para uma imagem 256x256
  const dirEntry = Buffer.alloc(16);
  dirEntry.writeUInt8(0, 0);        // Width (0 = 256)
  dirEntry.writeUInt8(0, 1);        // Height (0 = 256)
  dirEntry.writeUInt8(0, 2);        // Color count
  dirEntry.writeUInt8(0, 3);        // Reserved
  dirEntry.writeUInt16LE(1, 4);     // Planes
  dirEntry.writeUInt16LE(32, 6);    // Bits per pixel
  dirEntry.writeUInt32LE(262184, 8); // Size of bitmap data (256*256*4 + 40 + 8192)
  dirEntry.writeUInt32LE(22, 12);   // Offset to bitmap data

  // Dados da imagem (bitmap 256x256 azul com cruz branca)
  const bitmapHeader = Buffer.alloc(40);
  bitmapHeader.writeUInt32LE(40, 0);       // Header size
  bitmapHeader.writeInt32LE(256, 4);       // Width
  bitmapHeader.writeInt32LE(512, 8);       // Height (2x for AND mask)
  bitmapHeader.writeUInt16LE(1, 12);       // Planes
  bitmapHeader.writeUInt16LE(32, 14);      // Bits per pixel
  bitmapHeader.writeUInt32LE(0, 16);       // Compression
  bitmapHeader.writeUInt32LE(262144, 20);  // Image size (256*256*4)
  bitmapHeader.writeInt32LE(0, 24);        // X pixels per meter
  bitmapHeader.writeInt32LE(0, 28);        // Y pixels per meter
  bitmapHeader.writeUInt32LE(0, 32);       // Colors used
  bitmapHeader.writeUInt32LE(0, 36);       // Important colors

  // Criar dados da imagem (256x256 pixels, BGRA)
  const imageData = Buffer.alloc(256 * 256 * 4);

  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const offset = (y * 256 + x) * 4;

      // Desenhar um círculo azul com cruz branca
      const centerX = 128, centerY = 128;
      const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
      const radius = 110;

      if (distance <= radius) {
        // Dentro do círculo - verificar se é parte da cruz
        const crossThickness = 24;
        const crossLength = 80;

        if ((x >= centerX - crossThickness/2 && x <= centerX + crossThickness/2 &&
             y >= centerY - crossLength/2 && y <= centerY + crossLength/2) ||
            (y >= centerY - crossThickness/2 && y <= centerY + crossThickness/2 &&
             x >= centerX - crossLength/2 && x <= centerX + crossLength/2)) {
          // Cruz branca
          imageData[offset] = 255;     // Blue
          imageData[offset + 1] = 255; // Green
          imageData[offset + 2] = 255; // Red
          imageData[offset + 3] = 255; // Alpha
        } else {
          // Fundo azul com gradiente
          const gradientFactor = 1 - (distance / radius) * 0.3;
          imageData[offset] = Math.floor(235 * gradientFactor);     // Blue
          imageData[offset + 1] = Math.floor(99 * gradientFactor);  // Green
          imageData[offset + 2] = Math.floor(37 * gradientFactor);  // Red
          imageData[offset + 3] = 255; // Alpha
        }

        // Adicionar pequenos elementos decorativos
        // Documento no canto superior direito
        if (x >= 190 && x <= 230 && y >= 40 && y <= 90) {
          imageData[offset] = 255;
          imageData[offset + 1] = 255;
          imageData[offset + 2] = 255;
          imageData[offset + 3] = 200;
        }

        // Estetoscópio no canto inferior esquerdo
        if (distance <= 20 && x <= 60 && y >= 200) {
          imageData[offset] = 255;
          imageData[offset + 1] = 255;
          imageData[offset + 2] = 255;
          imageData[offset + 3] = 180;
        }
      } else {
        // Fora do círculo - transparente
        imageData[offset] = 0;
        imageData[offset + 1] = 0;
        imageData[offset + 2] = 0;
        imageData[offset + 3] = 0;
      }
    }
  }

  // AND mask (256x256 bits, 1 bit per pixel)
  const andMask = Buffer.alloc(8192); // 256 * 256 / 8 = 8192 bytes
  andMask.fill(255); // Tudo transparente por padrão

  // Definir pixels não transparentes na máscara AND
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const centerX = 128, centerY = 128;
      const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);

      if (distance <= 110) {
        const byteIndex = Math.floor((y * 256 + x) / 8);
        const bitIndex = 7 - ((y * 256 + x) % 8);
        andMask[byteIndex] &= ~(1 << bitIndex);
      }
    }
  }

  // Combinar tudo
  const icoFile = Buffer.concat([iconDir, dirEntry, bitmapHeader, imageData, andMask]);

  fs.writeFileSync('assets/icon.ico', icoFile);
  console.log('✅ Arquivo icon.ico criado!');
};

createBasicICO();