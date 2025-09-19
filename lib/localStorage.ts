export interface ContactSubmission {
  nombre: string
  email: string
  tel?: string
  tipoEvento: string
  fecha?: string
  invitados?: string
  mensaje?: string
  createdAt: string
}

const STORAGE_KEY = 'benavento_submissions_v1'

export const saveContactSubmission = (data: Omit<ContactSubmission, 'createdAt'>): void => {
  try {
    const existing = getContactSubmissions()
    const newSubmission: ContactSubmission = {
      ...data,
      createdAt: new Date().toISOString()
    }

    existing.push(newSubmission)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
  } catch (error) {
    console.error('Error saving contact submission:', error)
  }
}

export const getContactSubmissions = (): ContactSubmission[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error getting contact submissions:', error)
    return []
  }
}

export const exportContactSubmissions = (): void => {
  try {
    const submissions = getContactSubmissions()
    const dataStr = JSON.stringify(submissions, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)

    const exportFileDefaultName = `benavento_submissions_${new Date().toISOString().split('T')[0]}.json`

    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  } catch (error) {
    console.error('Error exporting contact submissions:', error)
  }
}

export const clearContactSubmissions = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Error clearing contact submissions:', error)
  }
}