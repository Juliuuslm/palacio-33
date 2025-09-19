'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Calendar, Users, X } from 'lucide-react'

interface UrgencyBannerProps {
  type?: 'availability' | 'promotion' | 'consultation'
  className?: string
  dismissible?: boolean
}

const urgencyMessages = {
  availability: {
    icon: Calendar,
    text: '⚡ Solo 3 fechas disponibles este mes',
    subtext: 'Las mejores fechas se reservan rápido',
    cta: 'Ver Disponibilidad',
    action: '/contacto'
  },
  promotion: {
    icon: Clock,
    text: '🎉 Oferta especial: 15% OFF en reservas de esta semana',
    subtext: 'Válido hasta el viernes o hasta agotar cupo',
    cta: 'Aprovechar Oferta',
    action: '/contacto'
  },
  consultation: {
    icon: Users,
    text: '📞 Consulta gratuita disponible HOY',
    subtext: 'Solo 5 espacios disponibles para asesoría personalizada',
    cta: 'Reservar Consulta',
    action: 'tel:+523333333333'
  }
}

export default function UrgencyBanner({
  type = 'availability',
  className = '',
  dismissible = true
}: UrgencyBannerProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  })

  const message = urgencyMessages[type]
  const IconComponent = message.icon

  // Countdown timer for promotion type
  useEffect(() => {
    if (type === 'promotion') {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          let { hours, minutes, seconds } = prev

          if (seconds > 0) {
            seconds--
          } else {
            seconds = 59
            if (minutes > 0) {
              minutes--
            } else {
              minutes = 59
              if (hours > 0) {
                hours--
              } else {
                // Reset to 24 hours when countdown reaches 0
                hours = 23
                minutes = 59
                seconds = 59
              }
            }
          }

          return { hours, minutes, seconds }
        })
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [type])

  const handleDismiss = () => {
    setIsVisible(false)
    // Store dismissal in localStorage to prevent showing again today
    localStorage.setItem(`urgency_dismissed_${type}`, Date.now().toString())
  }

  const handleAction = () => {
    if (message.action.startsWith('tel:')) {
      window.location.href = message.action
    } else {
      window.location.href = message.action
    }
  }

  // Check if banner was dismissed today
  useEffect(() => {
    const dismissed = localStorage.getItem(`urgency_dismissed_${type}`)
    if (dismissed) {
      const dismissedTime = parseInt(dismissed)
      const today = new Date()
      const dismissedDate = new Date(dismissedTime)

      // If dismissed today, don't show
      if (today.toDateString() === dismissedDate.toDateString()) {
        setIsVisible(false)
      }
    }
  }, [type])

  if (!isVisible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        className={`fixed top-16 left-0 right-0 z-40 ${className}`}
      >
        <div className="bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white shadow-lg border-b border-primary-400/30">
          <div className="container-custom py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 flex-1">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-yellow-300"
                >
                  <IconComponent size={24} />
                </motion.div>

                <div className="flex-1">
                  <div className="font-semibold text-sm md:text-base">
                    {message.text}
                  </div>
                  <div className="text-xs md:text-sm text-white/90">
                    {message.subtext}
                  </div>
                </div>

                {/* Countdown Timer for Promotion */}
                {type === 'promotion' && (
                  <div className="hidden md:flex items-center space-x-2 text-sm">
                    <Clock size={16} />
                    <span className="font-mono">
                      {String(timeLeft.hours).padStart(2, '0')}:
                      {String(timeLeft.minutes).padStart(2, '0')}:
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAction}
                  className="bg-white text-primary-600 px-4 py-2 rounded font-semibold text-sm hover:bg-gray-100 transition-colors border border-primary-200"
                >
                  {message.cta}
                </motion.button>

                {dismissible && (
                  <button
                    onClick={handleDismiss}
                    className="text-white/80 hover:text-white transition-colors p-1"
                    aria-label="Cerrar banner"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

// Hook to manage multiple urgency banners
export function useUrgencyBanner() {
  const [activeBanner, setActiveBanner] = useState<'availability' | 'promotion' | 'consultation' | null>(null)

  useEffect(() => {
    // Logic to determine which banner to show based on user behavior
    const userActivity = {
      hasUsedCalculator: localStorage.getItem('used_calculator') === 'true',
      isReturningVisitor: localStorage.getItem('last_visit'),
      pageViews: parseInt(sessionStorage.getItem('page_views') || '0')
    }

    // Show different banners based on user behavior
    if (userActivity.hasUsedCalculator && !userActivity.isReturningVisitor) {
      setActiveBanner('promotion')
    } else if (userActivity.pageViews >= 3) {
      setActiveBanner('consultation')
    } else {
      setActiveBanner('availability')
    }
  }, [])

  return activeBanner
}

// Utility component for conditional urgency banner
export function ConditionalUrgencyBanner({ page }: { page: string }) {
  const bannerType = useUrgencyBanner()

  // Show different banners on different pages
  const getPageSpecificBanner = () => {
    switch (page) {
      case 'home':
        return bannerType
      case 'contact':
        return 'consultation'
      case 'spaces':
        return 'availability'
      default:
        return bannerType
    }
  }

  const displayBanner = getPageSpecificBanner()

  if (!displayBanner) return null

  return <UrgencyBanner type={displayBanner} />
}