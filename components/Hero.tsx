'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FadeIn, Floating } from './AnimatedComponents'
import TypingMorphText from './TypingMorphText'

interface HeroProps {
  title?: string
  subtitle?: string
  backgroundImage?: string
  showScrollIndicator?: boolean
}

export default function Hero({
  title = 'EN 24 HORAS TENDRÁS TU EVENTO PERFECTO PLANIFICADO',
  subtitle = 'Más de 1,200 celebraciones exitosas nos respaldan. Tu momento especial merece el espacio ideal.',
  backgroundImage = '/placeholders/hero.jpg',
  showScrollIndicator = true
}: HeroProps) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  // Dynamic hero texts for morphing effect
  const heroTexts = [
    'EN 24 HORAS TENDRÁS TU BODA PERFECTA PLANIFICADA',
    'EN 24 HORAS TENDRÁS TU XV AÑOS ÚNICO PLANIFICADO',
    'EN 24 HORAS TENDRÁS TU GRADUACIÓN MEMORABLE PLANIFICADA',
    'EN 24 HORAS TENDRÁS TU EVENTO CORPORATIVO EXITOSO PLANIFICADO',
    'EN 24 HORAS TENDRÁS TU ANIVERSARIO ESPECIAL PLANIFICADO'
  ]

  const scrollToNextSection = () => {
    const nextSection = document.querySelector('#main-content')
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Simple Parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <Image
          src={backgroundImage}
          alt="Palacio 33 - Venue de lujo"
          fill
          className="object-cover object-center scale-110"
          priority
          sizes="100vw"
          quality={90}
        />
      </motion.div>


      {/* Overlay */}
      <motion.div
        className="absolute inset-0 z-10 overlay-dark"
        style={{ opacity }}
      />

      {/* Content */}
      <motion.div
        className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pt-24 lg:pt-32"
        style={{ y: useTransform(scrollY, [0, 300], [0, -50]) }}
      >
        {/* Title - Morphing only for homepage, static for other pages */}
        <FadeIn delay={0.2}>
          <h1
            className="hero-title text-white mb-6"
            style={{
              textShadow: '4px 4px 8px rgba(0, 0, 0, 0.7), 2px 2px 4px rgba(0, 0, 0, 0.5)',
            }}
          >
            {title === 'EN 24 HORAS TENDRÁS TU EVENTO PERFECTO PLANIFICADO' ? (
              <TypingMorphText
                texts={heroTexts}
                typingSpeed={80}
                deletingSpeed={40}
                pauseDuration={3000}
                className="inline-block"
              />
            ) : (
              title
            )}
          </h1>
        </FadeIn>

        {/* Subtitle */}
        <FadeIn delay={0.5} direction="up">
          <p
            className="hero-subtitle text-white/90 mb-12"
            style={{
              textShadow: '2px 2px 4px rgba(0, 0, 0, 0.7)',
            }}
          >
            {subtitle}
          </p>
        </FadeIn>

        {/* CTA Button */}
        <FadeIn delay={0.8}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a
              href="#main-content"
              onClick={(e) => {
                e.preventDefault()
                scrollToNextSection()
              }}
              className="btn-primary inline-block"
              aria-label="Ver mi espacio perfecto"
            >
              Ver Mi Espacio Perfecto
            </a>
          </motion.div>
        </FadeIn>
      </motion.div>

      {/* Scroll Indicator */}
      {showScrollIndicator && (
        <Floating intensity={5}>
          <FadeIn delay={1.2}>
            <motion.button
              onClick={scrollToNextSection}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white hover:text-primary-400 transition-colors duration-300"
              aria-label="Desplazarse hacia abajo"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <div className="flex flex-col items-center space-y-2">
                <motion.div
                  className="w-12 h-12 rounded-full border-2 border-current flex items-center justify-center"
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <ChevronDown size={20} />
                </motion.div>
                <span className="text-sm tracking-wider uppercase font-light">
                  Descubre
                </span>
              </div>
            </motion.button>
          </FadeIn>
        </Floating>
      )}

      {/* Gradient Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent z-15" />
    </section>
  )
}