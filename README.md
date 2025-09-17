# 🐾 Veterinary Lab Reports Management System

A desktop application built with **Electron + React + TypeScript** to help veterinarians organize and manage laboratory reports in their clinical practice.

## 💝 Personal Story

This project was created with love to help my mother, who is a veterinarian, organize her medical laboratory reports at the clinic where she works. As a busy professional, she needed a simple yet powerful tool to streamline her daily workflow and keep track of patient laboratory results efficiently.

## 🚀 Quick Start

### Option 1: Download the Installer (Windows)
**👆 [Click here to download the Windows installer](https://github.com/pasblinn/veterinary-lab-reports/releases/latest/download/Gestor%20de%20Laudos%20-%20Cl%C3%ADnica%20Veterin%C3%A1ria-Instalador-Simples.exe)**

*Note: The installer is about 126MB and includes everything needed to run the application.*

### Option 2: Build from Source

#### Prerequisites
- Node.js 18+ and npm
- Git

#### Installation Steps
```bash
# Clone the repository
git clone https://github.com/pasblinn/veterinary-lab-reports.git
cd veterinary-lab-reports

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build-win  # For Windows
npm run build      # For all platforms
```

## ✨ Features

- 📋 **Laboratory Report Management**: Create, edit, and organize veterinary laboratory reports
- 🔍 **Advanced Search & Filter**: Quickly find reports by patient, date, or test type
- 📊 **Export Functionality**: Export reports to PDF and Excel formats
- 🗃️ **SQLite Database**: Local database storage for fast and reliable data management
- 🖥️ **Cross-Platform Desktop App**: Built with Electron for Windows, macOS, and Linux
- 🎨 **Modern UI**: Clean and intuitive interface built with React and Tailwind CSS
- 🔒 **Data Security**: All data stored locally on the user's machine
- 🔄 **Auto-save**: Automatic saving every 3 seconds during editing
- 🧮 **Automatic Calculations**: Absolute values calculated automatically
- 📱 **Responsive Design**: Optimized for various screen sizes

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Backend**: Electron 29
- **Database**: SQLite with better-sqlite3
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form
- **Routing**: React Router DOM
- **State Management**: Zustand
- **Build Tool**: Vite
- **Package Manager**: npm

## 📁 Project Structure

```
laudo/
├── src/
│   ├── components/          # React components
│   ├── pages/              # Application pages
│   ├── stores/             # Zustand state management
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Utility functions
├── electron/
│   ├── main.ts             # Electron main process
│   └── preload.ts          # Electron preload script
├── assets/                 # Application assets
├── release/                # Built application files
└── dist/                   # Compiled output
```

## 🎯 Development Scripts

```bash
# Development
npm run dev                 # Start development server
npm run dev:vite           # Start Vite dev server only
npm run dev:electron       # Start Electron dev only

# Building
npm run build              # Build for all platforms
npm run build-win         # Build for Windows
npm run build-win-portable # Build Windows portable version
npm run build:renderer     # Build React app
npm run build:main         # Build Electron main process

# Quality Assurance
npm run lint               # Run ESLint
npm run typecheck          # Run TypeScript checks
```

## 🔧 Configuration

### Database
The application uses SQLite for local data storage. The database file is automatically created in the user's application data directory.

### Development Environment
Copy the example environment configuration and modify as needed:
```bash
cp .env.example .env
```

## 🚀 Deployment

The project includes automated build scripts and GitHub Actions for continuous deployment:

- **Windows Installer**: NSIS-based installer with automatic updates
- **Portable Version**: Self-contained executable
- **Cross-Platform**: AppImage (Linux) and DMG (macOS) support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Workflow
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Pablo Tadini** ([@pasblinn](https://github.com/pasblinn))
- Email: pablosotomaior@live.com
- GitHub: [@pasblinn](https://github.com/pasblinn)

## 🙏 Acknowledgments

- Built with ❤️ for veterinary professionals
- Special thanks to my mother for inspiring this project
- Thanks to the open-source community for the amazing tools and libraries

## 📞 Support

If you encounter any issues or have questions:
1. Check the [Issues](https://github.com/pasblinn/veterinary-lab-reports/issues) page
2. Create a new issue with detailed information
3. Contact: pablosotomaior@live.com

---

*Made with ❤️ to help veterinary professionals manage their laboratory reports more efficiently.*