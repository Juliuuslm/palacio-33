'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Clock, Users, Sparkles } from 'lucide-react'

interface PromoOffer {
  id: string
  icon: any
  title: string
  description: string
  cta: string
  action: string
  urgency?: string
  highlight?: boolean
}

const promoOffers: PromoOffer[] = [
  {
    id: 'limited_dates',
    icon: Calendar,
    title: '¡Solo 3 fechas disponibles este mes!',
    description: 'Las mejores fechas se reservan rápido',
    cta: 'Ver Disponibilidad',
    action: '/contacto',
    urgency: 'Últimas fechas disponibles',
    highlight: true
  },
  {
    id: 'consultation',
    icon: Users,
    title: 'Consulta gratuita disponible HOY',
    description: 'Asesoría personalizada sin compromiso',
    cta: 'Agendar Consulta',
    action: 'tel:+523333333333',
    urgency: 'Solo 5 espacios disponibles'
  },
  {
    id: 'promotion',
    icon: Sparkles,
    title: '15% OFF en reservas de esta semana',
    description: 'Oferta especial por tiempo limitado',
    cta: 'Aprovechar Oferta',
    action: '/contacto',
    urgency: 'Válido hasta el viernes'
  }
]

export default function FooterPromoBanner() {
  const [isVisible, setIsVisible] = useState(true)
  const [currentOffer, setCurrentOffer] = useState(promoOffers[0])
  const [offerIndex, setOfferIndex] = useState(0)

  // Check if banner was dismissed
  useEffect(() => {
    const dismissed = localStorage.getItem('footer_promo_dismissed')
    const today = new Date().toDateString()

    if (dismissed === today) {
      setIsVisible(false)
    }
  }, [])

  // Rotate offers every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setOfferIndex((prev) => {
        const nextIndex = (prev + 1) % promoOffers.length
        setCurrentOffer(promoOffers[nextIndex])
        return nextIndex
      })
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const handleAction = () => {
    if (currentOffer.action.startsWith('tel:')) {
      window.location.href = currentOffer.action
    } else {
      window.location.href = currentOffer.action
    }

    // Track promo banner click
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'promo_banner_click', {
        event_category: 'engagement',
        event_label: currentOffer.id,
      })
    }
  }

  const handleDismiss = () => {
    setIsVisible(false)
    // Store dismissal for today
    localStorage.setItem('footer_promo_dismissed', new Date().toDateString())

    // Track dismissal
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'promo_banner_dismissed', {
        event_category: 'engagement',
        event_label: currentOffer.id,
      })
    }
  }

  if (!isVisible) return null

  const IconComponent = currentOffer.icon

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="fixed bottom-0 left-0 right-0 z-30 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white shadow-lg border-t border-primary-400/30"
      >
        <div className="container-custom py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="text-yellow-300 flex-shrink-0"
              >
                <IconComponent size={24} />
              </motion.div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold text-sm md:text-base truncate">
                    {currentOffer.title}
                  </h4>
                  {currentOffer.highlight && (
                    <span className="bg-yellow-400 text-black text-xs px-2 py-1 rounded-full font-bold animate-pulse">
                      ¡ÚLTIMO MES!
                    </span>
                  )}
                </div>
                <p className="text-xs md:text-sm text-white/90 leading-tight">
                  {currentOffer.description}
                  {currentOffer.urgency && (
                    <span className="ml-2 text-yellow-300 font-medium">
                      • {currentOffer.urgency}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 flex-shrink-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAction}
                className="bg-white text-primary-600 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors border border-primary-200 whitespace-nowrap"
              >
                {currentOffer.cta}
              </motion.button>

              <button
                onClick={handleDismiss}
                className="text-white/80 hover:text-white transition-colors p-1 flex-shrink-0"
                aria-label="Cerrar promoción"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Progress indicator for offer rotation */}
          <motion.div
            className="absolute bottom-0 left-0 h-1 bg-yellow-400"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 30, ease: 'linear' }}
            key={offerIndex}
          />
        </div>
      </motion.div>

      {/* Bottom padding compensator to prevent content overlap */}
      <div className="h-20" />
    </AnimatePresence>
  )
}

// Static component for pages where sticky footer banner might interfere
export function StaticPromoBanner({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-gradient-to-r from-primary-600 to-primary-500 text-white py-4 ${className}`}>
      <div className="container-custom">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Calendar className="text-yellow-300" size={24} />
            <div>
              <h4 className="font-semibold">¡Solo 3 fechas disponibles este mes!</h4>
              <p className="text-sm text-white/90">Las mejores fechas se reservan rápido</p>
            </div>
          </div>
          <a
            href="/contacto"
            className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Ver Disponibilidad
          </a>
        </div>
      </div>
    </div>
  )
}