'use client'

import { event } from './analytics'

// A/B Test Configuration
interface ABTest {
  id: string
  name: string
  variants: {
    [key: string]: {
      name: string
      weight: number // 0-100
    }
  }
  isActive: boolean
}

// Define your A/B tests here
const AB_TESTS: ABTest[] = [
  {
    id: 'hero_cta_text',
    name: 'Hero CTA Button Text',
    variants: {
      control: { name: 'Cotizar Evento', weight: 50 },
      variant_a: { name: 'Empezar Mi Celebración', weight: 50 }
    },
    isActive: true
  },
  {
    id: 'contact_form_title',
    name: 'Contact Form Title',
    variants: {
      control: { name: 'Contacta con Nosotros', weight: 50 },
      variant_a: { name: 'Hagamos Realidad Tu Sueño', weight: 50 }
    },
    isActive: true
  },
  {
    id: 'chat_trigger_delay',
    name: 'Chat Widget Trigger Delay',
    variants: {
      control: { name: '30 seconds', weight: 50 },
      variant_a: { name: '10 seconds', weight: 50 }
    },
    isActive: true
  }
]

// Storage keys
const AB_TEST_STORAGE_KEY = 'palacio33_ab_tests'
const AB_TEST_USER_ID_KEY = 'palacio33_user_id'

// Generate or retrieve user ID for consistent experience
const getUserId = (): string => {
  if (typeof window === 'undefined') return 'server'

  let userId = localStorage.getItem(AB_TEST_USER_ID_KEY)
  if (!userId) {
    userId = Math.random().toString(36).substring(2) + Date.now().toString(36)
    localStorage.setItem(AB_TEST_USER_ID_KEY, userId)
  }
  return userId
}

// Hash function for consistent variant assignment
const hashString = (str: string): number => {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32bit integer
  }
  return Math.abs(hash)
}

// Get assigned variant for a test
export const getVariant = (testId: string): string => {
  if (typeof window === 'undefined') return 'control'

  const test = AB_TESTS.find(t => t.id === testId)
  if (!test || !test.isActive) return 'control'

  // Check if user already has an assigned variant
  const stored = localStorage.getItem(AB_TEST_STORAGE_KEY)
  const assignments = stored ? JSON.parse(stored) : {}

  if (assignments[testId]) {
    return assignments[testId]
  }

  // Assign variant based on user ID hash
  const userId = getUserId()
  const hash = hashString(userId + testId)
  const random = hash % 100

  let cumulativeWeight = 0
  let assignedVariant = 'control'

  for (const [variantId, config] of Object.entries(test.variants)) {
    cumulativeWeight += config.weight
    if (random < cumulativeWeight) {
      assignedVariant = variantId
      break
    }
  }

  // Store assignment
  assignments[testId] = assignedVariant
  localStorage.setItem(AB_TEST_STORAGE_KEY, JSON.stringify(assignments))

  // Track assignment in analytics
  event({
    action: 'ab_test_assigned',
    category: 'experiment',
    label: `${testId}_${assignedVariant}`,
  })

  return assignedVariant
}

// Track A/B test conversion
export const trackABTestConversion = (testId: string, conversionType: string) => {
  if (typeof window === 'undefined') return

  const variant = getVariant(testId)

  event({
    action: 'ab_test_conversion',
    category: 'experiment',
    label: `${testId}_${variant}_${conversionType}`,
  })

  // Also send to Google Analytics as a custom event
  if ((window as any).gtag) {
    (window as any).gtag('event', 'ab_test_conversion', {
      test_id: testId,
      variant: variant,
      conversion_type: conversionType,
      event_category: 'ab_testing'
    })
  }
}

// Get all active test assignments for the user
export const getAllVariants = (): Record<string, string> => {
  if (typeof window === 'undefined') return {}

  const assignments: Record<string, string> = {}

  AB_TESTS.forEach(test => {
    if (test.isActive) {
      assignments[test.id] = getVariant(test.id)
    }
  })

  return assignments
}

// React hook for A/B testing
export const useABTest = (testId: string) => {
  const variant = getVariant(testId)

  const trackConversion = (conversionType: string) => {
    trackABTestConversion(testId, conversionType)
  }

  return { variant, trackConversion }
}

// Helper to get variant-specific content
export const getVariantContent = (testId: string, content: Record<string, any>, fallback?: any) => {
  const variant = getVariant(testId)
  return content[variant] || content.control || fallback
}

// Initialize A/B tests (call this on app start)
export const initializeABTests = () => {
  if (typeof window === 'undefined') return

  // Pre-load all test assignments
  getAllVariants()

  // Send user properties to analytics
  const assignments = getAllVariants()
  const assignmentStrings = Object.entries(assignments).map(([test, variant]) => `${test}:${variant}`)

  if ((window as any).gtag) {
    (window as any).gtag('config', process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
      user_properties: {
        ab_tests: assignmentStrings.join(',')
      }
    })
  }
}