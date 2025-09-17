#!/usr/bin/env python3
"""
Script para criar ícones em múltiplos tamanhos para o aplicativo Electron
"""
import os
import sys
from pathlib import Path

def create_png_icon():
    """Cria um ícone PNG simples usando código Python puro"""
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        print("PIL/Pillow não encontrado. Instalando...")
        os.system("pip install Pillow")
        from PIL import Image, ImageDraw

    # Definir tamanhos para o ícone do Windows
    sizes = [16, 32, 48, 64, 128, 256]

    for size in sizes:
        # Criar imagem com fundo transparente
        img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
        draw = ImageDraw.Draw(img)

        # Calcular proporções
        center = size // 2
        radius = int(size * 0.4)

        # Desenhar círculo de fundo azul
        draw.ellipse([center - radius, center - radius, center + radius, center + radius],
                    fill=(37, 99, 235, 255))  # Azul #2563eb

        # Desenhar cruz médica branca
        cross_thickness = max(2, size // 16)
        cross_length = int(radius * 1.2)

        # Cruz vertical
        draw.rectangle([center - cross_thickness//2, center - cross_length//2,
                       center + cross_thickness//2, center + cross_length//2],
                      fill=(255, 255, 255, 255))

        # Cruz horizontal
        draw.rectangle([center - cross_length//2, center - cross_thickness//2,
                       center + cross_length//2, center + cross_thickness//2],
                      fill=(255, 255, 255, 255))

        # Salvar PNG
        img.save(f'assets/icon-{size}.png')
        print(f"Criado: assets/icon-{size}.png")

    # Criar ícone principal (256x256)
    main_img = Image.open('assets/icon-256.png')
    main_img.save('assets/icon.png')
    print("Criado: assets/icon.png")

def create_ico_file():
    """Cria arquivo .ico com múltiplos tamanhos"""
    try:
        from PIL import Image
    except ImportError:
        print("PIL/Pillow necessário para criar .ico")
        return

    # Carregar todas as imagens PNG
    sizes = [16, 32, 48, 64, 128, 256]
    images = []

    for size in sizes:
        try:
            img = Image.open(f'assets/icon-{size}.png')
            images.append(img)
        except FileNotFoundError:
            print(f"Arquivo icon-{size}.png não encontrado")

    if images:
        # Salvar como .ico
        images[0].save('assets/icon.ico', format='ICO', sizes=[(img.width, img.height) for img in images])
        print("Criado: assets/icon.ico")

if __name__ == "__main__":
    # Criar diretório assets se não existir
    Path('assets').mkdir(exist_ok=True)

    print("Criando ícones para o aplicativo...")
    create_png_icon()
    create_ico_file()
    print("Ícones criados com sucesso!")