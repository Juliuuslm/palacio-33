import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Footer from '@/components/Footer'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'
import { FadeIn, SlideIn, StaggerContainer, StaggerItem, PageTransition, HoverLift } from '@/components/AnimatedComponents'

export default function Home() {
  return (
    <PageTransition>
      <Header />
      <main>
        <Hero />

        {/* Main Content */}
        <div id="main-content" className="bg-dark-900 text-white">
          {/* Sección Creamos Escenarios Únicos */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <SlideIn direction="left">
                  <FadeIn delay={0.2}>
                    <h2 className="section-title text-white mb-8">
                      El Espacio Que Hará Realidad Tus Sueños
                    </h2>
                  </FadeIn>
                  <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                    <FadeIn delay={0.4}>
                      <p>
                        <strong>En 15 años, hemos creado más de 1,200 momentos perfectos.</strong> No solo te ofrecemos
                        espacios elegantes, te garantizamos una experiencia sin estrés donde cada detalle está
                        cuidado. Desde el primer &quot;sí acepto&quot; hasta el último baile, nosotros nos encargamos
                        de que tú solo disfrutes.
                      </p>
                    </FadeIn>
                    <StaggerContainer className="grid grid-cols-2 gap-4 mt-8">
                      <div className="space-y-2">
                        <StaggerItem><div className="text-primary-400">• Bodas</div></StaggerItem>
                        <StaggerItem><div className="text-primary-400">• XV Años</div></StaggerItem>
                        <StaggerItem><div className="text-primary-400">• Graduaciones</div></StaggerItem>
                      </div>
                      <div className="space-y-2">
                        <StaggerItem><div className="text-primary-400">• Aniversarios</div></StaggerItem>
                        <StaggerItem><div className="text-primary-400">• Bautizos</div></StaggerItem>
                        <StaggerItem><div className="text-primary-400">• Eventos Empresariales</div></StaggerItem>
                      </div>
                    </StaggerContainer>
                  </div>
                </SlideIn>
                <SlideIn direction="right" delay={0.3}>
                  <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden">
                    <img
                      src="/placeholders/gallery-1.jpg"
                      alt="Espacios únicos para eventos"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent" />
                  </div>
                </SlideIn>
              </div>
            </div>
          </section>

          {/* Sección Terraza Panorámica */}
          <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0">
              <img
                src="/placeholders/terrace.jpg"
                alt="Terraza Panorámica"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-dark-900/60" />
            </div>
            <div className="relative z-10 text-center text-white">
              <h2 className="section-title mb-8">Terraza Sky - Tu Ceremonia Bajo las Estrellas</h2>
              <p className="text-xl lg:text-2xl font-light mb-8 max-w-2xl mx-auto">
                <strong>150 invitados, vista panorámica, ambiente único.</strong><br />
                El lugar donde los &quot;sí acepto&quot; cobran magia y las celebraciones
                se vuelven inolvidables.
              </p>
              <HoverLift>
                <a href="/espacios" className="btn-secondary">Reservar Visita Gratuita</a>
              </HoverLift>
            </div>
          </section>

          {/* Sección Gran Salón */}
          <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0">
              <img
                src="/placeholders/salon.jpg"
                alt="Gran Salón"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-dark-900/60" />
            </div>
            <div className="relative z-10 text-center text-white">
              <h2 className="heading-xl mb-8">Gran Salón - Elegancia Garantizada</h2>
              <p className="body-xl mb-8 max-w-2xl mx-auto">
                <strong>200 invitados, clima controlado, lujo sin igual.</strong><br />
                Donde las bodas de ensueño y las celebraciones familiares
                encuentran su escenario perfecto.
              </p>
              <HoverLift>
                <a href="/espacios" className="btn-secondary">Ver Disponibilidad</a>
              </HoverLift>
            </div>
          </section>

          {/* Preview de Galería */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  1,200+ Momentos Perfectos Creados
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  <strong>Cada foto es un sueño cumplido.</strong> Descubre cómo hemos transformado
                  celebraciones ordinarias en experiencias extraordinarias que nuestros clientes
                  atesoran para siempre.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((num) => (
                  <div key={num} className="relative group overflow-hidden rounded-lg">
                    <img
                      src={`/placeholders/gallery-${num}.jpg`}
                      alt={`Galería imagen ${num}`}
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
              <div className="text-center mt-12">
                <HoverLift>
                  <a href="/galeria" className="btn-primary">Ver Cómo Será Tu Evento</a>
                </HoverLift>
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-20 lg:py-32 bg-dark-800">
            <div className="container-custom">
              <TestimonialsCarousel />
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </PageTransition>
  )
}