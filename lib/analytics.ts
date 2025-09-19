'use client'

// Google Analytics 4 Configuration
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX'

// User engagement scoring system
interface UserBehavior {
  sessionStart: number
  pageViews: number
  timeOnPage: number
  formInteractions: number
  calculatorUse: number
  scrollDepth: number
  chatInteractions: number
  socialProofViews: number
  exitAttempts: number
}

class AdvancedUserTracker {
  private behavior: UserBehavior
  private engagementScore: number = 0
  private sessionId: string

  constructor() {
    this.sessionId = this.generateSessionId()
    this.behavior = {
      sessionStart: Date.now(),
      pageViews: 0,
      timeOnPage: 0,
      formInteractions: 0,
      calculatorUse: 0,
      scrollDepth: 0,
      chatInteractions: 0,
      socialProofViews: 0,
      exitAttempts: 0
    }
    this.initializeTracking()
  }

  private generateSessionId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  private initializeTracking() {
    if (typeof window === 'undefined') return

    // Track scroll depth
    let maxScroll = 0
    const trackScroll = () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      )
      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent
        this.behavior.scrollDepth = maxScroll
        this.calculateEngagementScore()
      }
    }

    // Track time on page
    const trackTime = () => {
      this.behavior.timeOnPage = Date.now() - this.behavior.sessionStart
      this.calculateEngagementScore()
    }

    window.addEventListener('scroll', trackScroll, { passive: true })
    setInterval(trackTime, 5000) // Update every 5 seconds

    // Track clicks on high-value elements
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement
      if (target.matches('[data-track="high-value"]') ||
          target.closest('[data-track="high-value"]')) {
        this.trackHighValueInteraction(target)
      }
    })
  }

  private calculateEngagementScore() {
    // Weighted scoring system
    this.engagementScore = (
      (this.behavior.timeOnPage / 60000) * 10 + // 10 points per minute
      this.behavior.pageViews * 5 + // 5 points per page view
      this.behavior.formInteractions * 15 + // 15 points per form interaction
      this.behavior.calculatorUse * 25 + // 25 points for calculator use
      (this.behavior.scrollDepth / 100) * 8 + // 8 points for full scroll
      this.behavior.chatInteractions * 20 + // 20 points per chat interaction
      this.behavior.socialProofViews * 2 - // 2 points per social proof view
      this.behavior.exitAttempts * 5 // -5 points per exit attempt
    )
  }

  private trackHighValueInteraction(element: HTMLElement) {
    const action = element.getAttribute('data-action') || 'interaction'
    this.incrementBehavior('formInteractions')

    event({
      action: 'high_value_interaction',
      category: 'engagement',
      label: action,
      value: Math.round(this.engagementScore)
    })
  }

  incrementBehavior(type: keyof UserBehavior) {
    if (typeof this.behavior[type] === 'number') {
      (this.behavior[type] as number)++
      this.calculateEngagementScore()
    }
  }

  getEngagementLevel(): 'low' | 'medium' | 'high' | 'very_high' {
    if (this.engagementScore >= 80) return 'very_high'
    if (this.engagementScore >= 50) return 'high'
    if (this.engagementScore >= 25) return 'medium'
    return 'low'
  }

  getUserBehavior() {
    return {
      ...this.behavior,
      engagementScore: this.engagementScore,
      engagementLevel: this.getEngagementLevel(),
      sessionId: this.sessionId
    }
  }
}

// Global tracker instance
let userTracker: AdvancedUserTracker | null = null

export const initializeAdvancedTracking = () => {
  if (typeof window !== 'undefined' && !userTracker) {
    userTracker = new AdvancedUserTracker()
  }
  return userTracker
}

export const getAdvancedTracker = () => {
  return userTracker || initializeAdvancedTracking()
}

// Page view tracking
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', GA_MEASUREMENT_ID, {
      page_location: url,
    })
  }

  // Update advanced tracker
  const tracker = getAdvancedTracker()
  if (tracker) {
    tracker.incrementBehavior('pageViews')
  }
}

// Custom event tracking
interface GtagEvent {
  action: string
  category: string
  label?: string
  value?: number
}

export const event = ({ action, category, label, value }: GtagEvent) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

// Enhanced E-commerce events for venue business
export const trackFormSubmission = (formType: string, eventData?: any) => {
  event({
    action: 'form_submit',
    category: 'engagement',
    label: formType,
  })

  // Send lead event for conversion tracking
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'generate_lead', {
      currency: 'MXN',
      value: 1,
      event_category: 'conversion',
      event_label: formType,
      custom_parameters: eventData,
    })
  }
}

export const trackBudgetCalculation = (eventType: string, guestCount: number, estimatedBudget: number) => {
  event({
    action: 'budget_calculated',
    category: 'engagement',
    label: eventType,
    value: estimatedBudget,
  })

  // Track as potential conversion
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'view_item', {
      currency: 'MXN',
      value: estimatedBudget,
      items: [{
        item_id: `quote_${eventType}`,
        item_name: `${eventType} Event Quote`,
        category: 'event_quote',
        quantity: 1,
        price: estimatedBudget,
        item_variant: `${guestCount}_guests`,
      }]
    })
  }
}

export const trackSpaceInteraction = (spaceName: string, interactionType: string) => {
  event({
    action: interactionType,
    category: 'space_engagement',
    label: spaceName,
  })
}

export const trackChatInteraction = (interactionType: string, messageType?: string) => {
  event({
    action: interactionType,
    category: 'chat_engagement',
    label: messageType || 'general',
  })
}

export const trackVirtualTourInteraction = (action: string, location?: string) => {
  event({
    action: action,
    category: 'virtual_tour',
    label: location || 'general',
  })
}

export const trackTestimonialInteraction = (action: string, testimonialId?: string) => {
  event({
    action: action,
    category: 'testimonials',
    label: testimonialId || 'carousel',
  })
}

export const trackContactAttempt = (method: string) => {
  event({
    action: 'contact_attempt',
    category: 'conversion',
    label: method,
  })

  // Track as conversion event
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'contact', {
      method: method,
      event_category: 'conversion'
    })
  }
}

// Social media tracking
export const trackSocialClick = (platform: string) => {
  event({
    action: 'social_click',
    category: 'social_media',
    label: platform,
  })
}

// Gallery and media tracking
export const trackGalleryInteraction = (action: string, imageId?: string) => {
  event({
    action: action,
    category: 'gallery',
    label: imageId || 'general',
  })
}

// Enhanced measurement for better insights
export const initializeAnalytics = () => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    // Enhanced measurement
    (window as any).gtag('config', GA_MEASUREMENT_ID, {
      // Enhanced measurement
      enhanced_measurement: true,

      // Conversion tracking
      send_page_view: true,

      // Custom dimensions setup
      custom_map: {
        'custom_parameter_1': 'user_type',
        'custom_parameter_2': 'event_type_interest',
        'custom_parameter_3': 'budget_range',
      },
    })
  }
}

// User properties for better segmentation
export const setUserProperties = (properties: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', GA_MEASUREMENT_ID, {
      user_properties: properties
    })
  }
}