import { ElectronAPI } from '../../../electron/preload.d'

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}