'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Check, Users, Calendar, Palette, Camera, Music, Utensils } from 'lucide-react'
import { trackBudgetCalculation } from '@/lib/analytics'
import { trackAnonymousInteraction, trackCalculatorUsage, getCurrentSessionEmail } from '@/lib/crm'
import UpsellingSuggestions from './UpsellingSuggestions'

interface WizardStep {
  id: number
  title: string
  subtitle: string
  component: React.ReactNode
}

interface EventType {
  id: string
  name: string
  basePrice: number
  description: string
  icon: React.ReactNode
  popularity: 'high' | 'medium' | 'low'
  recommended?: boolean
}

interface Service {
  id: string
  name: string
  price: number
  description: string
  category: string
  icon: React.ReactNode
  popular?: boolean
}

const eventTypes: EventType[] = [
  {
    id: 'boda',
    name: 'Boda',
    basePrice: 120000,
    description: 'El día más importante merece el lugar perfecto',
    icon: <div className="text-2xl">💍</div>,
    popularity: 'high',
    recommended: true
  },
  {
    id: 'xv',
    name: 'XV Años',
    basePrice: 80000,
    description: 'Celebra el paso a la mujer con elegancia',
    icon: <div className="text-2xl">👑</div>,
    popularity: 'high'
  },
  {
    id: 'graduacion',
    name: 'Graduación',
    basePrice: 60000,
    description: 'El logro académico que merece festejarse',
    icon: <div className="text-2xl">🎓</div>,
    popularity: 'medium'
  },
  {
    id: 'corporativo',
    name: 'Evento Corporativo',
    basePrice: 100000,
    description: 'Eventos de empresa con clase y profesionalismo',
    icon: <div className="text-2xl">🏢</div>,
    popularity: 'medium'
  },
  {
    id: 'familiar',
    name: 'Reunión Familiar',
    basePrice: 50000,
    description: 'Momentos familiares en un ambiente especial',
    icon: <div className="text-2xl">👨‍👩‍👧‍👦</div>,
    popularity: 'low'
  }
]

const services: Service[] = [
  {
    id: 'fotografia',
    name: 'Fotografía Profesional',
    price: 15000,
    description: 'Sesión completa con entrega digital',
    category: 'Servicios',
    icon: <Camera size={20} />,
    popular: true
  },
  {
    id: 'video',
    name: 'Video Cinematográfico',
    price: 25000,
    description: 'Video profesional editado',
    category: 'Servicios',
    icon: <div className="text-lg">🎬</div>
  },
  {
    id: 'dj',
    name: 'DJ Profesional',
    price: 8000,
    description: 'Música y animación durante el evento',
    category: 'Entretenimiento',
    icon: <Music size={20} />,
    popular: true
  },
  {
    id: 'decoracion',
    name: 'Decoración Premium',
    price: 20000,
    description: 'Decoración temática personalizada',
    category: 'Decoración',
    icon: <Palette size={20} />
  },
  {
    id: 'catering',
    name: 'Catering Gourmet',
    price: 30000,
    description: 'Menú premium para tus invitados',
    category: 'Alimentación',
    icon: <Utensils size={20} />,
    popular: true
  }
]

export default function WizardBudgetCalculator() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedEventType, setSelectedEventType] = useState<EventType | null>(null)
  const [guestCount, setGuestCount] = useState(100)
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set())
  const [upsellServices, setUpsellServices] = useState<string[]>([])
  const [totalBudget, setTotalBudget] = useState(0)
  const [showResults, setShowResults] = useState(false)

  const steps: WizardStep[] = [
    {
      id: 1,
      title: '¿Qué celebramos?',
      subtitle: 'Selecciona el tipo de evento que tienes en mente',
      component: <EventTypeStep />
    },
    {
      id: 2,
      title: '¿Cuántos invitados?',
      subtitle: 'Ayúdanos a dimensionar tu celebración perfecta',
      component: <GuestCountStep />
    },
    {
      id: 3,
      title: 'Servicios adicionales',
      subtitle: 'Personaliza tu experiencia con nuestros servicios premium',
      component: <ServicesStep />
    },
    {
      id: 4,
      title: 'Tu presupuesto personalizado',
      subtitle: '¡Listo! Aquí tienes los detalles de tu celebración soñada',
      component: <ResultsStep />
    }
  ]

  // Calculate total budget
  useEffect(() => {
    if (selectedEventType) {
      const basePrice = selectedEventType.basePrice
      const guestMultiplier = guestCount > 100 ? guestCount / 100 : 1
      const adjustedBasePrice = basePrice * guestMultiplier

      const servicesTotal = Array.from(selectedServices).reduce((total, serviceId) => {
        const service = services.find(s => s.id === serviceId)
        return total + (service?.price || 0)
      }, 0)

      const finalTotal = adjustedBasePrice + servicesTotal
      setTotalBudget(finalTotal)

      // Track calculation when complete
      if (currentStep === 4) {
        const calculationData = {
          eventType: selectedEventType.name,
          guestCount,
          totalBudget: finalTotal,
          basePrice: adjustedBasePrice,
          servicesSelected: selectedServices.size,
          servicesTotal
        }

        trackBudgetCalculation(selectedEventType.name, guestCount, finalTotal)

        // Track in CRM system
        const currentEmail = getCurrentSessionEmail()
        if (currentEmail) {
          trackCalculatorUsage(currentEmail, calculationData)
        } else {
          trackAnonymousInteraction({
            type: 'calculator_use',
            data: calculationData,
            score: 10
          })
        }

        // Store calculator usage for remarketing
        localStorage.setItem('used_calculator', 'true')
        localStorage.setItem('last_calculator_use', Date.now().toString())
      }
    }
  }, [selectedEventType, guestCount, selectedServices, currentStep])

  // Funciones para manejar servicios de upselling
  const handleUpsellServiceAdd = (service: any) => {
    setUpsellServices(prev => [...prev, service.id])
  }

  const handleUpsellServiceRemove = (serviceId: string) => {
    setUpsellServices(prev => prev.filter(id => id !== serviceId))
  }

  function EventTypeStep() {
    return (
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {eventTypes.map((eventType) => (
            <motion.button
              key={eventType.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedEventType(eventType)}
              className={`relative p-6 rounded-lg border-2 transition-all duration-300 text-left ${
                selectedEventType?.id === eventType.id
                  ? 'border-primary-400 bg-primary-400/10'
                  : 'border-gray-600 hover:border-primary-400/50'
              }`}
            >
              {eventType.recommended && (
                <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  Más Popular
                </div>
              )}

              <div className="flex items-center space-x-3 mb-3">
                {eventType.icon}
                <h3 className="text-lg font-semibold text-white">{eventType.name}</h3>
              </div>

              <p className="text-gray-300 text-sm mb-3">{eventType.description}</p>

              <div className="text-primary-400 font-semibold">
                Desde ${eventType.basePrice.toLocaleString('es-MX')} MXN
              </div>

              {selectedEventType?.id === eventType.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-3 right-3 w-6 h-6 bg-primary-400 rounded-full flex items-center justify-center"
                >
                  <Check size={16} className="text-white" />
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </div>
    )
  }

  function GuestCountStep() {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Users className="text-primary-400" size={32} />
            <span className="text-4xl font-bold text-primary-400">{guestCount}</span>
            <span className="text-xl text-gray-300">invitados</span>
          </div>
        </div>

        <div className="space-y-6">
          <input
            type="range"
            min="20"
            max="300"
            value={guestCount}
            onChange={(e) => setGuestCount(parseInt(e.target.value))}
            className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
            style={{
              '--range-progress': `${((guestCount - 20) / (300 - 20)) * 100}%`
            } as React.CSSProperties}
          />

          <div className="flex justify-between text-sm text-gray-400">
            <span>20 invitados</span>
            <span>300 invitados</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[50, 100, 150, 200].map((count) => (
            <button
              key={count}
              onClick={() => setGuestCount(count)}
              className={`p-3 rounded-lg border transition-colors ${
                guestCount === count
                  ? 'border-primary-400 bg-primary-400/20 text-primary-400'
                  : 'border-gray-600 text-gray-300 hover:border-primary-400/50'
              }`}
            >
              {count} personas
            </button>
          ))}
        </div>

        {selectedEventType && (
          <div className="mt-8 p-4 bg-dark-800 rounded-lg">
            <h4 className="text-white font-semibold mb-2">Espacios recomendados:</h4>
            <div className="space-y-2 text-sm text-gray-300">
              {guestCount <= 150 ? (
                <div className="flex items-center space-x-2">
                  <Check size={16} className="text-green-400" />
                  <span>Terraza Sky (hasta 150 invitados) - Ambiente al aire libre</span>
                </div>
              ) : null}
              {guestCount <= 200 ? (
                <div className="flex items-center space-x-2">
                  <Check size={16} className="text-green-400" />
                  <span>Gran Salón (hasta 200 invitados) - Elegancia y comodidad</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-black">!</span>
                  </div>
                  <span>Para más de 200 invitados, contáctanos para opciones especiales</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    )
  }

  function ServicesStep() {
    const toggleService = (serviceId: string) => {
      const newSelection = new Set(selectedServices)
      if (newSelection.has(serviceId)) {
        newSelection.delete(serviceId)
      } else {
        newSelection.add(serviceId)
      }
      setSelectedServices(newSelection)
    }

    return (
      <div className="space-y-8">
        <div className="text-center">
          <p className="text-gray-300">
            Estos servicios son opcionales. Puedes agregar, quitar o personalizar después.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <motion.button
              key={service.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleService(service.id)}
              className={`relative p-6 rounded-lg border-2 transition-all duration-300 text-left ${
                selectedServices.has(service.id)
                  ? 'border-primary-400 bg-primary-400/10'
                  : 'border-gray-600 hover:border-primary-400/50'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                  Popular
                </div>
              )}

              <div className="flex items-center space-x-3 mb-3">
                {service.icon}
                <h3 className="text-lg font-semibold text-white">{service.name}</h3>
              </div>

              <p className="text-gray-300 text-sm mb-3">{service.description}</p>

              <div className="text-primary-400 font-semibold">
                +${service.price.toLocaleString('es-MX')} MXN
              </div>

              {selectedServices.has(service.id) && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-3 right-3 w-6 h-6 bg-primary-400 rounded-full flex items-center justify-center"
                >
                  <Check size={16} className="text-white" />
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>

        {selectedServices.size > 0 && (
          <div className="mt-6 p-4 bg-dark-800 rounded-lg">
            <h4 className="text-white font-semibold mb-3">Servicios seleccionados:</h4>
            <div className="space-y-2">
              {Array.from(selectedServices).map(serviceId => {
                const service = services.find(s => s.id === serviceId)
                return service ? (
                  <div key={serviceId} className="flex justify-between items-center text-sm">
                    <span className="text-gray-300">{service.name}</span>
                    <span className="text-primary-400 font-semibold">
                      +${service.price.toLocaleString('es-MX')} MXN
                    </span>
                  </div>
                ) : null
              })}
            </div>
          </div>
        )}
      </div>
    )
  }

  function ResultsStep() {
    const basePrice = selectedEventType ? selectedEventType.basePrice * (guestCount > 100 ? guestCount / 100 : 1) : 0
    const servicesTotal = Array.from(selectedServices).reduce((total, serviceId) => {
      const service = services.find(s => s.id === serviceId)
      return total + (service?.price || 0)
    }, 0)

    return (
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-primary-400/20 to-primary-600/20 rounded-xl p-8 border border-primary-400/30">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">
              Tu {selectedEventType?.name} Personalizada
            </h3>
            <p className="text-gray-300">
              Para {guestCount} invitados en Palacio 33
            </p>
          </div>

          <div className="text-center mb-8">
            <div className="text-5xl font-bold text-primary-400 mb-2">
              ${totalBudget.toLocaleString('es-MX')}
            </div>
            <div className="text-gray-300">MXN (precio estimado)</div>
          </div>

          {/* Breakdown */}
          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center py-3 border-b border-gray-600">
              <span className="text-gray-300">Espacio y servicios básicos</span>
              <span className="text-white font-semibold">
                ${basePrice.toLocaleString('es-MX')} MXN
              </span>
            </div>

            {Array.from(selectedServices).map(serviceId => {
              const service = services.find(s => s.id === serviceId)
              return service ? (
                <div key={serviceId} className="flex justify-between items-center py-2">
                  <span className="text-gray-300">{service.name}</span>
                  <span className="text-primary-400 font-semibold">
                    +${service.price.toLocaleString('es-MX')} MXN
                  </span>
                </div>
              ) : null
            })}

            <div className="flex justify-between items-center py-3 border-t border-gray-600 text-lg font-bold">
              <span className="text-white">Total Estimado</span>
              <span className="text-primary-400">
                ${totalBudget.toLocaleString('es-MX')} MXN
              </span>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="space-y-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.location.href = '/contacto'}
              className="w-full bg-primary-400 hover:bg-primary-500 text-white font-semibold py-4 px-6 rounded-lg transition-colors"
            >
              Solicitar Cotización Oficial
            </motion.button>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => window.open('tel:+523333333333', '_self')}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Llamar Ahora
              </button>
              <button
                onClick={() => window.open('https://wa.me/5233XXXXXXXX', '_blank')}
                className="bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                WhatsApp
              </button>
            </div>
          </div>
        </div>

        {/* What's Included */}
        <div className="bg-dark-800 rounded-lg p-6">
          <h4 className="text-white font-semibold mb-4">¿Qué incluye este precio?</h4>
          <div className="grid md:grid-cols-2 gap-3 text-sm">
            {[
              'Uso del espacio por 8 horas',
              'Mobiliario completo (mesas, sillas)',
              'Iluminación profesional',
              'Sonido básico',
              'Estacionamiento para 100 autos',
              'Seguridad durante el evento',
              'Coordinador personal',
              'Limpieza post-evento'
            ].map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Check size={16} className="text-green-400" />
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="text-center text-sm text-gray-400">
          <p>
            *Este es un presupuesto estimado. Los precios finales pueden variar según fechas,
            temporada y personalizaciones específicas. Cotización oficial sin compromiso.
          </p>
        </div>

        {/* Upselling Suggestions */}
        {selectedEventType && (
          <UpsellingSuggestions
            eventType={selectedEventType.id}
            guestCount={guestCount}
            selectedServices={upsellServices}
            onServiceAdd={handleUpsellServiceAdd}
            onServiceRemove={handleUpsellServiceRemove}
          />
        )}
      </div>
    )
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const canContinue = () => {
    switch (currentStep) {
      case 1:
        return selectedEventType !== null
      case 2:
        return guestCount > 0
      case 3:
        return true // Services are optional
      default:
        return true
    }
  }

  const currentStepData = steps[currentStep - 1]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="section-title text-white mb-6">
          Calcula Tu Presupuesto Personalizado
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          En 3 pasos simples conoce el costo exacto de tu evento soñado.
          <strong> ¡Es gratis y sin compromiso!</strong>
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                currentStep >= step.id
                  ? 'bg-primary-400 text-white'
                  : 'bg-gray-600 text-gray-300'
              }`}>
                {currentStep > step.id ? <Check size={20} /> : step.id}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-20 h-1 mx-2 ${
                  currentStep > step.id ? 'bg-primary-400' : 'bg-gray-600'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="text-center">
          <div className="text-sm text-gray-400">
            Paso {currentStep} de {steps.length}
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="mb-12">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">
            {currentStepData.title}
          </h3>
          <p className="text-gray-300">
            {currentStepData.subtitle}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {currentStepData.component}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
            currentStep === 1
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-gray-700 text-white hover:bg-gray-600'
          }`}
        >
          <ChevronLeft size={20} />
          <span>Anterior</span>
        </button>

        {currentStep < steps.length ? (
          <button
            onClick={nextStep}
            disabled={!canContinue()}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
              canContinue()
                ? 'bg-primary-400 text-white hover:bg-primary-500'
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
            }`}
          >
            <span>Siguiente</span>
            <ChevronRight size={20} />
          </button>
        ) : (
          <button
            onClick={() => setCurrentStep(1)}
            className="bg-gray-700 text-white hover:bg-gray-600 px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Calcular Nuevo Presupuesto
          </button>
        )}
      </div>
    </div>
  )
}