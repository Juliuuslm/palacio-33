'use client'

import { useState, useEffect, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface GalleryItem {
  id: string
  src: string
  alt: string
  category: string
  title?: string
}

interface GalleryProps {
  items: GalleryItem[]
  columns?: number
}

export default function Gallery({ items, columns = 4 }: GalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = ['all', ...Array.from(new Set(items.map(item => item.category)))]

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter(item => item.category === selectedCategory)

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false)
    document.body.style.overflow = 'auto'
  }, [])

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) =>
      prev === filteredItems.length - 1 ? 0 : prev + 1
    )
  }, [filteredItems.length])

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? filteredItems.length - 1 : prev - 1
    )
  }, [filteredItems.length])

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!lightboxOpen) return

    switch (e.key) {
      case 'Escape':
        closeLightbox()
        break
      case 'ArrowRight':
        nextImage()
        break
      case 'ArrowLeft':
        prevImage()
        break
    }
  }, [lightboxOpen, closeLightbox, nextImage, prevImage])

  // Add keyboard event listeners
  useEffect(() => {
    if (lightboxOpen) {
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxOpen, handleKeyDown])

  const gridColsClass = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
    5: 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
  }

  return (
    <>
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 rounded-full text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-primary-400 text-dark-900'
                : 'border border-primary-400/40 text-primary-400 hover:bg-primary-400/20'
            }`}
          >
            {category === 'all' ? 'Todas' : category}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className={`grid grid-cols-1 ${gridColsClass[columns as keyof typeof gridColsClass]} gap-6`}>
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            className="relative group overflow-hidden rounded-lg cursor-pointer"
            onClick={() => openLightbox(index)}
          >
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-dark-900/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="text-2xl mb-2">🔍</div>
                {item.title && (
                  <p className="font-medium tracking-wider uppercase text-sm">
                    {item.title}
                  </p>
                )}
                <p className="text-xs opacity-80 mt-1">Click para ampliar</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm">
          <div className="absolute inset-0 flex items-center justify-center p-4">

            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-10 text-white hover:text-primary-400 transition-colors duration-300"
              aria-label="Cerrar galería"
            >
              <X size={32} />
            </button>

            {/* Previous Button */}
            <button
              onClick={prevImage}
              className="absolute left-6 top-1/2 -translate-y-1/2 z-10 text-white hover:text-primary-400 transition-colors duration-300"
              aria-label="Imagen anterior"
            >
              <ChevronLeft size={48} />
            </button>

            {/* Next Button */}
            <button
              onClick={nextImage}
              className="absolute right-6 top-1/2 -translate-y-1/2 z-10 text-white hover:text-primary-400 transition-colors duration-300"
              aria-label="Siguiente imagen"
            >
              <ChevronRight size={48} />
            </button>

            {/* Main Image */}
            <div className="max-w-5xl max-h-full">
              <img
                src={filteredItems[currentImageIndex]?.src}
                alt={filteredItems[currentImageIndex]?.alt}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Image Info */}
            <div className="absolute bottom-6 left-6 right-6 text-center text-white">
              <h3 className="text-xl font-semibold mb-2">
                {filteredItems[currentImageIndex]?.title || filteredItems[currentImageIndex]?.alt}
              </h3>
              <p className="text-sm opacity-80">
                Imagen {currentImageIndex + 1} de {filteredItems.length}
              </p>
            </div>

            {/* Thumbnails */}
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex space-x-2 max-w-md overflow-x-auto p-2">
              {filteredItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-16 h-12 rounded overflow-hidden border-2 transition-all duration-300 ${
                    index === currentImageIndex
                      ? 'border-primary-400'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Click outside to close */}
          <div
            className="absolute inset-0 -z-10"
            onClick={closeLightbox}
            aria-hidden="true"
          />
        </div>
      )}
    </>
  )
}