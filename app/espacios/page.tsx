import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import VirtualTour from '@/components/VirtualTour'
import Script from 'next/script'
import Icon from '@/components/Icon'

export const metadata: Metadata = {
  title: 'Espacios para Eventos | Gran Salón y Terraza Sky',
  description: 'Descubre nuestros elegantes espacios para eventos: Gran Salón con capacidad para 200 personas y Terraza Sky para 150 invitados. Vistas panorámicas en Guadalajara.',
  keywords: [
    'espacios eventos Guadalajara',
    'terraza panorámica eventos',
    'gran salón bodas',
    'venue capacidad 200 personas',
    'salón eventos Guadalajara',
    'terraza sky',
    'espacios bodas',
    'venue XV años',
    'salón graduaciones'
  ],
  openGraph: {
    title: 'Espacios para Eventos | Gran Salón y Terraza Sky | Palacio 33',
    description: 'Descubre nuestros elegantes espacios: Gran Salón para 200 personas y Terraza Sky para 150 invitados con vistas panorámicas.',
    images: [
      {
        url: '/placeholders/salon.jpg',
        width: 1920,
        height: 1280,
        alt: 'Gran Salón - Elegancia para eventos especiales',
      },
      {
        url: '/placeholders/terrace.jpg',
        width: 1920,
        height: 1280,
        alt: 'Terraza Sky - Eventos bajo las estrellas',
      }
    ],
  },
  alternates: {
    canonical: '/espacios',
  },
}

const spaces = [
  {
    id: 'terraza',
    title: 'Terraza Panorámica',
    subtitle: 'Donde el cielo es tu techo',
    capacity: '150 personas',
    area: '400 m²',
    image: '/placeholders/terrace.jpg',
    features: [
      'Vistas panorámicas que quitan el aliento',
      'Cielo abierto para ceremonias mágicas',
      'Pista de baile bajo las estrellas',
      'Jardines perfectos para el "sí acepto"',
      'Iluminación que abraza la noche',
      'Sonido cristalino en cada rincón'
    ],
    description: 'Imagina celebrar con la ciudad a tus pies y el cielo como testigo. Nuestra terraza es ese lugar donde los sueños toman forma al aire libre, donde cada brisa lleva consigo la emoción de tu momento especial.',
    idealFor: ['Bodas de ensueño', 'Cócteles únicos', 'Celebraciones estrelladas', 'Eventos memorables']
  },
  {
    id: 'salon',
    title: 'Gran Salón',
    subtitle: 'Elegancia que abraza tus sueños',
    capacity: '200 personas',
    area: '350 m²',
    image: '/placeholders/salon.jpg',
    features: [
      'Techos que elevan cada momento',
      'Iluminación que se adapta a tu historia',
      'Ambiente perfecto en cualquier clima',
      'Pista de baile para crear recuerdos',
      'Escenario para protagonizar tu día',
      'Rincones VIP para momentos íntimos'
    ],
    description: 'Aquí la elegancia no intimida, abraza. Nuestro Gran Salón es ese espacio donde lo clásico se encuentra con lo contemporáneo, donde cada detalle arquitectónico cuenta la historia de tu celebración.',
    idealFor: ['Fiestas familiares', 'Graduaciones especiales', 'Eventos corporativos con clase', 'Celebraciones íntimas']
  }
]

const generalAreas = [
  {
    title: 'Lobby de Recepción',
    description: 'El primer abrazo que reciben tus invitados. Un espacio elegante que marca el tono perfecto para tu celebración.',
    features: [
      'Recepción con personal especializado',
      'Área de espera confortable',
      'Decoración temática estacional',
      'Música ambiental personalizada'
    ],
    image: '/placeholders/gallery-1.jpg'
  },
  {
    title: 'Jardines Exteriores',
    description: 'La naturaleza como escenario. Nuestros jardines son el lienzo perfecto para ceremonias al aire libre y fotografías que durarán para siempre.',
    features: [
      'Jardín principal para ceremonias',
      'Rincones fotográficos únicos',
      'Iluminación nocturna que enamora',
      'Cuidado profesional todo el año'
    ],
    image: '/placeholders/gallery-2.jpg'
  },
  {
    title: 'Suite Nupcial',
    description: 'Tu espacio privado para prepararte. Donde los nervios se convierten en emoción y comienza la magia de tu día especial.',
    features: [
      'Iluminación perfecta para maquillaje',
      'Espejos de cuerpo completo',
      'Área de relajación privada',
      'Servicio de catering exclusivo'
    ],
    image: '/placeholders/gallery-3.jpg'
  },
  {
    title: 'Cocina Profesional',
    description: 'El corazón gastronómico de tu evento. Aquí nuestros chefs crean experiencias culinarias que sorprenden a cada invitado.',
    features: [
      'Equipos de última generación',
      'Área de refrigeración especializada',
      'Estación de bebidas artesanales',
      'Estándares de higiene excepcionales'
    ],
    image: '/placeholders/gallery-4.jpg'
  },
  {
    title: 'Salones VIP',
    description: 'Para esos momentos íntimos que merecen privacidad. Espacios exclusivos donde puedes conectar con tus seres más queridos.',
    features: [
      'Ambiente íntimo y privado',
      'Mobiliario de diseño exclusivo',
      'Tecnología integrada',
      'Atención personalizada'
    ],
    image: '/placeholders/gallery-5.jpg'
  },
  {
    title: 'Áreas de Comodidad',
    description: 'Pensamos en cada detalle. Espacios diseñados para que tus invitados se sientan como en casa durante toda la celebración.',
    features: [
      'Baños premium con amenidades',
      'Área familiar de descanso',
      'Guardarropa con servicio',
      'Estaciones de carga'
    ],
    image: '/placeholders/gallery-6.jpg'
  }
]

const amenities = [
  {
    title: 'Gastronomía Excepcional',
    description: 'Nuestros chefs crean menús que conquistan paladares y corazones',
    icon: 'utensils'
  },
  {
    title: 'Tecnología de Vanguardia',
    description: 'Sonido e iluminación que acompañan cada momento especial',
    icon: 'zap'
  },
  {
    title: 'Decoración Soñada',
    description: 'Transformamos espacios en escenarios de ensueño',
    icon: 'sparkles'
  },
  {
    title: 'Estacionamiento Seguro',
    description: 'Tranquilidad total con valet parking y seguridad 24/7',
    icon: 'car'
  },
  {
    title: 'Equipo Dedicado',
    description: 'Un equipo que vive tu evento como si fuera propio',
    icon: 'users'
  },
  {
    title: 'Coordinación Perfecta',
    description: 'Nos encargamos de todo para que tú solo disfrutes',
    icon: 'shield'
  }
]

export default function EspaciosPage() {
  return (
    <>
      <Header />

      <main>
        <Hero
          title="NUESTROS ESPACIOS"
          subtitle="Donde cada celebración encuentra su lugar perfecto"
          backgroundImage="/placeholders/gallery-3.jpg"
          showScrollIndicator={true}
        />

        {/* Main Content */}
        <div id="main-content" className="bg-dark-900 text-white">

          {/* Intro Section */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="section-title text-white mb-8">
                  Cada Rincón Cuenta una Historia
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed mb-12">
                  En Palacio 33 creemos que cada espacio tiene alma. Desde nuestros salones principales
                  hasta cada rincón especial, todo está pensado para que tu celebración sea única.
                  Aquí no solo rentas un lugar, encuentras el escenario perfecto para escribir
                  los capítulos más hermosos de tu historia.
                </p>
              </div>
            </div>
          </section>

          {/* Spaces Details */}
          {spaces.map((space, index) => (
            <section key={space.id} className={`py-20 lg:py-32 ${index % 2 === 1 ? 'bg-dark-800' : ''}`}>
              <div className="container-custom">
                <div className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>

                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <h3 className="section-title text-white mb-4">
                      {space.title}
                    </h3>
                    <p className="text-xl text-primary-400 font-light mb-6">
                      {space.subtitle}
                    </p>

                    {/* Capacity & Area */}
                    <div className="flex space-x-8 mb-8">
                      <div>
                        <div className="text-2xl font-bold text-primary-400">{space.capacity}</div>
                        <div className="text-sm text-gray-400 uppercase tracking-wider">Capacidad</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary-400">{space.area}</div>
                        <div className="text-sm text-gray-400 uppercase tracking-wider">Área Total</div>
                      </div>
                    </div>

                    <p className="text-gray-300 leading-relaxed mb-8">
                      {space.description}
                    </p>

                    {/* Features */}
                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-white mb-4">Características Principales:</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {space.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-primary-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Ideal For */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-4">Ideal Para:</h4>
                      <div className="flex flex-wrap gap-3">
                        {space.idealFor.map((item, itemIndex) => (
                          <span
                            key={itemIndex}
                            className="bg-primary-400/20 text-primary-400 px-4 py-2 rounded-full text-sm font-medium"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Image */}
                  <div className={`relative h-96 lg:h-[600px] rounded-lg overflow-hidden ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                    <img
                      src={space.image}
                      alt={space.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent" />
                  </div>
                </div>
              </div>
            </section>
          ))}

          {/* General Areas Section */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Cada Área con su Propósito
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Más allá de nuestros salones principales, cada espacio en Palacio 33 está diseñado
                  para complementar tu celebración y hacer que cada momento sea especial.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                {generalAreas.map((area, index) => (
                  <div key={index} className="bg-dark-800 rounded-lg overflow-hidden border border-primary-400/20">
                    <div className="relative h-64">
                      <img
                        src={area.image}
                        alt={area.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-800/80 to-transparent" />
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-serif font-semibold text-white mb-4">
                        {area.title}
                      </h3>
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        {area.description}
                      </p>
                      <ul className="space-y-3">
                        {area.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-primary-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Amenities Section */}
          <section className="py-20 lg:py-32 bg-dark-800">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Todo lo que Necesitas (y Más)
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  No es solo el espacio, es la experiencia completa. Cada servicio está pensado
                  para que tu único trabajo sea disfrutar de tu celebración.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {amenities.map((amenity, index) => (
                  <div key={index} className="text-center p-6">
                    <div className="mb-4 flex justify-center">
                      <Icon name={amenity.icon as any} size={48} className="text-primary-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {amenity.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {amenity.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Gallery Preview */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Déjate Inspirar
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Una imagen vale más que mil palabras. Descubre cómo otros han vivido
                  momentos únicos en nuestros espacios.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[4, 5, 6, 7].map((num) => (
                  <div key={num} className="relative group overflow-hidden rounded-lg">
                    <img
                      src={`/placeholders/gallery-${num}.jpg`}
                      alt={`Galería espacios ${num}`}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-dark-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white font-medium tracking-wider uppercase">
                        Ver más
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-12 space-y-6">
                <a href="/galeria" className="btn-primary">
                  Ver Galería Completa
                </a>

                <div className="mt-8">
                  <VirtualTour />
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 lg:py-32 bg-primary-400">
            <div className="container-custom text-center">
              <h2 className="section-title text-dark-900 mb-6">
                ¿Vienes a Conocernos?
              </h2>
              <p className="text-xl text-dark-800 mb-8 max-w-2xl mx-auto">
                Nada como ver y sentir el ambiente en persona. Te invitamos a recorrer
                nuestros espacios y imaginar tu celebración aquí.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contacto"
                  className="bg-dark-900 hover:bg-dark-800 text-white px-8 py-4 rounded-none tracking-wider uppercase font-medium transition-all duration-300 hover:scale-105"
                >
                  Agendar Visita
                </a>
                <a
                  href="/contacto"
                  className="border-2 border-dark-900 hover:bg-dark-900 text-dark-900 hover:text-white px-8 py-4 rounded-none tracking-wider uppercase font-medium transition-all duration-300"
                >
                  Llamar Ahora
                </a>
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />

      {/* Structured Data for Event Venues */}
      <Script
        id="event-venues-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "EventVenue",
                "name": "Gran Salón - Palacio 33",
                "description": "Salón principal con elegancia arquitectónica para eventos hasta 200 personas",
                "url": "https://palacio33.com/espacios#salon",
                "maximumAttendeeCapacity": 200,
                "floorSize": {
                  "@type": "QuantitativeValue",
                  "value": 350,
                  "unitCode": "MTK"
                },
                "isAccessibleForFree": false,
                "amenityFeature": [
                  {
                    "@type": "LocationFeatureSpecification",
                    "name": "Air Conditioning",
                    "value": true
                  },
                  {
                    "@type": "LocationFeatureSpecification",
                    "name": "Dance Floor",
                    "value": true
                  },
                  {
                    "@type": "LocationFeatureSpecification",
                    "name": "Stage",
                    "value": true
                  },
                  {
                    "@type": "LocationFeatureSpecification",
                    "name": "Professional Lighting",
                    "value": true
                  }
                ],
                "containedInPlace": {
                  "@type": "EventVenue",
                  "name": "Palacio 33",
                  "url": "https://palacio33.com"
                }
              },
              {
                "@type": "EventVenue",
                "name": "Terraza Sky - Palacio 33",
                "description": "Terraza al aire libre con vista panorámica para eventos bajo las estrellas",
                "url": "https://palacio33.com/espacios#terraza",
                "maximumAttendeeCapacity": 150,
                "floorSize": {
                  "@type": "QuantitativeValue",
                  "value": 400,
                  "unitCode": "MTK"
                },
                "isAccessibleForFree": false,
                "amenityFeature": [
                  {
                    "@type": "LocationFeatureSpecification",
                    "name": "Outdoor Space",
                    "value": true
                  },
                  {
                    "@type": "LocationFeatureSpecification",
                    "name": "Panoramic Views",
                    "value": true
                  },
                  {
                    "@type": "LocationFeatureSpecification",
                    "name": "Dance Floor",
                    "value": true
                  },
                  {
                    "@type": "LocationFeatureSpecification",
                    "name": "Garden Area",
                    "value": true
                  }
                ],
                "containedInPlace": {
                  "@type": "EventVenue",
                  "name": "Palacio 33",
                  "url": "https://palacio33.com"
                }
              }
            ]
          })
        }}
      />
    </>
  )
}