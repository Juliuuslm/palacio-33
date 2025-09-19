'use client'

import { event } from './analytics'
import { getAllLeads, trackAnonymousInteraction, getCurrentSessionEmail, Lead } from './crm'

// Remarketing configuration
interface RemarketingConfig {
  segments: {
    [key: string]: {
      criteria: (lead: Lead) => boolean
      messages: RemarketingMessage[]
      frequency: number // hours between messages
    }
  }
}

interface RemarketingMessage {
  id: string
  type: 'notification' | 'popup' | 'email_intent'
  title: string
  message: string
  cta: string
  action: () => void
  delay: number // seconds after trigger
}

// Remarketing segments configuration
const remarketingConfig: RemarketingConfig = {
  segments: {
    abandoned_calculator: {
      criteria: (lead) => {
        const hasCalculatorUse = lead.interactions.some(i => i.type === 'calculator_use')
        const hasFormFill = lead.interactions.some(i => i.type === 'form_fill')
        const hoursSinceLastActivity = (Date.now() - new Date(lead.lastActivity).getTime()) / (1000 * 60 * 60)
        return hasCalculatorUse && !hasFormFill && hoursSinceLastActivity >= 2 && hoursSinceLastActivity <= 48
      },
      messages: [
        {
          id: 'calc_abandon_1',
          type: 'popup',
          title: '💰 ¿Olvidaste tu cotización?',
          message: 'Tu presupuesto personalizado está listo. Solo necesitamos unos datos para enviártelo.',
          cta: 'Recibir Mi Cotización',
          action: () => {
            const calculatorSection = document.getElementById('budget-calculator')
            if (calculatorSection) {
              calculatorSection.scrollIntoView({ behavior: 'smooth' })
            }
          },
          delay: 10
        }
      ],
      frequency: 24
    },

    high_value_visitor: {
      criteria: (lead) => {
        const pageViews = lead.interactions.filter(i => i.type === 'page_view').length
        const hasContactAttempt = lead.interactions.some(i => i.type === 'contact_attempt')
        return pageViews >= 5 && !hasContactAttempt && lead.score >= 40
      },
      messages: [
        {
          id: 'high_value_1',
          type: 'popup',
          title: '🎊 ¿Te ayudamos a planear tu evento?',
          message: 'Vemos que estás muy interesado en nuestros espacios. ¿Te gustaría hablar con un experto?',
          cta: 'Hablar con un Experto',
          action: () => {
            window.open('https://wa.me/5233XXXXXXXX?text=Hola, estoy interesado en sus espacios para eventos', '_blank')
          },
          delay: 30
        }
      ],
      frequency: 48
    },

    returning_visitor: {
      criteria: (lead) => {
        const firstVisit = new Date(lead.timestamp)
        const daysSinceFirst = (Date.now() - firstVisit.getTime()) / (1000 * 60 * 60 * 24)
        const hasFormFill = lead.interactions.some(i => i.type === 'form_fill')
        return daysSinceFirst >= 1 && daysSinceFirst <= 14 && !hasFormFill
      },
      messages: [
        {
          id: 'returning_1',
          type: 'notification',
          title: '👋 ¡Qué bueno tenerte de vuelta!',
          message: '¿Ya decidiste la fecha de tu evento? Te podemos ayudar con todo lo que necesites.',
          cta: 'Ver Disponibilidad',
          action: () => {
            window.location.href = '/contacto'
          },
          delay: 5
        }
      ],
      frequency: 72
    },

    wedding_segment: {
      criteria: (lead) => {
        const hasWeddingInterest = lead.eventType === 'wedding' ||
                                  lead.interactions.some(i =>
                                    i.data?.eventType === 'wedding' ||
                                    i.data?.page === '/espacios'
                                  )
        const hasContactAttempt = lead.interactions.some(i => i.type === 'contact_attempt')
        return hasWeddingInterest && !hasContactAttempt
      },
      messages: [
        {
          id: 'wedding_1',
          type: 'popup',
          title: '💍 Tu boda de ensueño te espera',
          message: 'Tenemos paquetes especiales para bodas. ¿Te mostramos nuestras mejores opciones?',
          cta: 'Ver Paquetes de Boda',
          action: () => {
            window.location.href = '/espacios?focus=wedding'
          },
          delay: 20
        }
      ],
      frequency: 36
    },

    price_sensitive: {
      criteria: (lead) => {
        const hasCalculatorUse = lead.interactions.some(i => i.type === 'calculator_use')
        const hasPriceChat = lead.interactions.some(i =>
          i.type === 'chat_interaction' && i.data?.includes('precio')
        )
        const hasContactAttempt = lead.interactions.some(i => i.type === 'contact_attempt')
        return (hasCalculatorUse || hasPriceChat) && !hasContactAttempt
      },
      messages: [
        {
          id: 'price_sensitive_1',
          type: 'popup',
          title: '💸 Promociones especiales disponibles',
          message: 'Tenemos descuentos por temporada y paquetes flexibles. ¿Te contamos más?',
          cta: 'Ver Promociones',
          action: () => {
            window.open('https://wa.me/5233XXXXXXXX?text=Hola, me interesan las promociones especiales', '_blank')
          },
          delay: 15
        }
      ],
      frequency: 24
    }
  }
}

// Storage for remarketing state
const REMARKETING_STATE_KEY = 'palacio33_remarketing_state'

interface RemarketingState {
  [leadEmail: string]: {
    [segmentId: string]: {
      lastMessageSent: string // ISO timestamp
      messagesSent: string[] // message IDs
    }
  }
}

// Get remarketing state
const getRemarketingState = (): RemarketingState => {
  if (typeof window === 'undefined') return {}

  try {
    const stored = localStorage.getItem(REMARKETING_STATE_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch (error) {
    console.error('Error loading remarketing state:', error)
    return {}
  }
}

// Save remarketing state
const saveRemarketingState = (state: RemarketingState): void => {
  if (typeof window === 'undefined') return

  try {
    localStorage.setItem(REMARKETING_STATE_KEY, JSON.stringify(state))
  } catch (error) {
    console.error('Error saving remarketing state:', error)
  }
}

// Check if message should be sent
const shouldSendMessage = (
  leadEmail: string,
  segmentId: string,
  messageId: string,
  frequency: number
): boolean => {
  const state = getRemarketingState()
  const leadState = state[leadEmail]?.[segmentId]

  if (!leadState) return true

  // Check if this specific message was already sent
  if (leadState.messagesSent.includes(messageId)) return false

  // Check frequency limit
  const lastSent = new Date(leadState.lastMessageSent)
  const hoursSinceLastMessage = (Date.now() - lastSent.getTime()) / (1000 * 60 * 60)

  return hoursSinceLastMessage >= frequency
}

// Mark message as sent
const markMessageSent = (leadEmail: string, segmentId: string, messageId: string): void => {
  const state = getRemarketingState()

  if (!state[leadEmail]) state[leadEmail] = {}
  if (!state[leadEmail][segmentId]) {
    state[leadEmail][segmentId] = {
      lastMessageSent: new Date().toISOString(),
      messagesSent: []
    }
  }

  state[leadEmail][segmentId].lastMessageSent = new Date().toISOString()
  state[leadEmail][segmentId].messagesSent.push(messageId)

  saveRemarketingState(state)
}

// Show popup message
const showPopupMessage = (message: RemarketingMessage): void => {
  // Create popup element
  const popup = document.createElement('div')
  popup.id = 'remarketing-popup'
  popup.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'
  popup.innerHTML = `
    <div class="bg-white rounded-lg shadow-2xl max-w-md w-full p-6 transform transition-all duration-300 scale-95 opacity-0">
      <div class="text-center">
        <h3 class="text-xl font-bold text-gray-800 mb-3">${message.title}</h3>
        <p class="text-gray-600 mb-6">${message.message}</p>
        <div class="flex space-x-3">
          <button id="remarketing-cta" class="flex-1 bg-primary-400 hover:bg-primary-500 text-white font-semibold py-3 px-4 rounded-lg transition-colors">
            ${message.cta}
          </button>
          <button id="remarketing-close" class="px-4 py-3 text-gray-500 hover:text-gray-700 transition-colors">
            ✕
          </button>
        </div>
      </div>
    </div>
  `

  document.body.appendChild(popup)

  // Animate in
  setTimeout(() => {
    const content = popup.querySelector('div')
    if (content) {
      content.classList.remove('scale-95', 'opacity-0')
      content.classList.add('scale-100', 'opacity-100')
    }
  }, 100)

  // Event listeners
  const ctaButton = popup.querySelector('#remarketing-cta')
  const closeButton = popup.querySelector('#remarketing-close')

  if (ctaButton) {
    ctaButton.addEventListener('click', () => {
      message.action()
      closePopup()

      // Track CTA click
      event({
        action: 'remarketing_cta_clicked',
        category: 'remarketing',
        label: message.id,
      })
    })
  }

  if (closeButton) {
    closeButton.addEventListener('click', closePopup)
  }

  // Close on backdrop click
  popup.addEventListener('click', (e) => {
    if (e.target === popup) closePopup()
  })

  function closePopup() {
    try {
      const content = popup.querySelector('div')
      if (content) {
        content.classList.add('scale-95', 'opacity-0')
        content.classList.remove('scale-100', 'opacity-100')
      }

      setTimeout(() => {
        try {
          if (popup && popup.parentNode) {
            popup.parentNode.removeChild(popup)
          }
        } catch (error) {
          // Fallback: hide the popup
          if (popup) {
            popup.style.display = 'none'
          }
        }
      }, 300)
    } catch (error) {
      // Immediate fallback: hide the popup
      if (popup) {
        popup.style.display = 'none'
      }
    }
  }

  // Auto-close after 15 seconds
  setTimeout(closePopup, 15000)
}

// Show notification message
const showNotificationMessage = (message: RemarketingMessage): void => {
  if ('Notification' in window && Notification.permission === 'granted') {
    const notification = new Notification(message.title, {
      body: message.message,
      icon: '/icon-192x192.png',
      badge: '/icon-96x96.png',
      tag: 'remarketing-notification'
    })

    notification.onclick = () => {
      message.action()
      notification.close()

      // Track notification click
      event({
        action: 'remarketing_notification_clicked',
        category: 'remarketing',
        label: message.id,
      })
    }
  }
}

// Process remarketing for a specific lead
const processLeadRemarketing = (lead: Lead): void => {
  Object.entries(remarketingConfig.segments).forEach(([segmentId, segment]) => {
    if (segment.criteria(lead)) {
      segment.messages.forEach(message => {
        if (shouldSendMessage(lead.email, segmentId, message.id, segment.frequency)) {
          setTimeout(() => {
            if (message.type === 'popup') {
              showPopupMessage(message)
            } else if (message.type === 'notification') {
              showNotificationMessage(message)
            }

            markMessageSent(lead.email, segmentId, message.id)

            // Track message sent
            event({
              action: 'remarketing_message_sent',
              category: 'remarketing',
              label: `${segmentId}_${message.id}`,
            })
          }, message.delay * 1000)
        }
      })
    }
  })
}

// Main remarketing engine
export const runRemarketingEngine = (): void => {
  if (typeof window === 'undefined') return

  const leads = getAllLeads()

  leads.forEach(lead => {
    processLeadRemarketing(lead)
  })

  // Track remarketing run
  event({
    action: 'remarketing_engine_run',
    category: 'remarketing',
    label: `${leads.length}_leads_processed`,
  })
}

// Anonymous visitor remarketing (before email capture)
const anonymousRemarketingMessages = [
  {
    id: 'anonymous_engagement_1',
    trigger: () => {
      // Trigger after 2 minutes on site
      const timeOnSite = Date.now() - performance.timeOrigin
      return timeOnSite > 120000 // 2 minutes
    },
    message: {
      title: '🎉 ¿Planeas un evento especial?',
      message: 'Somos expertos en hacer realidad eventos inolvidables. ¿Te mostramos nuestros espacios?',
      cta: 'Ver Nuestros Espacios',
      action: () => window.location.href = '/espacios'
    },
    delay: 10
  },
  {
    id: 'anonymous_calculator_1',
    trigger: () => {
      // Trigger if user viewed pricing but didn't use calculator
      const hasViewedPricing = localStorage.getItem('viewed_pricing') === 'true'
      const hasUsedCalculator = localStorage.getItem('used_calculator') === 'true'
      return hasViewedPricing && !hasUsedCalculator
    },
    message: {
      title: '💰 Conoce el presupuesto de tu evento',
      message: 'En menos de 2 minutos puedes tener una cotización personalizada. ¡Es gratis!',
      cta: 'Calcular Mi Presupuesto',
      action: () => {
        const calculator = document.getElementById('budget-calculator')
        if (calculator) {
          calculator.scrollIntoView({ behavior: 'smooth' })
        }
      }
    },
    delay: 20
  }
]

// Run anonymous visitor remarketing
export const runAnonymousRemarketing = (): void => {
  if (typeof window === 'undefined') return

  // Don't run if user already has email captured
  if (getCurrentSessionEmail()) return

  anonymousRemarketingMessages.forEach(item => {
    if (item.trigger()) {
      const hasShown = localStorage.getItem(`remarketing_shown_${item.id}`)
      if (!hasShown) {
        setTimeout(() => {
          showPopupMessage({
            id: item.id,
            type: 'popup',
            ...item.message,
            delay: 0
          })

          localStorage.setItem(`remarketing_shown_${item.id}`, 'true')

          // Track anonymous remarketing
          trackAnonymousInteraction({
            type: 'chat_interaction',
            data: { remarketing_message: item.id },
            score: 5
          })
        }, item.delay * 1000)
      }
    }
  })
}

// Initialize remarketing system
export const initializeRemarketing = (): void => {
  if (typeof window === 'undefined') return

  // Run remarketing engine every 30 seconds
  setInterval(() => {
    runRemarketingEngine()
  }, 30000)

  // Run anonymous remarketing every 60 seconds
  setInterval(() => {
    runAnonymousRemarketing()
  }, 60000)

  // Initial run after 10 seconds
  setTimeout(() => {
    runRemarketingEngine()
    runAnonymousRemarketing()
  }, 10000)

  // Track remarketing initialization
  event({
    action: 'remarketing_initialized',
    category: 'system',
    label: 'remarketing_engine_started',
  })
}

// Intelligent exit intent detection - only shows when appropriate
export const initializeExitIntent = (): void => {
  if (typeof window === 'undefined') return

  // Check if user has already been shown exit intent this session
  const sessionShown = sessionStorage.getItem('exit_intent_session_shown')
  const dismissed = sessionStorage.getItem('exit_intent_dismissed')
  const converted = sessionStorage.getItem('exit_intent_converted')

  // Don't show if already shown/dismissed/converted this session
  if (sessionShown || dismissed || converted) {
    return
  }

  // Check if user has interacted with forms (already engaged)
  const hasFormInteraction = sessionStorage.getItem('form_interaction_tracked')
  const hasUsedCalculator = localStorage.getItem('used_calculator')

  // Don't show to users who are already engaged
  if (hasFormInteraction || hasUsedCalculator) {
    return
  }

  let hasTriggered = false
  let mouseLeaveCount = 0

  const handleMouseLeave = (e: MouseEvent) => {
    // Only trigger on mouse leaving to top of viewport (true exit intent)
    if (e.clientY <= 0 && e.relatedTarget === null && !hasTriggered) {
      mouseLeaveCount++

      // Require 2 exit attempts to avoid false positives
      if (mouseLeaveCount >= 2) {
        hasTriggered = true

        // Mark as shown this session
        sessionStorage.setItem('exit_intent_session_shown', 'true')

        // Show improved exit intent popup
        showIntelligentExitIntent()

        // Track exit intent
        event({
          action: 'exit_intent_triggered',
          category: 'remarketing',
          label: 'intelligent_exit',
        })

        // Track as anonymous interaction
        trackAnonymousInteraction({
          type: 'chat_interaction',
          data: { exit_intent: true, attempt_count: mouseLeaveCount },
          score: 15
        })
      }
    }
  }

  // Use document for better event capture
  document.addEventListener('mouseleave', handleMouseLeave)

  // Cleanup function
  const cleanup = () => {
    document.removeEventListener('mouseleave', handleMouseLeave)
  }

  // Store cleanup function
  ;(window as any).exitIntentCleanup = cleanup
}

// Show intelligent exit intent with proper navigation
const showIntelligentExitIntent = (): void => {
  // Create improved popup
  const popup = document.createElement('div')
  popup.id = 'intelligent-exit-popup'
  popup.className = 'fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4'
  popup.innerHTML = `
    <div class="bg-white rounded-xl shadow-2xl max-w-lg w-full p-8 transform transition-all duration-300 scale-95 opacity-0">
      <div class="text-center">
        <div class="text-6xl mb-4">🎉</div>
        <h3 class="text-2xl font-bold text-gray-800 mb-4">¡Espera! No te vayas sin tu cotización</h3>
        <p class="text-gray-600 mb-6 leading-relaxed">
          Obtén tu presupuesto personalizado en menos de 2 minutos.
          <strong>¡Es completamente gratis y sin compromiso!</strong>
        </p>
        <div class="space-y-3">
          <button id="exit-calculate-budget" class="w-full bg-primary-400 hover:bg-primary-500 text-white font-semibold py-4 px-6 rounded-lg transition-colors text-lg">
            🧮 Calcular Mi Presupuesto Ahora
          </button>
          <button id="exit-close" class="w-full text-gray-500 hover:text-gray-700 py-2 transition-colors">
            No gracias, prefiero irme
          </button>
        </div>
      </div>
    </div>
  `

  document.body.appendChild(popup)

  // Animate in
  setTimeout(() => {
    const content = popup.querySelector('div')
    if (content) {
      content.classList.remove('scale-95', 'opacity-0')
      content.classList.add('scale-100', 'opacity-100')
    }
  }, 100)

  // Handle calculate budget button
  const calculateButton = popup.querySelector('#exit-calculate-budget')
  if (calculateButton) {
    calculateButton.addEventListener('click', () => {
      // Mark as converted
      sessionStorage.setItem('exit_intent_converted', 'true')

      // Close popup first
      closeExitPopup()

      // Navigate to calculator with multiple fallbacks
      setTimeout(() => {
        try {
          // Try to find calculator in current page
          const calculatorElement = document.getElementById('budget-calculator') ||
                                   document.querySelector('[data-calculator]') ||
                                   document.querySelector('.wizard-calculator')

          if (calculatorElement) {
            calculatorElement.scrollIntoView({
              behavior: 'smooth',
              block: 'center'
            })
          } else {
            // Navigate to contact page where calculator is located
            window.location.href = '/contacto#budget-calculator'
          }
        } catch (error) {
          // Final fallback
          window.location.href = '/contacto'
        }
      }, 300)

      // Track conversion
      event({
        action: 'exit_intent_converted',
        category: 'conversion',
        label: 'calculate_budget',
      })

      trackAnonymousInteraction({
        type: 'calculator_use',
        data: { action: 'calculate_budget' },
        score: 25
      })
    })
  }

  // Handle close button
  const closeButton = popup.querySelector('#exit-close')
  if (closeButton) {
    closeButton.addEventListener('click', () => {
      // Mark as dismissed for this session
      sessionStorage.setItem('exit_intent_dismissed', 'true')
      closeExitPopup()

      // Track dismissal
      event({
        action: 'exit_intent_dismissed',
        category: 'engagement',
        label: 'user_close',
      })
    })
  }

  // Close on backdrop click
  popup.addEventListener('click', (e) => {
    if (e.target === popup) {
      sessionStorage.setItem('exit_intent_dismissed', 'true')
      closeExitPopup()
    }
  })

  function closeExitPopup() {
    try {
      const content = popup.querySelector('div')
      if (content) {
        content.classList.add('scale-95', 'opacity-0')
        content.classList.remove('scale-100', 'opacity-100')
      }

      setTimeout(() => {
        if (popup && popup.parentNode) {
          popup.parentNode.removeChild(popup)
        }
      }, 300)
    } catch (error) {
      // Fallback: hide the popup
      if (popup) {
        popup.style.display = 'none'
      }
    }
  }

  // Auto-close after 20 seconds if no interaction
  setTimeout(() => {
    if (document.contains(popup)) {
      sessionStorage.setItem('exit_intent_dismissed', 'true')
      closeExitPopup()
    }
  }, 20000)
}