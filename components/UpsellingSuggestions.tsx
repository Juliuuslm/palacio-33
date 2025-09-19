'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from './Icon'

interface UpsellService {
  id: string
  title: string
  description: string
  price: number
  originalPrice?: number
  icon: string
  category: 'catering' | 'decoration' | 'entertainment' | 'photography' | 'transport'
  popularity: number
  included?: boolean
}

interface UpsellingSuggestionsProps {
  eventType: string
  guestCount: number
  selectedServices: string[]
  onServiceAdd: (service: UpsellService) => void
  onServiceRemove: (serviceId: string) => void
}

const upsellServices: UpsellService[] = [
  {
    id: 'premium-catering',
    title: 'Menú Gourmet Premium',
    description: 'Elevamos tu menú con platillos de chef y maridaje de vinos',
    price: 450,
    originalPrice: 600,
    icon: 'utensils',
    category: 'catering',
    popularity: 95
  },
  {
    id: 'floral-centerpieces',
    title: 'Arreglos Florales de Lujo',
    description: 'Centros de mesa únicos con flores frescas de temporada',
    price: 200,
    originalPrice: 300,
    icon: 'sparkles',
    category: 'decoration',
    popularity: 85
  },
  {
    id: 'live-music',
    title: 'Música en Vivo',
    description: 'Trio acústico o mariachi profesional para tu evento',
    price: 800,
    icon: 'zap',
    category: 'entertainment',
    popularity: 75
  },
  {
    id: 'professional-photography',
    title: 'Fotografía Profesional',
    description: 'Sesión completa con 200+ fotos editadas y álbum digital',
    price: 1200,
    originalPrice: 1500,
    icon: 'camera',
    category: 'photography',
    popularity: 90
  },
  {
    id: 'guest-transport',
    title: 'Transporte para Invitados',
    description: 'Autobús privado desde hoteles principales',
    price: 350,
    icon: 'bus',
    category: 'transport',
    popularity: 60
  },
  {
    id: 'welcome-cocktail',
    title: 'Cocktail de Bienvenida',
    description: 'Recepción con canapés y bebidas de autor',
    price: 300,
    icon: 'gift',
    category: 'catering',
    popularity: 80
  }
]

export default function UpsellingSuggestions({
  eventType,
  guestCount,
  selectedServices,
  onServiceAdd,
  onServiceRemove
}: UpsellingSuggestionsProps) {
  const [expandedService, setExpandedService] = useState<string | null>(null)

  // Lógica de recomendación inteligente
  const getRecommendedServices = () => {
    let recommended = [...upsellServices]

    // Filtrar servicios ya seleccionados
    recommended = recommended.filter(service => !selectedServices.includes(service.id))

    // Ajustar recomendaciones por tipo de evento
    if (eventType === 'boda') {
      recommended = recommended.map(service => ({
        ...service,
        popularity: service.category === 'photography' || service.category === 'decoration'
          ? service.popularity + 10
          : service.popularity
      }))
    } else if (eventType === 'xv-anos') {
      recommended = recommended.map(service => ({
        ...service,
        popularity: service.category === 'entertainment' || service.category === 'photography'
          ? service.popularity + 10
          : service.popularity
      }))
    }

    // Ajustar por cantidad de invitados
    if (guestCount > 150) {
      recommended = recommended.map(service => ({
        ...service,
        popularity: service.id === 'guest-transport' || service.id === 'premium-catering'
          ? service.popularity + 15
          : service.popularity
      }))
    }

    // Ordenar por popularidad y mostrar top 4
    return recommended
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 4)
  }

  const recommendedServices = getRecommendedServices()
  const totalUpsellValue = selectedServices.reduce((total, serviceId) => {
    const service = upsellServices.find(s => s.id === serviceId)
    return total + (service?.price || 0)
  }, 0)

  return (
    <div className="bg-dark-800 border border-primary-400/20 rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="heading-md text-white mb-2">
            Servicios Recomendados para Ti
          </h3>
          <p className="body-md text-gray-300">
            Basado en tu evento para {guestCount} personas
          </p>
        </div>
        {totalUpsellValue > 0 && (
          <div className="text-right">
            <div className="text-sm text-gray-400">Servicios agregados</div>
            <div className="text-lg font-bold text-primary-400">
              ${totalUpsellValue.toLocaleString()} MXN
            </div>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {recommendedServices.map((service, index) => {
          const isSelected = selectedServices.includes(service.id)
          const isExpanded = expandedService === service.id

          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`
                relative bg-dark-900 border rounded-lg p-4 cursor-pointer transition-all duration-300
                ${isSelected
                  ? 'border-primary-400 bg-primary-400/10'
                  : 'border-gray-600 hover:border-primary-400/50'
                }
              `}
              onClick={() => setExpandedService(isExpanded ? null : service.id)}
            >
              {/* Badge de popularidad */}
              {service.popularity >= 85 && (
                <div className="absolute -top-2 -right-2 bg-primary-400 text-dark-900 text-xs font-bold px-2 py-1 rounded-full">
                  Popular
                </div>
              )}

              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Icon name={service.icon as any} size={24} className="text-primary-400" />
                  <div>
                    <h4 className="font-semibold text-white text-sm">
                      {service.title}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-lg font-bold text-primary-400">
                        ${service.price.toLocaleString()}
                      </span>
                      {service.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ${service.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    if (isSelected) {
                      onServiceRemove(service.id)
                    } else {
                      onServiceAdd(service)
                    }
                  }}
                  className={`
                    p-2 rounded-full transition-colors duration-200
                    ${isSelected
                      ? 'bg-primary-400 text-dark-900'
                      : 'bg-gray-700 text-gray-300 hover:bg-primary-400 hover:text-dark-900'
                    }
                  `}
                >
                  <Icon
                    name={isSelected ? 'check' : 'plus'}
                    size={16}
                  />
                </button>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-gray-300 text-sm leading-relaxed mb-3">
                      {service.description}
                    </p>
                    {service.originalPrice && (
                      <div className="bg-green-900/30 border border-green-500/30 rounded p-2">
                        <div className="text-green-400 text-xs font-medium">
                          ¡Ahorro especial de ${(service.originalPrice - service.price).toLocaleString()} MXN!
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="text-xs text-gray-400">
                {service.popularity}% de nuestros clientes lo eligen
              </div>
            </motion.div>
          )
        })}
      </div>

      {selectedServices.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-primary-400/10 border border-primary-400/30 rounded-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-white">
                Total de servicios adicionales
              </h4>
              <p className="text-sm text-gray-300">
                {selectedServices.length} servicio{selectedServices.length !== 1 ? 's' : ''} agregado{selectedServices.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-400">
                ${totalUpsellValue.toLocaleString()}
              </div>
              <div className="text-sm text-gray-300">MXN adicionales</div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}