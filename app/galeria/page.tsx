import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Gallery from '@/components/Gallery'

export const metadata: Metadata = {
  title: 'Galería - Fotos de Eventos y Espacios | Palacio 33',
  description: 'Explora nuestra galería fotográfica con eventos reales, espacios únicos y momentos especiales celebrados en Palacio 33. Inspiración para tu evento perfecto.',
  keywords: 'galería fotos, eventos bodas, espacios venue, fotografías Guadalajara, inspiración eventos',
}

const galleryItems = [
  // Bodas
  {
    id: '1',
    src: '/placeholders/gallery-1.jpg',
    alt: 'Ceremonia de boda en jardín',
    category: 'Bodas',
    title: 'Ceremonia en Jardín'
  },
  {
    id: '2',
    src: '/placeholders/gallery-2.jpg',
    alt: 'Recepción de boda en gran salón',
    category: 'Bodas',
    title: 'Recepción Elegante'
  },
  {
    id: '3',
    src: '/placeholders/gallery-3.jpg',
    alt: 'Mesa principal de bodas',
    category: 'Bodas',
    title: 'Mesa Principal'
  },

  // XV Años
  {
    id: '4',
    src: '/placeholders/gallery-4.jpg',
    alt: 'Celebración de XV años en terraza',
    category: 'XV Años',
    title: 'Fiesta en Terraza'
  },
  {
    id: '5',
    src: '/placeholders/gallery-5.jpg',
    alt: 'Decoración de XV años',
    category: 'XV Años',
    title: 'Decoración Especial'
  },

  // Corporativos
  {
    id: '6',
    src: '/placeholders/gallery-6.jpg',
    alt: 'Evento corporativo en salón',
    category: 'Corporativos',
    title: 'Evento Empresarial'
  },
  {
    id: '7',
    src: '/placeholders/gallery-7.jpg',
    alt: 'Cóctel corporativo',
    category: 'Corporativos',
    title: 'Cóctel de Empresa'
  },

  // Espacios
  {
    id: '8',
    src: '/placeholders/gallery-8.jpg',
    alt: 'Vista panorámica de terraza',
    category: 'Espacios',
    title: 'Terraza Panorámica'
  },
  {
    id: '9',
    src: '/placeholders/salon.jpg',
    alt: 'Gran salón principal',
    category: 'Espacios',
    title: 'Gran Salón'
  },
  {
    id: '10',
    src: '/placeholders/terrace.jpg',
    alt: 'Vista de terraza nocturna',
    category: 'Espacios',
    title: 'Vista Nocturna'
  }
]

const stats = [
  { number: '500+', label: 'Eventos Realizados' },
  { number: '15+', label: 'Años de Experiencia' },
  { number: '98%', label: 'Satisfacción Cliente' },
  { number: '50+', label: 'Fotógrafos Recomendados' }
]

export default function GaleriaPage() {
  return (
    <>
      <Header />

      <main>
        <Hero
          title="MOMENTOS QUE INSPIRAN"
          subtitle="Cada imagen cuenta una historia de felicidad"
          backgroundImage="/placeholders/gallery-1.jpg"
          showScrollIndicator={true}
        />

        {/* Main Content */}
        <div id="main-content" className="bg-dark-900 text-white">

          {/* Intro Section */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="section-title text-white mb-8">
                  Historias Reales, Emociones Auténticas
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed mb-12">
                  Cada fotografía es un recuerdo que alguien atesora. Estas imágenes no son solo
                  poses perfectas, son momentos reales de felicidad que hemos tenido el honor
                  de acompañar. Déjate inspirar por las historias que otros han vivido aquí.
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">
                        {stat.number}
                      </div>
                      <div className="text-gray-300 text-sm uppercase tracking-wider">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-lg text-gray-400">
                  Haz clic en cualquier imagen para vivir esos momentos más de cerca
                </p>
              </div>
            </div>
          </section>

          {/* Gallery Section */}
          <section className="py-20 lg:py-32 bg-dark-800">
            <div className="container-custom">
              <Gallery items={galleryItems} columns={3} />
            </div>
          </section>

          {/* Photography Tips Section */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="section-title text-white mb-6">
                    Secretos para Fotos Perfectas
                  </h2>
                  <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                    Años de experiencia nos han enseñado los mejores trucos para que tus fotos
                    sean simplemente perfectas. Aquí te compartimos nuestros secretos.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="bg-dark-800 p-8 rounded-lg border border-primary-400/20">
                    <div className="text-4xl mb-4">📸</div>
                    <h3 className="text-xl font-semibold text-white mb-4">La Hora Mágica</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Cuando el sol comienza a ocultarse, nuestra terraza se transforma en algo mágico.
                      Esa luz dorada del atardecer hará que cada foto sea una obra de arte.
                    </p>
                  </div>

                  <div className="bg-dark-800 p-8 rounded-lg border border-primary-400/20">
                    <div className="text-4xl mb-4">💡</div>
                    <h3 className="text-xl font-semibold text-white mb-4">Luz que Abraza</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Nuestro Gran Salón tiene iluminación que se adapta a tu celebración.
                      Ya sea una cena íntima o una gran fiesta, siempre tendrás la luz perfecta para cada momento.
                    </p>
                  </div>

                  <div className="bg-dark-800 p-8 rounded-lg border border-primary-400/20">
                    <div className="text-4xl mb-4">🌿</div>
                    <h3 className="text-xl font-semibold text-white mb-4">Rincones de Ensueño</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Cada rincón de nuestros jardines tiene su propia personalidad. Desde
                      ceremonias románticas hasta fotos familiares llenas de risa, la naturaleza será tu mejor aliada.
                    </p>
                  </div>

                  <div className="bg-dark-800 p-8 rounded-lg border border-primary-400/20">
                    <div className="text-4xl mb-4">🎭</div>
                    <h3 className="text-xl font-semibold text-white mb-4">Momentos Espontáneos</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Los mejores recuerdos surgen de momentos naturales. Nuestros espacios están
                      diseñados para crear ambientes que fomentan interacciones auténticas.
                    </p>
                  </div>

                  <div className="bg-dark-800 p-8 rounded-lg border border-primary-400/20">
                    <div className="text-4xl mb-4">👥</div>
                    <h3 className="text-xl font-semibold text-white mb-4">Fotos Grupales</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Nuestro lobby y áreas exteriores proporcionan el espacio perfecto para
                      fotografías grupales sin restricciones de espacio o iluminación.
                    </p>
                  </div>

                  <div className="bg-dark-800 p-8 rounded-lg border border-primary-400/20">
                    <div className="text-4xl mb-4">✨</div>
                    <h3 className="text-xl font-semibold text-white mb-4">Detalles Únicos</h3>
                    <p className="text-gray-300 leading-relaxed">
                      La arquitectura y decoración de Palacio 33 ofrecen innumerables oportunidades
                      para capturar detalles únicos que harán especiales tus fotografías.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Photographers Network */}
          <section className="py-20 lg:py-32 bg-dark-800">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="section-title text-white mb-8">
                  Fotógrafos que Conocen Cada Rincón
                </h2>
                <p className="text-xl text-gray-300 mb-12 leading-relaxed">
                  Hemos construido una familia de fotógrafos que conocen Palacio 33 como la palma
                  de su mano. Saben exactamente dónde capturar esa sonrisa perfecta y cómo hacer
                  que cada momento se vea aún mejor de lo que lo viviste.
                </p>

                <div className="grid md:grid-cols-3 gap-8 mb-12">
                  <div className="text-center">
                    <div className="text-5xl mb-4">📷</div>
                    <h3 className="text-lg font-semibold text-white mb-2">Fotógrafos Especializados</h3>
                    <p className="text-gray-300 text-sm">Expertos en eventos sociales y corporativos</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl mb-4">🎬</div>
                    <h3 className="text-lg font-semibold text-white mb-2">Video Profesional</h3>
                    <p className="text-gray-300 text-sm">Cineastas especializados en eventos</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl mb-4">🎨</div>
                    <h3 className="text-lg font-semibold text-white mb-2">Edición de Lujo</h3>
                    <p className="text-gray-300 text-sm">Post-producción de calidad premium</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/contacto"
                    className="btn-primary"
                  >
                    Solicitar Recomendaciones
                  </a>
                  <a
                    href="/planning"
                    className="btn-secondary"
                  >
                    Conocer Planning Integral
                  </a>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  )
}