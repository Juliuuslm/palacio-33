import type { Metadata } from 'next'
import Header from '@/components/Header'
import Icon from '@/components/Icon'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'

export const metadata: Metadata = {
  title: 'Sobre Nosotros - La Historia detrás de Palacio 33 | Guadalajara',
  description: 'Conoce la historia, valores y equipo que hace especial a Palacio 33. Más de 15 años creando momentos inolvidables en el corazón de Guadalajara.',
  keywords: 'sobre nosotros Palacio 33, historia venue, equipo eventos, valores empresa, experiencia Guadalajara',
}

const values = [
  {
    icon: 'heart',
    title: 'Pasión Genuina',
    description: 'Vivimos cada evento como si fuera nuestro. Tu alegría es nuestro éxito y eso se nota en cada detalle que cuidamos.'
  },
  {
    icon: 'users',
    title: 'Confianza Total',
    description: 'Cuando nos eliges, no solo contratas un venue. Ganas un equipo que se preocupa de verdad por hacer realidad tu sueño.'
  },
  {
    icon: 'sparkles',
    title: 'Excelencia Natural',
    description: 'No hacemos las cosas bien por obligación, las hacemos bien porque no sabemos hacerlas de otra manera.'
  },
  {
    icon: 'star',
    title: 'Momentos Únicos',
    description: 'Cada celebración tiene su propia alma. Nosotros la descubrimos y la ayudamos a brillar en todo su esplendor.'
  }
]

const team = [
  {
    name: 'María Elena Vázquez',
    role: 'Directora General',
    description: 'Con más de 20 años en eventos, María Elena es el corazón que late detrás de cada celebración. Su ojo para los detalles y su calidez humana han convertido a Palacio 33 en un hogar para miles de familias.',
    image: '/placeholders/gallery-1.jpg'
  },
  {
    name: 'Chef Carlos Mendoza',
    role: 'Director Culinario',
    description: 'Carlos no solo cocina, crea experiencias que se quedan en el corazón. Su pasión por la gastronomía mexicana fusionada con técnicas internacionales hace que cada platillo cuente una historia.',
    image: '/placeholders/gallery-2.jpg'
  },
  {
    name: 'Andrea Flores',
    role: 'Coordinadora de Eventos',
    description: 'Andrea es esa persona que resuelve lo imposible con una sonrisa. Su energía contagiosa y su organización perfecta hacen que cada pareja se sienta cuidada desde el primer día.',
    image: '/placeholders/gallery-3.jpg'
  }
]

const milestones = [
  {
    year: '2008',
    title: 'Nace un Sueño',
    description: 'Todo comenzó con la visión de crear un espacio donde las familias pudieran celebrar sus momentos más preciados. Una casa que abrazara cada historia.'
  },
  {
    year: '2012',
    title: 'Crecemos Juntos',
    description: 'Expandimos nuestros espacios y servicios, siempre escuchando lo que nuestras familias necesitaban. Cada evento nos enseñaba algo nuevo.'
  },
  {
    year: '2016',
    title: 'Reconocimiento Especial',
    description: 'Fuimos reconocidos como uno de los venues más queridos de Guadalajara. Pero el verdadero premio siempre han sido sus sonrisas.'
  },
  {
    year: '2020',
    title: 'Reinventando la Magia',
    description: 'Los tiempos difíciles nos enseñaron a adaptarnos sin perder la esencia. Encontramos nuevas formas de hacer que cada momento fuera especial.'
  },
  {
    year: '2024',
    title: 'Palacio 33 Hoy',
    description: 'Más de 500 eventos después, seguimos con la misma ilusión del primer día. Cada historia nos recuerda por qué hacemos lo que hacemos.'
  }
]

export default function SobreNosotrosPage() {
  return (
    <>
      <Header />

      <main>
        <Hero
          title="NUESTRA HISTORIA"
          subtitle="Donde cada evento escribe un capítulo especial"
          backgroundImage="/placeholders/gallery-5.jpg"
          showScrollIndicator={true}
        />

        {/* Main Content */}
        <div id="main-content" className="bg-dark-900 text-white">

          {/* Our Story Section */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="section-title text-white mb-8">
                    Todo Comenzó con un Sueño
                  </h2>
                  <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                    <p>
                      En 2008, con más ilusión que experiencia, abrimos las puertas de lo que hoy
                      conoces como Palacio 33. Queríamos crear algo más que un lugar para eventos:
                      soñábamos con un hogar donde las familias pudieran celebrar sus momentos más importantes.
                    </p>
                    <p>
                      Más de 15 años después, hemos sido testigos de primeras comuniones que se
                      convierten en bodas, de quinceañeras que regresan a celebrar sus graduaciones,
                      de familias que eligen nuestro espacio generación tras generación.
                    </p>
                    <p>
                      Cada evento nos ha enseñado algo. Cada sonrisa nos ha recordado por qué
                      empezamos este viaje. No somos solo un venue, somos parte de las historias
                      más bonitas de Guadalajara.
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden">
                    <img
                      src="/placeholders/gallery-6.jpg"
                      alt="Historia de Palacio 33"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent" />
                  </div>
                  <div className="absolute -bottom-8 -left-8 bg-primary-400 text-dark-900 p-6 rounded-lg">
                    <div className="text-3xl font-bold">500+</div>
                    <div className="text-sm font-medium">Eventos Realizados</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="py-20 lg:py-32 bg-dark-800">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Lo que Nos Mueve Cada Día
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  No son solo palabras bonitas. Son los valores que respiramos cada mañana
                  cuando llegamos a trabajar y que llevamos en el corazón cada noche al regresar a casa.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {values.map((value, index) => (
                  <div key={index} className="text-center group">
                    <div className="mb-6 group-hover:scale-110 transition-transform duration-300 flex justify-center">
                      <Icon name={value.icon as any} size={56} className="text-primary-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-4">
                      {value.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Las Personas detrás de la Magia
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Conoce a las personas que hacen que cada evento sea especial. Cada uno con su
                  propia historia, pero todos unidos por la misma pasión: hacer que tu día sea perfecto.
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-12">
                {team.map((member, index) => (
                  <div key={index} className="text-center">
                    <div className="relative mb-6">
                      <div className="w-48 h-48 mx-auto rounded-full overflow-hidden">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <h3 className="text-2xl font-serif font-semibold text-white mb-2">
                      {member.name}
                    </h3>
                    <p className="text-primary-400 font-medium mb-4">
                      {member.role}
                    </p>
                    <p className="text-gray-300 leading-relaxed">
                      {member.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Timeline Section */}
          <section className="py-20 lg:py-32 bg-dark-800">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="section-title text-white mb-6">
                  Nuestro Viaje a Través del Tiempo
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Cada año ha traído nuevas historias, nuevos aprendizajes y nuevas razones
                  para seguir haciendo lo que amamos.
                </p>
              </div>

              <div className="max-w-4xl mx-auto">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start space-x-8 mb-12 last:mb-0 group">
                    <div className="flex-shrink-0 w-20 h-20 bg-primary-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-lg font-bold text-dark-900">{milestone.year}</span>
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="text-2xl font-serif font-semibold text-white mb-3">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed text-lg">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Mission Section */}
          <section className="py-20 lg:py-32">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="section-title text-white mb-8">
                  Por Qué Hacemos lo que Hacemos
                </h2>
                <div className="text-2xl text-gray-300 leading-relaxed mb-12 font-light">
                  <p className="mb-6">
                    &ldquo;Creemos que cada celebración merece ser tratada como única, porque lo es.
                    Cada pareja, cada familia, cada historia tiene algo especial que contar.&rdquo;
                  </p>
                  <p>
                    &ldquo;Nuestro trabajo no es solo organizar eventos. Es ser parte del momento
                    en que los sueños se hacen realidad.&rdquo;
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 text-center">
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
                    <div className="text-gray-300">Clientes Felices</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 lg:py-32 bg-primary-400">
            <div className="container-custom text-center">
              <h2 className="section-title text-dark-900 mb-6">
                ¿Quieres Ser Parte de Nuestra Historia?
              </h2>
              <p className="text-xl text-dark-800 mb-8 max-w-2xl mx-auto">
                Cada nuevo evento que celebramos es una nueva página en nuestra historia.
                Nos encantaría que la tuya fuera la siguiente.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contacto"
                  className="bg-dark-900 hover:bg-dark-800 text-white px-8 py-4 rounded-none tracking-wider uppercase font-medium transition-all duration-300 hover:scale-105"
                >
                  Platiquemos
                </a>
                <a
                  href="/galeria"
                  className="border-2 border-dark-900 hover:bg-dark-900 text-dark-900 hover:text-white px-8 py-4 rounded-none tracking-wider uppercase font-medium transition-all duration-300"
                >
                  Ver Nuestro Trabajo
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