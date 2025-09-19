'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

interface Testimonial {
  id: string
  name: string
  role: string
  event: string
  rating: number
  comment: string
  date: string
  image?: string
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Ana María Rodríguez',
    role: 'Novia',
    event: 'Boda',
    rating: 5,
    comment: 'Fue todo un sueño hecho realidad. Desde el primer día que llegamos a conocer las instalaciones, supimos que era el lugar perfecto. El equipo nos cuidó cada detalle y nos hizo sentir como en casa. Nuestros invitados no paran de hablar de lo hermoso que estuvo todo.',
    date: 'Marzo 2024',
    image: '/placeholders/gallery-1.jpg'
  },
  {
    id: '2',
    name: 'Roberto Martínez',
    role: 'Papá de la quinceañera',
    event: 'XV Años',
    rating: 5,
    comment: 'Mi hija siempre soñó con una fiesta de XV años espectacular, y Palacio 33 superó todas nuestras expectativas. La coordinadora se encargó de todo con tanto cariño que parecía que estaba organizando la fiesta de su propia hija. Gracias por hacer feliz a mi princesa.',
    date: 'Febrero 2024',
    image: '/placeholders/gallery-2.jpg'
  },
  {
    id: '3',
    name: 'María Elena García',
    role: 'Directora de RH',
    event: 'Evento Corporativo',
    rating: 5,
    comment: 'Organizamos nuestro evento anual de empresa y quedamos impresionados con la profesionalidad del equipo. Todo salió perfecto, la comida estuvo deliciosa y nuestros empleados se fueron muy contentos. Sin duda repetiremos el próximo año.',
    date: 'Enero 2024',
    image: '/placeholders/gallery-3.jpg'
  },
  {
    id: '4',
    name: 'Carlos y Sofía Hernández',
    role: 'Pareja',
    event: 'Aniversario',
    rating: 5,
    comment: 'Celebramos nuestro 25 aniversario de bodas y quisimos algo íntimo pero elegante. Palacio 33 nos ayudó a crear una celebración perfecta con nuestra familia más cercana. Cada detalle estuvo cuidado con mucho amor.',
    date: 'Diciembre 2023',
    image: '/placeholders/gallery-4.jpg'
  },
  {
    id: '5',
    name: 'Fernanda López',
    role: 'Recién graduada',
    event: 'Graduación',
    rating: 5,
    comment: 'Mi graduación fue el evento más importante de mi vida hasta ahora, y elegir Palacio 33 fue la mejor decisión. El equipo entendió perfectamente lo que quería y me ayudaron a celebrar este logro de la manera más especial. ¡Mil gracias!',
    date: 'Noviembre 2023',
    image: '/placeholders/gallery-5.jpg'
  }
]

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    )
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    )
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(nextSlide, 6000)
      return () => clearInterval(interval)
    }
  }, [isAutoPlaying])

  const currentTestimonial = testimonials[currentIndex]

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={20}
        className={i < rating ? 'fill-primary-400 text-primary-400' : 'text-gray-400'}
      />
    ))
  }

  return (
    <div className="bg-dark-800 rounded-lg border border-primary-400/20 overflow-hidden">
      <div className="p-8">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-serif font-semibold text-white mb-4">
            Lo que Dicen Nuestras Familias
          </h3>
          <p className="text-gray-300 leading-relaxed">
            Cada testimonio es una historia real de felicidad que nos inspira a seguir
            haciendo lo que más amamos: crear momentos inolvidables.
          </p>
        </div>

        <div className="relative">
          {/* Main Testimonial */}
          <div
            className="min-h-[400px] flex items-center"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <div className="grid md:grid-cols-3 gap-8 items-center">
                  {/* Image */}
                  <div className="md:col-span-1">
                    <div className="relative">
                      <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-primary-400/30">
                        <img
                          src={currentTestimonial.image}
                          alt={`Evento de ${currentTestimonial.name}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-primary-400 rounded-full p-2">
                        <span className="text-dark-900 text-2xl">✨</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:col-span-2 text-center md:text-left">
                    {/* Stars */}
                    <div className="flex justify-center md:justify-start space-x-1 mb-4">
                      {renderStars(currentTestimonial.rating)}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-lg text-gray-300 leading-relaxed mb-6 italic">
                      &ldquo;{currentTestimonial.comment}&rdquo;
                    </blockquote>

                    {/* Author Info */}
                    <div className="space-y-2">
                      <div className="text-xl font-semibold text-white">
                        {currentTestimonial.name}
                      </div>
                      <div className="text-primary-400 font-medium">
                        {currentTestimonial.role}
                      </div>
                      <div className="text-gray-400 text-sm">
                        {currentTestimonial.event} • {currentTestimonial.date}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-primary-400 hover:bg-primary-500 text-dark-900 p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
            aria-label="Testimonio anterior"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-primary-400 hover:bg-primary-500 text-dark-900 p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
            aria-label="Siguiente testimonio"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dots Pagination */}
        <div className="flex justify-center space-x-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary-400 scale-125'
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
              aria-label={`Ir al testimonio ${index + 1}`}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-gray-600">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-400 mb-1">500+</div>
            <div className="text-gray-300 text-sm">Eventos Realizados</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-400 mb-1">4.9/5</div>
            <div className="text-gray-300 text-sm">Calificación Promedio</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-400 mb-1">98%</div>
            <div className="text-gray-300 text-sm">Clientes Satisfechos</div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <p className="text-gray-300 mb-6">
            ¿Quieres ser parte de nuestras historias de éxito?
          </p>
          <a
            href="/contacto"
            className="btn-primary inline-block"
          >
            Crear Mi Historia
          </a>
        </div>
      </div>
    </div>
  )
}