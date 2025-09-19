'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, MapPin, Calendar, Users, Heart } from 'lucide-react'
import { event } from '@/lib/analytics'

interface SocialProofNotification {
  id: string
  type: 'recent_booking' | 'review' | 'visitor_count' | 'popular_package'
  message: string
  location?: string
  time: string
  avatar?: string
}

// Improved social proof data with proper proportions
const socialProofData: SocialProofNotification[] = [
  // 80% cotizaciones (solicitudes)
  {
    id: '1',
    type: 'review',
    message: 'María José envió solicitud de cotización para su boda',
    location: 'Guadalajara, Jal.',
    time: 'hace 18 minutos',
    avatar: '👰'
  },
  {
    id: '2',
    type: 'review',
    message: 'Carlos R. solicitó información para evento corporativo',
    location: 'Zapopan, Jal.',
    time: 'hace 32 minutos',
    avatar: '👨'
  },
  {
    id: '3',
    type: 'review',
    message: 'Familia Rodríguez pidió cotización para XV Años',
    location: 'Tlaquepaque, Jal.',
    time: 'hace 45 minutos',
    avatar: '👑'
  },
  {
    id: '4',
    type: 'review',
    message: 'Ana L. consultó precios para graduación familiar',
    location: 'Tonalá, Jal.',
    time: 'hace 1 hora',
    avatar: '👩'
  },
  {
    id: '5',
    type: 'review',
    message: 'Roberto M. solicitó cotización para aniversario',
    location: 'Guadalajara, Jal.',
    time: 'hace 1.5 horas',
    avatar: '🎓'
  },
  {
    id: '6',
    type: 'review',
    message: 'Patricia S. pidió información para bautizo',
    location: 'San Pedro Tlaquepaque, Jal.',
    time: 'hace 2 horas',
    avatar: '👶'
  },
  {
    id: '7',
    type: 'review',
    message: 'Empresa InnovaTech consultó para evento de fin de año',
    location: 'Guadalajara, Jal.',
    time: 'hace 2.5 horas',
    avatar: '🏢'
  },
  {
    id: '8',
    type: 'review',
    message: 'Luis y Carmen solicitaron cotización para boda',
    location: 'Zapopan, Jal.',
    time: 'hace 3 horas',
    avatar: '💕'
  },

  // 20% reservas confirmadas
  {
    id: '9',
    type: 'recent_booking',
    message: 'Sofía M. confirmó reserva para quinceaños',
    location: 'Guadalajara, Jal.',
    time: 'hace 4 horas',
    avatar: '✨'
  },
  {
    id: '10',
    type: 'recent_booking',
    message: 'Empresa GlobalCorp reservó evento corporativo',
    location: 'Zapopan, Jal.',
    time: 'hace 6 horas',
    avatar: '🎯'
  },

  // Otros elementos
  {
    id: '11',
    type: 'visitor_count',
    message: '23 personas están viendo nuestros espacios',
    time: 'en este momento',
    avatar: '👥'
  },
  {
    id: '12',
    type: 'popular_package',
    message: 'Paquete "Boda Completa" es el más consultado hoy',
    time: 'tendencia del día',
    avatar: '🔥'
  }
]

// Live statistics that update
const liveStats = {
  totalEvents: 1247,
  happyClients: 856,
  currentVisitors: () => Math.floor(Math.random() * 30) + 15, // 15-45 visitors
  monthlyEvents: 89
}

export default function SocialProof() {
  const [currentNotification, setCurrentNotification] = useState<SocialProofNotification | null>(null)
  const [notificationIndex, setNotificationIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [currentVisitors, setCurrentVisitors] = useState(liveStats.currentVisitors())

  // Cycle through notifications with improved timing
  useEffect(() => {
    // Random interval between 45-90 seconds for more natural feel
    const getRandomInterval = () => Math.floor(Math.random() * 45000) + 45000

    let currentTimeout: NodeJS.Timeout | null = null

    const scheduleNextNotification = () => {
      currentTimeout = setTimeout(() => {
        setNotificationIndex((prev) => {
          const nextIndex = (prev + 1) % socialProofData.length
          setCurrentNotification(socialProofData[nextIndex])
          return nextIndex
        })
        scheduleNextNotification() // Schedule the next one
      }, getRandomInterval())
    }

    // Set initial notification after a delay
    const initialTimeout = setTimeout(() => {
      setCurrentNotification(socialProofData[0])
      scheduleNextNotification()
    }, 10000) // First notification after 10 seconds

    return () => {
      clearTimeout(initialTimeout)
      if (currentTimeout) clearTimeout(currentTimeout)
    }
  }, [])

  // Update visitor count periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVisitors(liveStats.currentVisitors())
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [])

  // Persistent visibility - only hide if user explicitly dismisses
  // Remove auto-hide behavior to maintain consistent social proof

  const handleNotificationClick = () => {
    // Track social proof click
    event({
      action: 'social_proof_clicked',
      category: 'engagement',
      label: currentNotification?.type || 'unknown',
    })

    // Navigate based on notification type
    if (currentNotification?.type === 'recent_booking' || currentNotification?.type === 'popular_package') {
      window.location.href = '/espacios'
    } else if (currentNotification?.type === 'review') {
      const testimonials = document.getElementById('testimonials')
      if (testimonials) {
        testimonials.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const handleClose = () => {
    setIsVisible(false)

    // Track social proof dismissal
    event({
      action: 'social_proof_dismissed',
      category: 'engagement',
      label: currentNotification?.type || 'unknown',
    })
  }

  if (!isVisible || !currentNotification) return null

  return (
    <>
      {/* Social Proof Notification */}
      <AnimatePresence>
        <motion.div
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -400, opacity: 0 }}
          className="fixed bottom-24 left-6 z-40 max-w-sm"
        >
          <motion.div
            onClick={handleNotificationClick}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-lg shadow-xl border border-gray-200 p-4 cursor-pointer relative overflow-hidden"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-50 to-white opacity-50"></div>

            {/* Content */}
            <div className="relative flex items-start space-x-3">
              <div className="text-2xl">{currentNotification.avatar}</div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 mb-1">
                  {currentNotification.message}
                </p>

                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  {currentNotification.location && (
                    <>
                      <MapPin size={12} />
                      <span>{currentNotification.location}</span>
                      <span>•</span>
                    </>
                  )}
                  <span>{currentNotification.time}</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleClose()
                }}
                className="text-gray-400 hover:text-gray-600 text-sm"
              >
                ✕
              </button>
            </div>

            {/* Progress indicator - longer duration for better readability */}
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-primary-400"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 15, ease: 'linear' }}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Live Statistics Badge */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2 }}
        className="fixed top-24 right-6 z-30"
      >
        <div className="bg-white rounded-full shadow-lg border border-gray-200 px-4 py-2">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <Users size={14} className="text-gray-600" />
            <span className="font-medium text-gray-800">{currentVisitors}</span>
            <span className="text-gray-600">viendo ahora</span>
          </div>
        </div>
      </motion.div>
    </>
  )
}

// Static social proof stats component
export function SocialProofStats() {
  const stats = [
    {
      icon: <Calendar className="text-primary-400" size={24} />,
      number: liveStats.totalEvents.toLocaleString(),
      label: 'Eventos Realizados',
      suffix: '+'
    },
    {
      icon: <Heart className="text-red-500" size={24} />,
      number: liveStats.happyClients.toLocaleString(),
      label: 'Clientes Felices',
      suffix: '+'
    },
    {
      icon: <Star className="text-yellow-500" size={24} />,
      number: '4.9',
      label: 'Calificación Promedio',
      suffix: '/5'
    },
    {
      icon: <Users className="text-blue-500" size={24} />,
      number: liveStats.monthlyEvents.toString(),
      label: 'Eventos Este Mes',
      suffix: ''
    }
  ]

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Números que Hablan por Nosotros
          </h2>
          <p className="text-xl text-gray-600">
            La confianza de nuestros clientes nos respalda
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {stat.number}{stat.suffix}
              </div>
              <div className="text-gray-600">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Trust badges component
export function TrustBadges() {
  const badges = [
    {
      title: 'Empresa Verificada',
      description: 'Registro empresarial verificado',
      icon: '✓',
      color: 'bg-green-100 text-green-800'
    },
    {
      title: 'Seguro de Responsabilidad',
      description: 'Cobertura completa para eventos',
      icon: '🛡️',
      color: 'bg-blue-100 text-blue-800'
    },
    {
      title: 'Certificación COVID',
      description: 'Protocolos de sanitización',
      icon: '🦠',
      color: 'bg-purple-100 text-purple-800'
    },
    {
      title: 'Soporte 24/7',
      description: 'Asistencia durante tu evento',
      icon: '📞',
      color: 'bg-yellow-100 text-yellow-800'
    }
  ]

  return (
    <div className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Tu Tranquilidad es Nuestra Prioridad
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg p-6 text-center shadow-md"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${badge.color} mb-4 text-xl`}>
                {badge.icon}
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                {badge.title}
              </h4>
              <p className="text-sm text-gray-600">
                {badge.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Recent activity feed
export function RecentActivityFeed() {
  const [activities] = useState(socialProofData.slice(0, 5))

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
        Actividad Reciente
      </h3>

      <div className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="text-xl">{activity.avatar}</div>
            <div className="flex-1">
              <p className="text-sm text-gray-800">{activity.message}</p>
              <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                {activity.location && (
                  <>
                    <MapPin size={10} />
                    <span>{activity.location}</span>
                    <span>•</span>
                  </>
                )}
                <span>{activity.time}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 text-primary-400 hover:text-primary-500 text-sm font-medium transition-colors"
        onClick={() => window.location.href = '/contacto'}
      >
        ¡Únete a nuestros clientes satisfechos! →
      </motion.button>
    </div>
  )
}