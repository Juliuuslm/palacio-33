'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { trackBudgetCalculation } from '@/lib/analytics'
import { trackAnonymousInteraction, trackCalculatorUsage, getCurrentSessionEmail } from '@/lib/crm'

interface BudgetOption {
  id: string
  name: string
  basePrice: number
  description: string
  icon: string
}

interface ServiceOption {
  id: string
  name: string
  price: number
  description: string
  category: string
  icon: string
}

const eventTypes: BudgetOption[] = [
  {
    id: 'boda',
    name: 'Boda',
    basePrice: 120000,
    description: 'Celebración completa con todos los servicios básicos',
    icon: '💍'
  },
  {
    id: 'xv',
    name: 'XV Años',
    basePrice: 80000,
    description: 'Fiesta única para celebrar los quince años',
    icon: '👑'
  },
  {
    id: 'graduacion',
    name: 'Graduación',
    basePrice: 60000,
    description: 'Celebración de logros académicos',
    icon: '🎓'
  },
  {
    id: 'corporativo',
    name: 'Evento Corporativo',
    basePrice: 100000,
    description: 'Eventos empresariales y profesionales',
    icon: '🏢'
  },
  {
    id: 'familiar',
    name: 'Reunión Familiar',
    basePrice: 50000,
    description: 'Celebraciones familiares íntimas',
    icon: '👨‍👩‍👧‍👦'
  }
]

const additionalServices: ServiceOption[] = [
  {
    id: 'fotografia',
    name: 'Fotografía Profesional',
    price: 15000,
    description: 'Sesión completa con entrega digital',
    category: 'Servicios',
    icon: '📸'
  },
  {
    id: 'video',
    name: 'Video Cinematográfico',
    price: 25000,
    description: 'Video profesional editado',
    category: 'Servicios',
    icon: '🎬'
  },
  {
    id: 'dj',
    name: 'DJ Profesional',
    price: 8000,
    description: 'Música y animación durante el evento',
    category: 'Entretenimiento',
    icon: '🎵'
  },
  {
    id: 'decoracion',
    name: 'Decoración Premium',
    price: 20000,
    description: 'Decoración temática personalizada',
    category: 'Decoración',
    icon: '🎨'
  },
  {
    id: 'flores',
    name: 'Arreglos Florales',
    price: 12000,
    description: 'Centros de mesa y decoración floral',
    category: 'Decoración',
    icon: '🌸'
  },
  {
    id: 'transporte',
    name: 'Transporte VIP',
    price: 5000,
    description: 'Servicio de transporte para invitados',
    category: 'Servicios',
    icon: '🚗'
  }
]

const guestRanges = [
  { min: 50, max: 100, multiplier: 0.8, label: '50-100 invitados' },
  { min: 101, max: 150, multiplier: 1.0, label: '101-150 invitados' },
  { min: 151, max: 200, multiplier: 1.3, label: '151-200 invitados' },
  { min: 201, max: 300, multiplier: 1.6, label: '201-300 invitados' }
]

export default function BudgetCalculator() {
  const [selectedEventType, setSelectedEventType] = useState<BudgetOption | null>(null)
  const [guestCount, setGuestCount] = useState<number>(150)
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set())
  const [totalBudget, setTotalBudget] = useState<number>(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (selectedEventType) {
      const guestRange = guestRanges.find(range =>
        guestCount >= range.min && guestCount <= range.max
      ) || guestRanges[1]

      const basePrice = selectedEventType.basePrice * guestRange.multiplier
      const servicesTotal = Array.from(selectedServices).reduce((total, serviceId) => {
        const service = additionalServices.find(s => s.id === serviceId)
        return total + (service?.price || 0)
      }, 0)

      const finalTotal = basePrice + servicesTotal
      setTotalBudget(finalTotal)

      // Track budget calculation for analytics
      if (finalTotal > 0) {
        const calculationData = {
          eventType: selectedEventType.name,
          guestCount,
          totalBudget: finalTotal,
          basePrice,
          servicesSelected: selectedServices.size,
          servicesTotal
        }

        trackBudgetCalculation(selectedEventType.name, guestCount, finalTotal)

        // Track in CRM system
        const currentEmail = getCurrentSessionEmail()
        if (currentEmail) {
          trackCalculatorUsage(currentEmail, calculationData)
        } else {
          // Track as anonymous interaction
          trackAnonymousInteraction({
            type: 'calculator_use',
            data: calculationData,
            score: 10
          })
        }

        // Track Meta Pixel event
        if (typeof window !== 'undefined' && (window as any).fbq) {
          (window as any).fbq('track', 'InitiateCheckout', {
            content_name: selectedEventType.name,
            content_category: 'Event Quote',
            value: finalTotal,
            currency: 'MXN',
            num_items: 1
          })
        }

        // Store calculator usage for remarketing
        localStorage.setItem('used_calculator', 'true')
        localStorage.setItem('last_calculator_use', Date.now().toString())
      }
    }
  }, [selectedEventType, guestCount, selectedServices])

  const handleServiceToggle = (serviceId: string) => {
    const newSelected = new Set(selectedServices)
    if (newSelected.has(serviceId)) {
      newSelected.delete(serviceId)
    } else {
      newSelected.add(serviceId)
    }
    setSelectedServices(newSelected)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price)
  }

  const resetCalculator = () => {
    setSelectedEventType(null)
    setGuestCount(150)
    setSelectedServices(new Set())
    setTotalBudget(0)
    setIsVisible(false)
  }

  return (
    <div className="bg-dark-800 rounded-lg p-8 border border-primary-400/20">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-serif font-semibold text-white mb-4">
          Calculadora de Presupuesto Inteligente
        </h3>
        <p className="text-gray-300 leading-relaxed">
          Descubre de manera aproximada cuánto podría costar tu celebración soñada.
          Esta herramienta te dará una idea inicial para planear mejor.
        </p>
      </div>

      {/* Step 1: Event Type Selection */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-white mb-4">
          1. ¿Qué vas a celebrar?
        </h4>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {eventTypes.map((event) => (
            <button
              key={event.id}
              onClick={() => setSelectedEventType(event)}
              className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                selectedEventType?.id === event.id
                  ? 'border-primary-400 bg-primary-400/20 text-white'
                  : 'border-gray-600 hover:border-primary-400/50 text-gray-300 hover:text-white'
              }`}
            >
              <div className="text-2xl mb-2">{event.icon}</div>
              <div className="font-semibold">{event.name}</div>
              <div className="text-sm text-gray-400 mt-1">
                Desde {formatPrice(event.basePrice)}
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedEventType && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Step 2: Guest Count */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                2. ¿Cuántos invitados celebrarán contigo?
              </h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="text-white min-w-[60px]">50</span>
                  <input
                    type="range"
                    min="50"
                    max="300"
                    step="10"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="flex-1 h-2 bg-dark-600 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <span className="text-white min-w-[60px] text-right">300</span>
                </div>
                <div className="text-center">
                  <span className="text-2xl font-bold text-primary-400">
                    {guestCount} invitados
                  </span>
                </div>
              </div>
            </div>

            {/* Step 3: Additional Services */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                3. ¿Qué servicios adicionales te gustarían?
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                {additionalServices.map((service) => (
                  <label
                    key={service.id}
                    className="flex items-start space-x-3 p-4 rounded-lg border border-gray-600 hover:border-primary-400/50 cursor-pointer transition-all duration-300"
                  >
                    <input
                      type="checkbox"
                      checked={selectedServices.has(service.id)}
                      onChange={() => handleServiceToggle(service.id)}
                      className="mt-1 w-5 h-5 text-primary-400 rounded focus:ring-primary-400"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-xl">{service.icon}</span>
                        <span className="font-semibold text-white">{service.name}</span>
                        <span className="text-primary-400 font-bold">
                          {formatPrice(service.price)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mt-1">
                        {service.description}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Results */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-primary-400/20 border border-primary-400/40 rounded-lg p-6"
            >
              <div className="text-center">
                <h4 className="text-xl font-semibold text-white mb-2">
                  Tu Presupuesto Estimado
                </h4>
                <div className="text-4xl font-bold text-primary-400 mb-4">
                  {formatPrice(totalBudget)}
                </div>
                <p className="text-gray-300 text-sm mb-6">
                  Este es un cálculo aproximado. El precio final puede variar según
                  tus necesidades específicas y la temporada del año.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/contacto"
                    className="btn-primary"
                  >
                    Solicitar Cotización Exacta
                  </a>
                  <button
                    onClick={resetCalculator}
                    className="btn-secondary"
                  >
                    Calcular Otra Vez
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Breakdown */}
            <div className="bg-dark-900 rounded-lg p-6 border border-gray-600">
              <h5 className="text-lg font-semibold text-white mb-4">
                Desglose de tu presupuesto:
              </h5>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">
                    {selectedEventType.name} para {guestCount} invitados
                  </span>
                  <span className="font-semibold text-white">
                    {formatPrice(totalBudget - Array.from(selectedServices).reduce((total, serviceId) => {
                      const service = additionalServices.find(s => s.id === serviceId)
                      return total + (service?.price || 0)
                    }, 0))}
                  </span>
                </div>

                {Array.from(selectedServices).map(serviceId => {
                  const service = additionalServices.find(s => s.id === serviceId)
                  if (!service) return null

                  return (
                    <div key={serviceId} className="flex justify-between items-center">
                      <span className="text-gray-300">
                        {service.icon} {service.name}
                      </span>
                      <span className="font-semibold text-white">
                        {formatPrice(service.price)}
                      </span>
                    </div>
                  )
                })}

                <div className="border-t border-gray-600 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-white">Total</span>
                    <span className="text-xl font-bold text-primary-400">
                      {formatPrice(totalBudget)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Disclaimer */}
      <div className="mt-8 text-center">
        <p className="text-xs text-gray-400 leading-relaxed">
          * Los precios mostrados son estimaciones basadas en paquetes estándar.
          El costo final dependerá de tus necesidades específicas, la fecha del evento,
          y los servicios personalizados que elijas. Te contactaremos para una cotización exacta.
        </p>
      </div>
    </div>
  )
}