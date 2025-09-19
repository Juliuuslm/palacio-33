import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import ContactForm from '@/components/ContactForm'
import WizardBudgetCalculator from '@/components/WizardBudgetCalculator'
import Icon from '@/components/Icon'

export const metadata: Metadata = {
  title: 'Contacto y Cotización | Planifica tu Evento',
  description: 'Contacta Palacio 33 para cotizar tu evento. Calculadora de presupuesto, formulario de contacto y atención personalizada. Llamadas y WhatsApp disponibles.',
  keywords: [
    'contacto Palacio 33',
    'cotización eventos Guadalajara',
    'calculadora presupuesto evento',
    'formulario contacto venue',
    'presupuesto bodas',
    'cotizar XV años',
    'precio eventos',
    'consulta venue'
  ],
  openGraph: {
    title: 'Contacto y Cotización | Planifica tu Evento | Palacio 33',
    description: 'Contacta Palacio 33 para cotizar tu evento. Calculadora de presupuesto en línea y atención personalizada.',
    images: [
      {
        url: '/placeholders/contact-hero.jpg',
        width: 1920,
        height: 1280,
        alt: 'Contacto Palacio 33 - Planifica tu evento especial',
      }
    ],
  },
  alternates: {
    canonical: '/contacto',
  },
}

const contactMethods = [
  {
    icon: 'phone',
    title: 'Llamada Inmediata',
    description: 'Asesoría personalizada sin compromiso. Resolvemos todas tus dudas en 15 minutos',
    contact: '+52 (33) 3333-3333',
    action: 'tel:+523333333333',
    schedule: 'Respuesta garantizada en el momento'
  },
  {
    icon: 'message',
    title: 'WhatsApp Directo',
    description: 'La forma más rápida de obtener precios, fechas disponibles y resolver dudas',
    contact: '+52 (33) XXXX-XXXX',
    action: '#',
    schedule: '24/7 - Respuesta en menos de 1 hora'
  },
  {
    icon: 'mail',
    title: 'Propuesta Escrita',
    description: 'Recibe cotización detallada con precios, servicios y disponibilidad',
    contact: 'hola@palacio33.com',
    action: 'mailto:hola@palacio33.com',
    schedule: 'Propuesta completa en 2 horas'
  }
]

const accessRoutes = [
  {
    from: 'Centro de Guadalajara',
    time: '15 minutos',
    description: 'Por Av. Vallarta hacia el poniente, luego Av. López Mateos Sur hasta llegar a casa.',
    distance: '12 km'
  },
  {
    from: 'Aeropuerto Internacional',
    time: '25 minutos',
    description: 'Toma la carretera a Guadalajara, Periférico Sur y después López Mateos Sur.',
    distance: '20 km'
  },
  {
    from: 'Zona Minerva',
    time: '10 minutos',
    description: 'Directo por Av. López Mateos Sur, pasando la Glorieta de los Niños Héroes.',
    distance: '8 km'
  },
  {
    from: 'Tlaquepaque',
    time: '12 minutos',
    description: 'Por Carretera a Chapala y después directo por López Mateos Sur.',
    distance: '10 km'
  }
]

const locationFacilities = [
  {
    icon: 'car',
    title: 'Estacionamiento Tranquilo',
    description: 'Espacio para 100 autos con iluminación y seguridad toda la noche'
  },
  {
    icon: 'crown',
    title: 'Valet Disponible',
    description: 'Para que tus invitados lleguen y se sientan como VIPs desde el primer momento'
  },
  {
    icon: 'bus',
    title: 'Transporte Público',
    description: 'Paradas cercanas y estación de tren ligero a pocos pasos'
  },
  {
    icon: 'accessibility',
    title: 'Para Todos',
    description: 'Acceso completo para personas con movilidad reducida'
  },
  {
    icon: 'shield',
    title: 'Zona Segura',
    description: 'En el corazón de una zona residencial con patrullaje constante'
  },
  {
    icon: 'hotel',
    title: 'Hoteles Cerca',
    description: 'Opciones de hospedaje para invitados de fuera a menos de 10 minutos'
  }
]

const faqItems = [
  {
    question: '¿Qué garantías ofrecen para mi evento?',
    answer: '100% de satisfacción garantizada o devolvemos tu dinero. Además, incluimos un coordinador personal que estará contigo desde la planificación hasta el último baile. En 15 años, jamás hemos cancelado un evento.'
  },
  {
    question: '¿Cuánto cuesta realmente mi evento?',
    answer: 'Desde $50,000 MXN para 50 invitados hasta $200,000 MXN para bodas de 200 personas. Todo incluido: espacio, mobiliario, iluminación, sonido, estacionamiento, seguridad y coordinación. Sin sorpresas ni costos ocultos.'
  },
  {
    question: '¿Puedo ver el espacio antes de decidir?',
    answer: 'Por supuesto, y es gratis. Agenda tu visita personal donde podrás recorrer ambos espacios, conocer a nuestro equipo y ver exactamente cómo se verá tu evento. La mayoría decide en la primera visita.'
  },
  {
    question: '¿Qué pasa si necesito cambiar la fecha?',
    answer: 'Entendemos que los planes cambian. Ofrecemos flexibilidad total hasta 60 días antes del evento sin penalizaciones. Tu tranquilidad es nuestra prioridad.'
  },
  {
    question: '¿Por qué elegir Palacio 33 sobre otros venues?',
    answer: '15+ años de experiencia, 1,200+ eventos exitosos, coordinación personalizada incluida, garantía del 100% y el único venue en Guadalajara con terraza panorámica Y gran salón en el mismo lugar. Además, incluimos estacionamiento para 100 autos.'
  }
]

export default function ContactoPage() {
  return (
    <>
      <Header />

      <main>
        <Hero
          title="RECIBE TU COTIZACIÓN EN 2 HORAS"
          subtitle="15+ años de experiencia. Más de 1,200 eventos exitosos. Tu celebración perfecta está a una llamada de distancia."
          backgroundImage="/placeholders/gallery-4.jpg"
          showScrollIndicator={true}
        />

        {/* Main Content */}
        <div id="main-content" className="bg-dark-900 text-white">

          {/* Contact Methods */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Tu Evento Perfecto Está a Una Llamada de Distancia
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  <strong>Respuesta garantizada en menos de 2 horas.</strong> Más de 1,200 familias han
                  confiado en nosotros para sus momentos más importantes. Elige cómo quieres que
                  empecemos a crear tu celebración soñada.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-16">
                {contactMethods.map((method, index) => (
                  <div key={index} className="text-center group">
                    <div className="bg-primary-400/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-400/30 transition-colors duration-300">
                      <Icon name={method.icon as any} size={32} className="text-primary-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {method.title}
                    </h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {method.description}
                    </p>
                    <a
                      href={method.action}
                      target={method.action.startsWith('http') ? '_blank' : undefined}
                      rel={method.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-primary-400 hover:text-primary-300 font-medium text-lg transition-colors duration-300"
                    >
                      {method.contact}
                    </a>
                    <p className="text-gray-400 text-sm mt-2">
                      {method.schedule}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary-400 mb-2">2 hrs</div>
                  <div className="text-gray-300 text-sm">Cotización Garantizada</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-400 mb-2">1,200+</div>
                  <div className="text-gray-300 text-sm">Eventos Exitosos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-400 mb-2">100%</div>
                  <div className="text-gray-300 text-sm">Satisfacción Garantizada</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-400 mb-2">15+</div>
                  <div className="text-gray-300 text-sm">Años Creando Sueños</div>
                </div>
              </div>
            </div>
          </section>

          {/* Budget Calculator */}
          <section id="budget-calculator" className="py-20 lg:py-32 bg-dark-800">
            <div className="container-custom">
              <WizardBudgetCalculator />
            </div>
          </section>

          {/* Contact Form */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Recibe Tu Propuesta Personalizada en 2 Horas
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  <strong>¡Sin compromiso y completamente gratis!</strong> Completa el formulario y recibe
                  una cotización detallada con precios reales, fechas disponibles y servicios incluidos.
                </p>
              </div>

              <ContactForm />
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Respuestas Honestas a Tus Dudas Más Importantes
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  <strong>Sin letra pequeña ni sorpresas.</strong> Estas son las preguntas que todas
                  las familias nos hacen antes de confiar en nosotros para su día más especial.
                </p>
              </div>

              <div className="max-w-4xl mx-auto space-y-6">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-dark-800 border border-primary-400/20 rounded-lg">
                    <details className="group">
                      <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                        <h3 className="text-lg font-semibold text-white group-hover:text-primary-400 transition-colors duration-300">
                          {item.question}
                        </h3>
                        <div className="flex-shrink-0 ml-4">
                          <div className="w-6 h-6 text-primary-400 group-open:rotate-45 transition-transform duration-300">
                            +
                          </div>
                        </div>
                      </summary>
                      <div className="px-6 pb-6">
                        <p className="text-gray-300 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </details>
                  </div>
                ))}
              </div>

              <div className="text-center mt-12">
                <p className="text-gray-300 mb-6">
                  <strong>¿Tienes una duda específica?</strong> Llámanos ahora y te respondemos en el momento.
                </p>
                <a href="tel:+523333333333" className="btn-primary">
                  Llamar Ahora: (33) 3333-3333
                </a>
              </div>
            </div>
          </section>

          {/* Location & Access Routes */}
          <section className="py-20 lg:py-32 bg-dark-800">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Cómo Llegar a Casa
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Estamos en el corazón de Guadalajara, fácil de encontrar desde cualquier punto de la ciudad.
                  Aquí te decimos cómo llegar sin complicaciones.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
                {/* Map Placeholder */}
                <div className="bg-dark-900 rounded-lg p-8 border border-primary-400/20">
                  <div className="aspect-square flex items-center justify-center text-center">
                    <div>
                      <div className="mb-4 flex justify-center">
                        <Icon name="map-pin" size={64} className="text-primary-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-4">Nuestra Ubicación</h3>
                      <div className="text-gray-300 mb-6 space-y-2">
                        <p>Av. López Mateos Sur 1234</p>
                        <p>Col. Jardines del Country</p>
                        <p>Guadalajara, Jalisco</p>
                      </div>
                      <button className="btn-primary text-sm">
                        Ver en Google Maps
                      </button>
                    </div>
                  </div>
                </div>

                {/* Access Routes */}
                <div>
                  <h3 className="text-2xl font-serif font-semibold text-white mb-8">
                    Rutas desde Diferentes Puntos
                  </h3>
                  <div className="space-y-6">
                    {accessRoutes.map((route, index) => (
                      <div key={index} className="bg-dark-900 p-6 rounded-lg border border-primary-400/20">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="text-lg font-semibold text-white">{route.from}</h4>
                          <div className="text-right">
                            <div className="text-primary-400 font-bold">{route.time}</div>
                            <div className="text-gray-400 text-sm">{route.distance}</div>
                          </div>
                        </div>
                        <p className="text-gray-300 leading-relaxed">
                          {route.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Location Facilities */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-serif font-semibold text-white mb-4">
                  Lo que Encontrarás al Llegar
                </h3>
                <p className="text-gray-300 max-w-2xl mx-auto">
                  Pensamos en cada detalle para que tu llegada y la de tus invitados sea cómoda y sin preocupaciones.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {locationFacilities.map((facility, index) => (
                  <div key={index} className="text-center p-6">
                    <div className="mb-4 flex justify-center">
                      <Icon name={facility.icon as any} size={48} className="text-primary-400" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-3">
                      {facility.title}
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Office Hours & Location */}
          <section className="py-20 lg:py-32 bg-dark-800">
            <div className="container-custom">
              <div className="grid lg:grid-cols-2 gap-16">

                {/* Office Hours */}
                <div>
                  <h2 className="section-title text-white mb-8">
                    Cuándo Estamos
                  </h2>
                  <div className="space-y-6">
                    <div className="flex justify-between items-center py-4 border-b border-primary-400/20">
                      <span className="text-lg text-white">Lunes - Viernes</span>
                      <span className="text-primary-400 font-medium">9:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center py-4 border-b border-primary-400/20">
                      <span className="text-lg text-white">Sábado</span>
                      <span className="text-primary-400 font-medium">10:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center py-4 border-b border-primary-400/20">
                      <span className="text-lg text-white">Domingo</span>
                      <span className="text-primary-400 font-medium">11:00 AM - 5:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center py-4">
                      <span className="text-lg text-white">Días Festivos</span>
                      <span className="text-primary-400 font-medium">Previa Cita</span>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-primary-400/20 rounded-lg border border-primary-400/40">
                    <h3 className="text-lg font-semibold text-white mb-3">
                      <Icon name="message" size={20} className="text-primary-400 inline mr-2" />WhatsApp Siempre Activo
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      ¿Se te ocurrió algo a medianoche? No te preocupes. Nuestro WhatsApp
                      está siempre disponible y te responderemos tan pronto como podamos.
                    </p>
                  </div>
                </div>

                {/* Quick Contact Card */}
                <div>
                  <h2 className="section-title text-white mb-8">
                    Datos de Contacto
                  </h2>

                  <div className="bg-dark-900 p-8 rounded-lg border border-primary-400/20">
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4">
                        <Icon name="map-pin" size={24} className="text-primary-400" />
                        <div>
                          <h4 className="text-white font-semibold">Dirección</h4>
                          <p className="text-gray-300">
                            Av. López Mateos Sur 1234<br />
                            Guadalajara, Jalisco
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <Icon name="phone" size={24} className="text-primary-400" />
                        <div>
                          <h4 className="text-white font-semibold">Teléfono</h4>
                          <a href="tel:+523333333333" className="text-primary-400 hover:text-primary-300">
                            +52 (33) 3333-3333
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <Icon name="mail" size={24} className="text-primary-400" />
                        <div>
                          <h4 className="text-white font-semibold">Email</h4>
                          <a href="mailto:hola@palacio33.com" className="text-primary-400 hover:text-primary-300">
                            hola@palacio33.com
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-primary-400/20">
                      <div className="flex space-x-4">
                        <a
                          href="/ubicacion"
                          className="flex-1 btn-secondary text-center"
                        >
                          Ver Ubicación
                        </a>
                        <a
                          href="https://wa.me/5233XXXXXXXX"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-none tracking-wider uppercase font-medium transition-all duration-300 text-center"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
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