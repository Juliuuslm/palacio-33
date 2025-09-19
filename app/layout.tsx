import type { Metadata } from 'next'
import './globals.css'
import AnimationProvider from '@/components/AnimationProvider'
import QuickChatWidget from '@/components/QuickChatWidget'
import AnalyticsProvider from '@/components/AnalyticsProvider'
import SocialProof from '@/components/SocialProof'
import ConversionOptimizer from '@/components/ConversionOptimizer'
import FooterPromoBanner from '@/components/FooterPromoBanner'
import AdvancedTrackingInit from '@/components/AdvancedTrackingInit'

export const metadata: Metadata = {
  title: {
    default: 'Palacio 33 - Espacios para Eventos Especiales | Guadalajara',
    template: '%s | Palacio 33'
  },
  description: 'Venue elegante en Guadalajara para bodas, XV años, graduaciones y eventos empresariales. Dos espacios versátiles: Gran Salón y Terraza Sky. Cotiza tu evento especial.',
  keywords: [
    'venue Guadalajara',
    'salón eventos Guadalajara',
    'bodas Guadalajara',
    'XV años Guadalajara',
    'graduaciones venue',
    'eventos empresariales',
    'Palacio 33',
    'terraza eventos',
    'gran salón bodas',
    'espacios para eventos',
    'venue Jalisco',
    'celebraciones especiales'
  ],
  authors: [{ name: 'Palacio 33', url: 'https://palacio33.com' }],
  creator: 'Palacio 33',
  publisher: 'Palacio 33',
  category: 'eventos',
  classification: 'Event Venue',
  applicationName: 'Palacio 33',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://palacio33.com'),
  alternates: {
    canonical: '/',
    languages: {
      'es-MX': '/',
    },
  },
  verification: {
    google: 'google-site-verification-code',
    other: {
      me: ['https://palacio33.com', 'mailto:hola@palacio33.com']
    }
  },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: 'https://palacio33.com',
    siteName: 'Palacio 33',
    title: 'Palacio 33 - Espacios para Eventos Especiales | Guadalajara',
    description: 'Venue elegante para eventos especiales. Gran Salón y Terraza Sky para celebraciones memorables en Guadalajara.',
    images: [
      {
        url: '/placeholders/hero.jpg',
        width: 1920,
        height: 1280,
        alt: 'Palacio 33 - Espacios para eventos en Guadalajara',
        type: 'image/jpeg',
      },
      {
        url: '/placeholders/terrace.jpg',
        width: 1920,
        height: 1280,
        alt: 'Terraza Sky - Eventos bajo las estrellas',
        type: 'image/jpeg',
      },
      {
        url: '/placeholders/salon.jpg',
        width: 1920,
        height: 1280,
        alt: 'Gran Salón - Elegancia arquitectónica',
        type: 'image/jpeg',
      },
    ],
    emails: ['hola@palacio33.com'],
    phoneNumbers: ['+52-33-3333-3333'],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@palacio33',
    creator: '@palacio33',
    title: 'Palacio 33 - Espacios para Eventos Especiales | Guadalajara',
    description: 'Venue elegante para eventos especiales. Gran Salón y Terraza Sky para celebraciones memorables en Guadalajara.',
    images: [
      {
        url: '/placeholders/hero.jpg',
        alt: 'Palacio 33 - Espacios para eventos en Guadalajara',
      }
    ],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es-MX">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="/placeholders/hero.jpg" as="image" type="image/jpeg" />
        <link rel="preload" href="/placeholders/salon.jpg" as="image" type="image/jpeg" />
        <link rel="preload" href="/placeholders/terrace.jpg" as="image" type="image/jpeg" />
        <link rel="dns-prefetch" href="//unpkg.com" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["LocalBusiness", "EventVenue", "Place"],
              "name": "Palacio 33",
              "alternateName": "Palacio Treinta y Tres",
              "description": "Venue elegante para eventos especiales en Guadalajara. Ofrecemos Gran Salón y Terraza Sky para bodas, XV años, graduaciones y eventos empresariales.",
              "url": "https://palacio33.com",
              "logo": "https://palacio33.com/placeholders/logo.png",
              "telephone": "+52-33-3333-3333",
              "email": "hola@palacio33.com",
              "currenciesAccepted": "MXN",
              "paymentAccepted": "Cash, Credit Card, Bank Transfer",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Av. Principal 123",
                "addressLocality": "Guadalajara",
                "addressRegion": "Jalisco",
                "postalCode": "44100",
                "addressCountry": "MX"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 20.6596988,
                "longitude": -103.3496092
              },
              "openingHours": [
                "Mo-Su 09:00-22:00"
              ],
              "priceRange": "$$$",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.8",
                "reviewCount": "125",
                "bestRating": "5",
                "worstRating": "1"
              },
              "image": [
                "https://palacio33.com/placeholders/hero.jpg",
                "https://palacio33.com/placeholders/terrace.jpg",
                "https://palacio33.com/placeholders/salon.jpg"
              ],
              "amenityFeature": [
                {
                  "@type": "LocationFeatureSpecification",
                  "name": "Parking",
                  "value": true
                },
                {
                  "@type": "LocationFeatureSpecification",
                  "name": "Air Conditioning",
                  "value": true
                },
                {
                  "@type": "LocationFeatureSpecification",
                  "name": "Audio/Visual Equipment",
                  "value": true
                },
                {
                  "@type": "LocationFeatureSpecification",
                  "name": "Catering Service",
                  "value": true
                }
              ],
              "containsPlace": [
                {
                  "@type": "EventVenue",
                  "name": "Gran Salón",
                  "description": "Salón principal con elegancia arquitectónica para eventos hasta 300 personas",
                  "maximumAttendeeCapacity": 300
                },
                {
                  "@type": "EventVenue",
                  "name": "Terraza Sky",
                  "description": "Terraza al aire libre con vista panorámica para eventos bajo las estrellas",
                  "maximumAttendeeCapacity": 200
                }
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Servicios de Eventos",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Bodas",
                      "description": "Celebraciones de boda elegantes y memorables"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "XV Años",
                      "description": "Fiestas de quinceañera únicas y especiales"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Graduaciones",
                      "description": "Celebraciones de graduación para recordar"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Eventos Empresariales",
                      "description": "Espacios profesionales para eventos corporativos"
                    }
                  }
                ]
              },
              "sameAs": [
                "https://www.facebook.com/palacio33",
                "https://www.instagram.com/palacio33",
                "https://wa.me/523333333333"
              ]
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <AnalyticsProvider>
          <AnimationProvider>
            <AdvancedTrackingInit />
            {children}
            <QuickChatWidget />
            <SocialProof />
            <ConversionOptimizer />
            <FooterPromoBanner />
          </AnimationProvider>
        </AnalyticsProvider>
      </body>
    </html>
  )
}