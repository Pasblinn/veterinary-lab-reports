import { useEffect, useRef } from 'react'
import { useDebounce } from './useDebounce'

export function useAutoSave(formData: any, id?: string, isDirty?: boolean) {
  const debouncedFormData = useDebounce(formData, 3000) // Auto-save after 3 seconds of inactivity
  const lastSavedData = useRef<any>(null)
  const hasValidPatient = formData.paciente_id || (formData.selectedPatient && formData.selectedPatient.id)

  useEffect(() => {
    // Only auto-save if:
    // 1. Form is dirty (has changes)
    // 2. Has a valid patient selected
    // 3. Data has actually changed since last save
    // 4. It's an edit operation (has id)
    if (
      isDirty && 
      hasValidPatient && 
      id && 
      JSON.stringify(debouncedFormData) !== JSON.stringify(lastSavedData.current)
    ) {
      autoSave()
    }
  }, [debouncedFormData, isDirty, hasValidPatient, id])

  const autoSave = async () => {
    try {
      if (!id) return

      // Prepare data for saving
      const dataToSave = {
        ...debouncedFormData,
        paciente_id: debouncedFormData.paciente_id || debouncedFormData.selectedPatient?.id
      }

      // Remove UI-only fields
      delete dataToSave.selectedPatient

      await window.electronAPI.laudo.update(parseInt(id), dataToSave)
      lastSavedData.current = debouncedFormData
      
      // Show subtle feedback that data was auto-saved
      showAutoSaveNotification()
    } catch (error) {
      console.error('Auto-save failed:', error)
    }
  }

  const showAutoSaveNotification = () => {
    // Create a temporary notification element
    const notification = document.createElement('div')
    notification.className = 'fixed top-4 right-4 bg-green-100 text-green-800 px-4 py-2 rounded-lg shadow-md text-sm z-50'
    notification.textContent = 'Rascunho salvo automaticamente'
    document.body.appendChild(notification)

    // Remove the notification after 2 seconds
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification)
      }
    }, 2000)
  }
}