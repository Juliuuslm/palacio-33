'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Play, Pause, RotateCcw, ZoomIn, ZoomOut, MapPin, Info } from 'lucide-react'

interface TourStop {
  id: string
  name: string
  description: string
  image: string
  hotspots: Hotspot[]
  audioDescription?: string
}

interface Hotspot {
  id: string
  x: number // percentage from left
  y: number // percentage from top
  title: string
  description: string
  icon: string
}

const tourStops: TourStop[] = [
  {
    id: 'entrance',
    name: 'Entrada Principal',
    description: 'El primer abrazo que reciben tus invitados. Nuestro lobby de recepción está diseñado para crear una primera impresión memorable.',
    image: '/placeholders/gallery-1.jpg',
    hotspots: [
      {
        id: 'reception',
        x: 30,
        y: 60,
        title: 'Recepción',
        description: 'Personal especializado te recibe con una sonrisa cálida',
        icon: '👋'
      },
      {
        id: 'waiting',
        x: 70,
        y: 40,
        title: 'Área de Espera',
        description: 'Cómodos asientos para que tus invitados se relajen',
        icon: '🛋️'
      }
    ]
  },
  {
    id: 'terrace',
    name: 'Terraza Panorámica',
    description: 'Donde el cielo es tu techo y la ciudad tu testigo. Un espacio mágico para ceremonias al aire libre.',
    image: '/placeholders/terrace.jpg',
    hotspots: [
      {
        id: 'ceremony-area',
        x: 50,
        y: 70,
        title: 'Área de Ceremonia',
        description: 'El lugar perfecto para decir "Sí acepto" bajo las estrellas',
        icon: '💒'
      },
      {
        id: 'dance-floor',
        x: 25,
        y: 50,
        title: 'Pista de Baile',
        description: 'Baila bajo las estrellas en nuestra pista al aire libre',
        icon: '💃'
      },
      {
        id: 'city-view',
        x: 80,
        y: 30,
        title: 'Vista Panorámica',
        description: 'Vistas espectaculares de la ciudad de Guadalajara',
        icon: '🌃'
      }
    ]
  },
  {
    id: 'salon',
    name: 'Gran Salón',
    description: 'Elegancia que abraza. Nuestro salón principal combina sofisticación y calidez en un ambiente climatizado perfecto.',
    image: '/placeholders/salon.jpg',
    hotspots: [
      {
        id: 'main-stage',
        x: 50,
        y: 20,
        title: 'Escenario Principal',
        description: 'El centro de atención para tus momentos más importantes',
        icon: '🎭'
      },
      {
        id: 'dining-area',
        x: 30,
        y: 60,
        title: 'Área de Cena',
        description: 'Mesas elegantemente dispuestas para tus invitados',
        icon: '🍽️'
      },
      {
        id: 'vip-area',
        x: 75,
        y: 45,
        title: 'Zona VIP',
        description: 'Espacios exclusivos para momentos íntimos',
        icon: '👑'
      }
    ]
  },
  {
    id: 'gardens',
    name: 'Jardines Exteriores',
    description: 'La naturaleza como escenario. Nuestros jardines ofrecen múltiples rincones perfectos para fotografías memorables.',
    image: '/placeholders/gallery-2.jpg',
    hotspots: [
      {
        id: 'garden-ceremony',
        x: 40,
        y: 50,
        title: 'Altar Natural',
        description: 'Ceremonia rodeada de naturaleza y tranquilidad',
        icon: '🌿'
      },
      {
        id: 'photo-spots',
        x: 70,
        y: 30,
        title: 'Rincones Fotográficos',
        description: 'Espacios únicos para capturar momentos especiales',
        icon: '📷'
      }
    ]
  }
]

export default function VirtualTour() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentStopIndex, setCurrentStopIndex] = useState(0)
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null)
  const [isAutoPlaying, setIsAutoPlaying] = useState(false)
  const [zoom, setZoom] = useState(1)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const currentStop = tourStops[currentStopIndex]

  useEffect(() => {
    if (isAutoPlaying && isOpen) {
      intervalRef.current = setInterval(() => {
        setCurrentStopIndex((prev) =>
          prev === tourStops.length - 1 ? 0 : prev + 1
        )
      }, 5000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isAutoPlaying, isOpen])

  const openTour = () => {
    setIsOpen(true)
    setCurrentStopIndex(0)
    setSelectedHotspot(null)
    setZoom(1)
  }

  const closeTour = () => {
    setIsOpen(false)
    setIsAutoPlaying(false)
    setSelectedHotspot(null)
  }

  const goToStop = (index: number) => {
    setCurrentStopIndex(index)
    setSelectedHotspot(null)
    setZoom(1)
  }

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying)
  }

  const resetView = () => {
    setZoom(1)
    setSelectedHotspot(null)
  }

  const zoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 2))
  }

  const zoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 0.8))
  }

  return (
    <>
      {/* Tour Trigger Button */}
      <div className="text-center">
        <button
          onClick={openTour}
          className="bg-primary-400 hover:bg-primary-500 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg flex items-center space-x-3 mx-auto"
        >
          <span className="text-2xl">🏛️</span>
          <span>Iniciar Tour Virtual</span>
          <span className="text-2xl">✨</span>
        </button>
        <p className="text-gray-300 text-sm mt-3">
          Explora nuestros espacios desde la comodidad de tu hogar
        </p>
      </div>

      {/* Virtual Tour Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          >
            {/* Tour Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl max-h-[90vh] bg-dark-900 rounded-lg overflow-hidden"
            >
              {/* Header */}
              <div className="bg-dark-800 p-4 border-b border-primary-400/20">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      Tour Virtual - {currentStop.name}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {currentStopIndex + 1} de {tourStops.length}
                    </p>
                  </div>

                  <div className="flex items-center space-x-4">
                    {/* Controls */}
                    <button
                      onClick={toggleAutoPlay}
                      className="text-white hover:text-primary-400 transition-colors"
                      title={isAutoPlaying ? 'Pausar tour' : 'Reproducir tour automático'}
                    >
                      {isAutoPlaying ? <Pause size={20} /> : <Play size={20} />}
                    </button>

                    <button
                      onClick={resetView}
                      className="text-white hover:text-primary-400 transition-colors"
                      title="Restablecer vista"
                    >
                      <RotateCcw size={20} />
                    </button>

                    <button
                      onClick={zoomOut}
                      className="text-white hover:text-primary-400 transition-colors"
                      title="Alejar"
                    >
                      <ZoomOut size={20} />
                    </button>

                    <button
                      onClick={zoomIn}
                      className="text-white hover:text-primary-400 transition-colors"
                      title="Acercar"
                    >
                      <ZoomIn size={20} />
                    </button>

                    <button
                      onClick={closeTour}
                      className="text-white hover:text-red-400 transition-colors"
                      title="Cerrar tour"
                    >
                      <X size={24} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex h-[70vh]">
                {/* Image Container */}
                <div className="flex-1 relative overflow-hidden bg-black">
                  <motion.div
                    style={{ scale: zoom }}
                    className="w-full h-full transition-transform duration-300"
                  >
                    <img
                      src={currentStop.image}
                      alt={currentStop.name}
                      className="w-full h-full object-cover"
                    />

                    {/* Hotspots */}
                    {currentStop.hotspots.map((hotspot) => (
                      <button
                        key={hotspot.id}
                        onClick={() => setSelectedHotspot(hotspot)}
                        className="absolute w-8 h-8 bg-primary-400 rounded-full border-4 border-white shadow-lg hover:scale-125 transition-transform duration-300 flex items-center justify-center"
                        style={{
                          left: `${hotspot.x}%`,
                          top: `${hotspot.y}%`,
                          transform: 'translate(-50%, -50%)'
                        }}
                      >
                        <MapPin size={16} className="text-white" />
                      </button>
                    ))}
                  </motion.div>

                  {/* Hotspot Info */}
                  <AnimatePresence>
                    {selectedHotspot && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="absolute bottom-4 left-4 right-4 bg-dark-800/95 backdrop-blur-sm rounded-lg p-4 border border-primary-400/40"
                      >
                        <div className="flex items-start space-x-3">
                          <span className="text-2xl">{selectedHotspot.icon}</span>
                          <div className="flex-1">
                            <h4 className="font-semibold text-white mb-1">
                              {selectedHotspot.title}
                            </h4>
                            <p className="text-gray-300 text-sm">
                              {selectedHotspot.description}
                            </p>
                          </div>
                          <button
                            onClick={() => setSelectedHotspot(null)}
                            className="text-gray-400 hover:text-white"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Sidebar */}
                <div className="w-80 bg-dark-800 border-l border-primary-400/20 overflow-y-auto">
                  <div className="p-6">
                    <h4 className="text-lg font-semibold text-white mb-3">
                      Información del Espacio
                    </h4>
                    <p className="text-gray-300 text-sm leading-relaxed mb-6">
                      {currentStop.description}
                    </p>

                    <h5 className="text-md font-semibold text-white mb-4">
                      Puntos de Interés
                    </h5>
                    <div className="space-y-3">
                      {currentStop.hotspots.map((hotspot) => (
                        <button
                          key={hotspot.id}
                          onClick={() => setSelectedHotspot(hotspot)}
                          className={`w-full text-left p-3 rounded-lg border transition-all duration-300 ${
                            selectedHotspot?.id === hotspot.id
                              ? 'border-primary-400 bg-primary-400/20'
                              : 'border-gray-600 hover:border-primary-400/50'
                          }`}
                        >
                          <div className="flex items-start space-x-2">
                            <span className="text-lg">{hotspot.icon}</span>
                            <div className="flex-1">
                              <div className="font-semibold text-white text-sm">
                                {hotspot.title}
                              </div>
                              <div className="text-gray-400 text-xs mt-1">
                                {hotspot.description}
                              </div>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="bg-dark-800 border-t border-primary-400/20 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    {tourStops.map((stop, index) => (
                      <button
                        key={stop.id}
                        onClick={() => goToStop(index)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                          index === currentStopIndex
                            ? 'bg-primary-400 text-white'
                            : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                        }`}
                      >
                        {stop.name}
                      </button>
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => goToStop(currentStopIndex > 0 ? currentStopIndex - 1 : tourStops.length - 1)}
                      className="px-4 py-2 bg-dark-700 text-gray-300 rounded-lg hover:bg-dark-600 transition-colors"
                    >
                      Anterior
                    </button>
                    <button
                      onClick={() => goToStop(currentStopIndex < tourStops.length - 1 ? currentStopIndex + 1 : 0)}
                      className="px-4 py-2 bg-primary-400 text-white rounded-lg hover:bg-primary-500 transition-colors"
                    >
                      Siguiente
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}