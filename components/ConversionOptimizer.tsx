'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { initializeCRM } from '@/lib/crm'
import { initializeRemarketing, initializeExitIntent } from '@/lib/remarketing'
import { event } from '@/lib/analytics'

// Conversion optimization component that runs globally
export default function ConversionOptimizer() {
  const pathname = usePathname()

  useEffect(() => {
    // Initialize all conversion optimization systems
    const initSystems = async () => {
      try {
        // Initialize CRM system
        initializeCRM()

        // Initialize remarketing engine
        initializeRemarketing()

        // Initialize exit intent detection
        initializeExitIntent()

        // Track page views for conversion funnel
        localStorage.setItem('viewed_pricing', pathname.includes('/espacios') ? 'true' : 'false')

        // Track conversion optimization initialization
        event({
          action: 'conversion_optimizer_initialized',
          category: 'system',
          label: pathname,
        })

      } catch (error) {
        console.error('Error initializing conversion systems:', error)
      }
    }

    // Delay initialization to avoid blocking page load
    setTimeout(initSystems, 2000)
  }, [pathname])

  // This component doesn't render anything visible
  return null
}

// Conversion tracking utilities
export const ConversionUtils = {
  // Track micro-conversions
  trackMicroConversion: (type: string, data?: any) => {
    event({
      action: 'micro_conversion',
      category: 'conversion',
      label: type,
    })

    // Track in Meta Pixel
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('trackCustom', 'MicroConversion', {
        type,
        ...data
      })
    }
  },

  // Track scroll depth for engagement
  initScrollTracking: () => {
    if (typeof window === 'undefined') return

    let maxScroll = 0
    const trackingThresholds = [25, 50, 75, 90, 100]
    const trackedThresholds = new Set()

    const handleScroll = () => {
      const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100)

      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent

        // Track significant scroll milestones
        trackingThresholds.forEach(threshold => {
          if (scrollPercent >= threshold && !trackedThresholds.has(threshold)) {
            trackedThresholds.add(threshold)

            event({
              action: 'scroll_depth',
              category: 'engagement',
              label: `${threshold}%`,
            })

            // Track as micro-conversion for high scroll depths
            if (threshold >= 75) {
              ConversionUtils.trackMicroConversion('high_engagement_scroll', { depth: threshold })
            }
          }
        })
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  },

  // Track time on page
  initTimeTracking: () => {
    if (typeof window === 'undefined') return

    const startTime = Date.now()
    const trackingIntervals = [30, 60, 120, 300] // seconds
    const trackedIntervals = new Set()

    const trackTimeInterval = () => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000)

      trackingIntervals.forEach(interval => {
        if (timeSpent >= interval && !trackedIntervals.has(interval)) {
          trackedIntervals.add(interval)

          event({
            action: 'time_on_page',
            category: 'engagement',
            label: `${interval}s`,
          })

          // Track as micro-conversion for longer engagement
          if (interval >= 120) {
            ConversionUtils.trackMicroConversion('long_engagement', { duration: interval })
          }
        }
      })
    }

    const intervalId = setInterval(trackTimeInterval, 10000) // Check every 10 seconds
    return () => clearInterval(intervalId)
  },

  // Track click patterns for optimization
  initClickTracking: () => {
    if (typeof window === 'undefined') return

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement

      // Track clicks on important elements
      if (target.matches('button') || target.closest('button')) {
        const button = target.closest('button')
        const buttonText = button?.textContent?.trim() || 'unknown'

        event({
          action: 'button_click',
          category: 'interaction',
          label: buttonText,
        })
      }

      // Track navigation clicks
      if (target.matches('a') || target.closest('a')) {
        const link = target.closest('a')
        const href = link?.href || ''

        if (href.includes('tel:') || href.includes('mailto:') || href.includes('wa.me')) {
          ConversionUtils.trackMicroConversion('contact_intent', { type: href.split(':')[0] })
        }
      }

      // Track CTA clicks
      if (target.matches('.btn-primary') || target.closest('.btn-primary')) {
        ConversionUtils.trackMicroConversion('primary_cta_click', { element: target.textContent })
      }
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  },

  // Track form interactions
  initFormTracking: () => {
    if (typeof window === 'undefined') return

    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement

      if (target.matches('input') || target.matches('textarea') || target.matches('select')) {
        const form = target.closest('form')
        const formId = form?.id || 'unknown'

        event({
          action: 'form_field_focus',
          category: 'form_interaction',
          label: `${formId}_${target.tagName.toLowerCase()}`,
        })

        // Track as micro-conversion on first form interaction
        if (!sessionStorage.getItem('form_interaction_tracked')) {
          sessionStorage.setItem('form_interaction_tracked', 'true')
          ConversionUtils.trackMicroConversion('form_engagement_start')
        }
      }
    }

    document.addEventListener('focus', handleFocus, true)
    return () => document.removeEventListener('focus', handleFocus, true)
  }
}

// Conversion funnel tracking
export const ConversionFunnel = {
  // Define funnel steps
  steps: [
    'landing',           // Arrived on site
    'exploration',       // Viewed multiple pages
    'interest',          // Used calculator or viewed spaces
    'consideration',     // Spent significant time or interacted with forms
    'intent',           // Filled contact form or attempted contact
    'conversion'        // Actual booking/conversion
  ],

  // Track funnel progression
  trackStep: (step: string, data?: any) => {
    const currentStep = localStorage.getItem('funnel_step') || 'landing'
    const stepIndex = ConversionFunnel.steps.indexOf(step)
    const currentIndex = ConversionFunnel.steps.indexOf(currentStep)

    // Only advance, never go backwards
    if (stepIndex > currentIndex) {
      localStorage.setItem('funnel_step', step)

      event({
        action: 'funnel_progression',
        category: 'conversion_funnel',
        label: `${currentStep}_to_${step}`,
      })

      // Track in Meta Pixel
      if (typeof window !== 'undefined' && (window as any).fbq) {
        (window as any).fbq('trackCustom', 'FunnelProgression', {
          from_step: currentStep,
          to_step: step,
          ...data
        })
      }
    }
  },

  // Auto-detect funnel progression
  initAutoTracking: () => {
    if (typeof window === 'undefined') return

    // Track exploration (multiple page views)
    const pageViews = parseInt(sessionStorage.getItem('page_views') || '0') + 1
    sessionStorage.setItem('page_views', pageViews.toString())

    if (pageViews >= 3) {
      ConversionFunnel.trackStep('exploration')
    }

    // Track interest based on specific interactions
    const handleInterestSignals = () => {
      const hasUsedCalculator = localStorage.getItem('used_calculator') === 'true'
      const hasViewedSpaces = localStorage.getItem('viewed_pricing') === 'true'

      if (hasUsedCalculator || hasViewedSpaces) {
        ConversionFunnel.trackStep('interest')
      }
    }

    // Track consideration based on engagement depth
    const timeOnSite = Date.now() - (parseInt(sessionStorage.getItem('session_start') || '0') || Date.now())
    if (timeOnSite > 120000) { // 2 minutes
      ConversionFunnel.trackStep('consideration')
    }

    // Check for interest signals
    setTimeout(handleInterestSignals, 1000)
  }
}

// A/B test conversion variants
export const ABTestConversions = {
  // Test different CTA texts based on current A/B test
  getCTAText: (defaultText: string, testId: string) => {
    if (typeof window === 'undefined') return defaultText

    try {
      const stored = localStorage.getItem('palacio33_ab_tests')
      const assignments = stored ? JSON.parse(stored) : {}
      const variant = assignments[testId]

      const ctaVariants: Record<string, Record<string, string>> = {
        hero_cta_text: {
          control: 'Cotizar Evento',
          variant_a: 'Empezar Mi Celebración'
        },
        contact_form_title: {
          control: 'Contacta con Nosotros',
          variant_a: 'Hagamos Realidad Tu Sueño'
        }
      }

      return ctaVariants[testId]?.[variant] || defaultText
    } catch {
      return defaultText
    }
  },

  // Track A/B test conversions
  trackConversion: (testId: string, conversionType: string) => {
    if (typeof window === 'undefined') return

    try {
      const stored = localStorage.getItem('palacio33_ab_tests')
      const assignments = stored ? JSON.parse(stored) : {}
      const variant = assignments[testId]

      if (variant) {
        event({
          action: 'ab_test_conversion',
          category: 'experiment',
          label: `${testId}_${variant}_${conversionType}`,
        })
      }
    } catch (error) {
      console.error('Error tracking A/B test conversion:', error)
    }
  }
}