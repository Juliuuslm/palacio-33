import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'

export const metadata: Metadata = {
  title: 'Planning & Servicios - Tu Equipo de Sueños | Palacio 33',
  description: 'Nuestro equipo de planners se encarga de cada detalle para que tú solo disfrutes. Planning integral con corazón humano para hacer realidad tu celebración perfecta.',
  keywords: 'planning eventos, organización bodas, wedding planner Guadalajara, coordinación eventos, servicios integrales',
}

const planningServices = [
  {
    title: 'Planning de Corazón',
    description: 'Desde la primera lluvia de ideas hasta el último baile, estamos contigo en cada paso. Tu evento es nuestro bebé.',
    features: ['Cuidamos cada detalle', 'Conocemos a los mejores proveedores', 'Timeline que fluye como magia', 'Estamos ahí el día D']
  },
  {
    title: 'Asesoría que Entiende',
    description: 'No solo te damos opciones, te ayudamos a encontrar TU estilo. Cada pareja es única y así tratamos su celebración.',
    features: ['Primera plática sin costo', 'Propuesta hecha a tu medida', 'Conectamos con proveedores perfectos', 'Te acompañamos siempre']
  },
  {
    title: 'El Día de Tu Vida',
    description: 'Mientras tú vives cada momento, nosotros nos aseguramos de que todo sea perfecto. Tu única tarea es disfrutar.',
    features: ['Coordinamos todo por ti', 'Resolvemos sin que te enteres', 'El montaje perfecto', 'Cuidamos a tus invitados']
  }
]

const processSteps = [
  {
    step: '01',
    title: 'Nos Conocemos',
    description: 'Tomamos un café y nos cuentas todo sobre tu sueño. Queremos conocerte, entender tu historia y saber qué te hace feliz.'
  },
  {
    step: '02',
    title: 'Creamos Tu Propuesta',
    description: 'Con todo lo que nos platicaste, diseñamos una propuesta que grite "¡Eso es exactamente lo que quería!"'
  },
  {
    step: '03',
    title: 'Planeamos Juntos',
    description: 'Aquí viene la parte divertida. Elegimos cada detalle, desde la música hasta el color de las servilletas. Todo tiene que ser perfecto.'
  },
  {
    step: '04',
    title: 'Cuidamos Todo',
    description: 'Mientras tú disfrutas el proceso de preparación, nosotros coordinamos con proveedores y vigilamos que todo marche sobre rieles.'
  },
  {
    step: '05',
    title: 'Tu Día Perfecto',
    description: 'Llegó el gran día. Tú solo disfruta cada segundo mientras nosotros hacemos que todo fluya como en tus sueños.'
  }
]

export default function PlanningPage() {
  return (
    <>
      <Header />

      <main>
        <Hero
          title="PLANNING CON CORAZÓN"
          subtitle="Cuidamos cada detalle para que tú solo disfrutes"
          backgroundImage="/placeholders/gallery-2.jpg"
          showScrollIndicator={true}
        />

        {/* Main Content */}
        <div id="main-content" className="bg-dark-900 text-white">

          {/* Intro Section */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="section-title text-white mb-8">
                  Tu Sueño es Nuestro Proyecto
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed mb-12">
                  No somos solo organizadores, somos los guardianes de tu felicidad. Cada evento
                  que planeamos lleva un poquito de nuestro corazón, porque sabemos que para ti
                  no es solo una fiesta, es EL día. Y eso nos inspira a dar lo mejor cada vez.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-4xl font-bold text-primary-400 mb-2">15+</div>
                    <div className="text-gray-300">Años de Experiencia</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary-400 mb-2">500+</div>
                    <div className="text-gray-300">Eventos Realizados</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary-400 mb-2">98%</div>
                    <div className="text-gray-300">Satisfacción de Clientes</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="py-20 lg:py-32 bg-dark-800">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Cómo Te Cuidamos
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  No tenemos paquetes rígidos porque sabemos que cada historia es diferente.
                  Adaptamos nuestros servicios a lo que tú necesitas y soñaste.
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {planningServices.map((service, index) => (
                  <div key={index} className="bg-dark-900 p-8 rounded-lg border border-primary-400/20">
                    <h3 className="text-2xl font-serif font-semibold text-white mb-4">
                      {service.title}
                    </h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-primary-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Process Section */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Cómo Funciona la Magia
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Cada gran evento empieza con una buena conversación. Aquí te contamos
                  cómo transformamos esa primera charla en el día de tus sueños.
                </p>
              </div>

              <div className="max-w-4xl mx-auto">
                {processSteps.map((step, index) => (
                  <div key={index} className="flex items-start space-x-8 mb-12 last:mb-0">
                    <div className="flex-shrink-0 w-20 h-20 bg-primary-400 rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-dark-900">{step.step}</span>
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="text-2xl font-serif font-semibold text-white mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed text-lg">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 lg:py-32 bg-primary-400">
            <div className="container-custom text-center">
              <h2 className="section-title text-dark-900 mb-6">
                ¿Empezamos a Soñar Juntos?
              </h2>
              <p className="text-xl text-dark-800 mb-8 max-w-2xl mx-auto">
                El primer paso es una conversación sin compromiso. Nos encanta escuchar
                historias de amor y planes de celebración. ¿Cuándo nos tomamos ese café?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contacto"
                  className="bg-dark-900 hover:bg-dark-800 text-white px-8 py-4 rounded-none tracking-wider uppercase font-medium transition-all duration-300 hover:scale-105"
                >
                  Contactar Ahora
                </a>
                <a
                  href="tel:+523333333333"
                  className="border-2 border-dark-900 hover:bg-dark-900 text-dark-900 hover:text-white px-8 py-4 rounded-none tracking-wider uppercase font-medium transition-all duration-300"
                >
                  Llamar Directamente
                </a>
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  )
}