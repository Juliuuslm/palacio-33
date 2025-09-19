'use client'

import { event } from './analytics'

// Lead interface
export interface Lead {
  id: string
  email: string
  name?: string
  phone?: string
  eventType?: string
  guestCount?: number
  budget?: number
  source: string
  timestamp: Date
  score: number
  status: 'cold' | 'warm' | 'hot' | 'converted'
  interactions: Interaction[]
  lastActivity: Date
}

// Interaction tracking
export interface Interaction {
  id: string
  type: 'page_view' | 'form_fill' | 'calculator_use' | 'chat_interaction' | 'contact_attempt' | 'download' | 'video_watch'
  data?: any
  timestamp: Date
  score: number
}

// Storage keys
const LEADS_STORAGE_KEY = 'palacio33_leads'
const CURRENT_SESSION_KEY = 'palacio33_current_session'

// Get current session ID
const getSessionId = (): string => {
  if (typeof window === 'undefined') return 'server'

  let sessionId = sessionStorage.getItem(CURRENT_SESSION_KEY)
  if (!sessionId) {
    sessionId = Math.random().toString(36).substring(2) + Date.now().toString(36)
    sessionStorage.setItem(CURRENT_SESSION_KEY, sessionId)
  }
  return sessionId
}

// Load leads from localStorage
const loadLeads = (): Lead[] => {
  if (typeof window === 'undefined') return []

  try {
    const stored = localStorage.getItem(LEADS_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error('Error loading leads:', error)
    return []
  }
}

// Save leads to localStorage
const saveLeads = (leads: Lead[]): void => {
  if (typeof window === 'undefined') return

  try {
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads))
  } catch (error) {
    console.error('Error saving leads:', error)
  }
}

// Calculate lead score based on interactions
const calculateLeadScore = (lead: Lead): number => {
  let score = 0

  // Base score for having contact info
  if (lead.email) score += 20
  if (lead.phone) score += 30
  if (lead.name) score += 10

  // Event details score
  if (lead.eventType) score += 15
  if (lead.guestCount && lead.guestCount > 0) score += 10
  if (lead.budget && lead.budget > 0) score += 20

  // Interactions score
  lead.interactions.forEach(interaction => {
    score += interaction.score
  })

  // Recency bonus (more recent = higher score)
  const daysSinceLastActivity = (Date.now() - new Date(lead.lastActivity).getTime()) / (1000 * 60 * 60 * 24)
  if (daysSinceLastActivity < 1) score += 10
  else if (daysSinceLastActivity < 7) score += 5

  return Math.min(score, 100) // Cap at 100
}

// Determine lead status based on score
const getLeadStatus = (score: number): Lead['status'] => {
  if (score >= 80) return 'hot'
  if (score >= 60) return 'warm'
  if (score >= 40) return 'warm'
  return 'cold'
}

// Create or update lead
export const upsertLead = (leadData: Partial<Lead>): Lead => {
  const leads = loadLeads()

  // Find existing lead by email
  const existingIndex = leads.findIndex(lead =>
    leadData.email && lead.email === leadData.email
  )

  let lead: Lead

  if (existingIndex >= 0) {
    // Update existing lead
    lead = {
      ...leads[existingIndex],
      ...leadData,
      lastActivity: new Date(),
      interactions: leads[existingIndex].interactions || []
    } as Lead

    // Recalculate score
    lead.score = calculateLeadScore(lead)
    lead.status = getLeadStatus(lead.score)

    leads[existingIndex] = lead
  } else {
    // Create new lead
    lead = {
      id: Math.random().toString(36).substring(2) + Date.now().toString(36),
      email: leadData.email || '',
      name: leadData.name,
      phone: leadData.phone,
      eventType: leadData.eventType,
      guestCount: leadData.guestCount,
      budget: leadData.budget,
      source: leadData.source || 'website',
      timestamp: new Date(),
      score: 0,
      status: 'cold',
      interactions: [],
      lastActivity: new Date()
    }

    // Calculate initial score
    lead.score = calculateLeadScore(lead)
    lead.status = getLeadStatus(lead.score)

    leads.push(lead)
  }

  saveLeads(leads)

  // Track in analytics
  event({
    action: 'lead_upserted',
    category: 'crm',
    label: `${lead.status}_${lead.score}`,
  })

  return lead
}

// Track interaction
export const trackInteraction = (email: string, interaction: Omit<Interaction, 'id' | 'timestamp'>): void => {
  if (!email) return

  const leads = loadLeads()
  const leadIndex = leads.findIndex(lead => lead.email === email)

  if (leadIndex >= 0) {
    const newInteraction: Interaction = {
      id: Math.random().toString(36).substring(2),
      timestamp: new Date(),
      ...interaction
    }

    leads[leadIndex].interactions.push(newInteraction)
    leads[leadIndex].lastActivity = new Date()

    // Recalculate score
    leads[leadIndex].score = calculateLeadScore(leads[leadIndex])
    leads[leadIndex].status = getLeadStatus(leads[leadIndex].score)

    saveLeads(leads)

    // Track in analytics
    event({
      action: 'interaction_tracked',
      category: 'crm',
      label: interaction.type,
    })
  }
}

// Get interaction scoring weights
export const InteractionScores = {
  page_view: 1,
  form_fill: 15,
  calculator_use: 10,
  chat_interaction: 5,
  contact_attempt: 20,
  download: 8,
  video_watch: 3
}

// Track page view interaction
export const trackPageView = (email: string, page: string): void => {
  trackInteraction(email, {
    type: 'page_view',
    data: { page },
    score: InteractionScores.page_view
  })
}

// Track form submission
export const trackFormSubmission = (email: string, formType: string, data?: any): void => {
  trackInteraction(email, {
    type: 'form_fill',
    data: { formType, ...data },
    score: InteractionScores.form_fill
  })
}

// Track calculator usage
export const trackCalculatorUsage = (email: string, calculationData: any): void => {
  trackInteraction(email, {
    type: 'calculator_use',
    data: calculationData,
    score: InteractionScores.calculator_use
  })
}

// Track chat interaction
export const trackChatInteraction = (email: string, chatData: any): void => {
  trackInteraction(email, {
    type: 'chat_interaction',
    data: chatData,
    score: InteractionScores.chat_interaction
  })
}

// Track contact attempt
export const trackContactAttempt = (email: string, contactType: string): void => {
  trackInteraction(email, {
    type: 'contact_attempt',
    data: { contactType },
    score: InteractionScores.contact_attempt
  })
}

// Get leads by status
export const getLeadsByStatus = (status: Lead['status']): Lead[] => {
  const leads = loadLeads()
  return leads.filter(lead => lead.status === status)
}

// Get hot leads (score >= 80)
export const getHotLeads = (): Lead[] => {
  return getLeadsByStatus('hot')
}

// Get all leads sorted by score
export const getAllLeads = (): Lead[] => {
  const leads = loadLeads()
  return leads.sort((a, b) => b.score - a.score)
}

// Get current session email (if available)
let currentSessionEmail: string | null = null

export const setCurrentSessionEmail = (email: string): void => {
  currentSessionEmail = email
}

export const getCurrentSessionEmail = (): string | null => {
  return currentSessionEmail
}

// Track anonymous user activity (before email capture)
const ANONYMOUS_INTERACTIONS_KEY = 'palacio33_anonymous_interactions'

export const trackAnonymousInteraction = (interaction: Omit<Interaction, 'id' | 'timestamp'>): void => {
  if (typeof window === 'undefined') return

  try {
    const stored = localStorage.getItem(ANONYMOUS_INTERACTIONS_KEY)
    const interactions = stored ? JSON.parse(stored) : []

    const newInteraction: Interaction = {
      id: Math.random().toString(36).substring(2),
      timestamp: new Date(),
      ...interaction
    }

    interactions.push(newInteraction)

    // Keep only last 50 interactions
    if (interactions.length > 50) {
      interactions.splice(0, interactions.length - 50)
    }

    localStorage.setItem(ANONYMOUS_INTERACTIONS_KEY, JSON.stringify(interactions))
  } catch (error) {
    console.error('Error tracking anonymous interaction:', error)
  }
}

// Convert anonymous interactions to lead when email is captured
export const convertAnonymousInteractions = (email: string): void => {
  if (typeof window === 'undefined') return

  try {
    const stored = localStorage.getItem(ANONYMOUS_INTERACTIONS_KEY)
    const interactions = stored ? JSON.parse(stored) : []

    // Apply all anonymous interactions to the new lead
    interactions.forEach((interaction: Interaction) => {
      trackInteraction(email, {
        type: interaction.type,
        data: interaction.data,
        score: interaction.score
      })
    })

    // Clear anonymous interactions
    localStorage.removeItem(ANONYMOUS_INTERACTIONS_KEY)

    // Track conversion in analytics
    event({
      action: 'anonymous_converted',
      category: 'crm',
      label: `${interactions.length}_interactions`,
    })
  } catch (error) {
    console.error('Error converting anonymous interactions:', error)
  }
}

// Initialize CRM
export const initializeCRM = (): void => {
  if (typeof window === 'undefined') return

  // Clean old leads (older than 90 days)
  const leads = loadLeads()
  const cutoffDate = new Date()
  cutoffDate.setDate(cutoffDate.getDate() - 90)

  const filteredLeads = leads.filter(lead =>
    new Date(lead.lastActivity) > cutoffDate
  )

  if (filteredLeads.length !== leads.length) {
    saveLeads(filteredLeads)
  }

  // Track CRM initialization
  event({
    action: 'crm_initialized',
    category: 'system',
    label: `${filteredLeads.length}_leads`,
  })
}