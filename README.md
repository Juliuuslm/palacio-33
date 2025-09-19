# Palacio 33 - Venue de Lujo

Sitio web completo para Palacio 33, un venue de lujo especializado en eventos sociales y corporativos en Guadalajara, México.

## 🚀 Características Principales

- **Next.js 14** con App Router y TypeScript
- **Tailwind CSS** con diseño mobile-first y responsivo
- **React Hook Form + Zod** para validación de formularios
- **Galería interactiva** con lightbox funcional
- **SEO optimizado** con metadata completa y JSON-LD
- **Formulario de contacto** con almacenamiento en localStorage
- **Navegación responsiva** con menú hamburger
- **Animaciones suaves** y efectos visuales

## 📱 Páginas Incluidas

- **Inicio** - Hero principal con secciones destacadas
- **Planning** - Servicios de planificación de eventos
- **Espacios para Eventos** - Terraza Panorámica y Gran Salón
- **Áreas Generales** - Instalaciones y servicios
- **Galería** - Galería fotográfica con lightbox
- **Ubicación** - Información de contacto y ubicación
- **Contacto** - Formulario completo con validación

## 🎨 Diseño y UX

- **Paleta de colores** elegante (dorado, negro, grises)
- **Tipografía** combinada: Playfair Display (títulos) + Inter (cuerpo)
- **Imágenes placeholder** SVG para facilitar reemplazo
- **Efectos visuales**: parallax, hover, animaciones CSS
- **Accesibilidad** completa con ARIA labels y navegación por teclado

## 🛠️ Instalación y Configuración

### Requisitos Previos

- Node.js 18+
- npm o pnpm

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd benavento

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Abrir en el navegador
# http://localhost:3000
```

### Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo

# Producción
npm run build        # Construir para producción
npm run start        # Iniciar servidor de producción

# Desarrollo
npm run lint         # Linting con ESLint
```

## 📁 Estructura del Proyecto

```
/
├── app/                    # App Router de Next.js 14
│   ├── layout.tsx         # Layout global con metadata
│   ├── page.tsx           # Página principal
│   ├── planning/          # Página de Planning
│   ├── espacios/          # Página de Espacios
│   ├── areas/             # Página de Áreas Generales
│   ├── galeria/           # Página de Galería
│   ├── ubicacion/         # Página de Ubicación
│   └── contacto/          # Página de Contacto
├── components/            # Componentes React reutilizables
│   ├── Header.tsx         # Navegación principal
│   ├── Hero.tsx           # Componente hero reutilizable
│   ├── Footer.tsx         # Footer con enlaces y redes sociales
│   ├── Gallery.tsx        # Galería con lightbox
│   └── ContactForm.tsx    # Formulario de contacto
├── lib/                   # Utilidades y configuración
│   ├── validations.ts     # Esquemas de validación Zod
│   └── localStorage.ts    # Funciones para localStorage
├── public/placeholders/   # Imágenes placeholder SVG
└── styles/               # Estilos globales y Tailwind
```

## 🖼️ Reemplazo de Imágenes

Todas las imágenes son placeholders SVG ubicados en `/public/placeholders/`:

### Imágenes Principales
- `hero.svg` - Imagen principal del hero (1920×1280)
- `terrace.svg` - Terraza Panorámica (1600×900)
- `salon.svg` - Gran Salón (1600×900)
- `logo.svg` - Logo de Palacio 33 (200×80)

### Galería
- `gallery-1.svg` a `gallery-8.svg` - Imágenes de galería (800×600)

### Reemplazar Placeholders

1. **Reemplaza los archivos SVG** por imágenes reales en formato JPG/WebP
2. **Mantén las dimensiones** recomendadas para mejor rendimiento
3. **Actualiza las referencias** en los componentes si cambias nombres
4. **Optimiza las imágenes** para web antes de subir

## 📝 Formulario de Contacto

### Funcionalidades

- **Validación completa** con Zod y React Hook Form
- **Campos incluidos**: nombre, email, teléfono, tipo de evento, fecha, invitados, mensaje
- **Almacenamiento local** en `localStorage` con clave `benavento_submissions_v1`
- **Exportación JSON** de todas las consultas guardadas
- **Mensajes de éxito** y manejo de errores

### Estructura de Datos

```typescript
interface ContactSubmission {
  nombre: string
  email: string
  tel?: string
  tipoEvento: string
  fecha?: string
  invitados?: string
  mensaje?: string
  createdAt: string
}
```

### Acceso a Datos

```javascript
// En la consola del navegador
localStorage.getItem('benavento_submissions_v1')

// O usar el botón "Exportar JSON" en el formulario
```

## 🔍 SEO y Metadata

### Características SEO

- **Metadata completa** en cada página
- **Open Graph** y Twitter Cards
- **JSON-LD structured data** para LocalBusiness
- **Sitemap automático** generado por Next.js
- **Robots.txt** configurado
- **URLs semánticas** y amigables

### Schema.org

El sitio incluye datos estructurados JSON-LD para:
- LocalBusiness
- EventVenue
- Información de contacto
- Horarios de operación
- Ubicación geográfica

## 🎯 Performance y Optimización

### Optimizaciones Incluidas

- **Imágenes optimizadas** con next/image
- **Lazy loading** automático
- **Code splitting** por rutas
- **CSS minificado** con Tailwind
- **Bundle size optimization**
- **Preload de fuentes críticas**

### Métricas de Performance

- **LCP**: Optimizado con priority images
- **FID**: Componentes ligeros y defer
- **CLS**: Dimensiones fijas para imágenes
- **First Load JS**: ~87kB (compartido)

## 🌐 Navegación y Accesibilidad

### Características de Accesibilidad

- **ARIA labels** completos
- **Navegación por teclado** funcional
- **Focus management** en modales
- **Semantic HTML** estructurado
- **Contraste** optimizado para legibilidad
- **Screen reader** compatible

### Navegación

- **Menú responsive** con hamburger en mobile
- **Scroll smooth** entre secciones
- **Active states** y hover effects
- **Breadcrumbs** implícitos en la estructura

## 🎨 Personalización de Estilos

### Paleta de Colores (Tailwind)

```typescript
// tailwind.config.ts
colors: {
  primary: {
    50: '#faf8f3',
    400: '#c9a97c', // Dorado principal
    500: '#b8915c',
  },
  dark: {
    900: '#0b0a08', // Negro principal
    800: '#120f0d', // Marrón oscuro
  }
}
```

### Componentes Personalizados

```css
/* globals.css */
.hero-title { /* Títulos principales */ }
.section-title { /* Títulos de sección */ }
.btn-primary { /* Botón principal */ }
.btn-secondary { /* Botón secundario */ }
```

## 📱 Responsive Design

### Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px - 1280px
- **Large**: > 1280px

### Pruebas Responsivas

```bash
# Probar en diferentes viewports
npm run dev

# Usar las herramientas de desarrollo del navegador
# Probar en: iPhone, iPad, Desktop
```

## 🔧 Solución de Problemas

### Problemas Comunes

**Error de build con `document is not defined`**
- Solución: Usar `useEffect` en lugar de ejecutar código del lado del cliente durante SSR

**Imágenes no se muestran**
- Verificar que las rutas en `/public/placeholders/` sean correctas
- Confirmar que los nombres de archivo coincidan

**Formulario no guarda datos**
- Verificar que localStorage esté habilitado en el navegador
- Revisar la consola para errores de JavaScript

**Estilos no se aplican**
- Ejecutar `npm run build` para regenerar CSS
- Verificar que las clases de Tailwind existan

## 📞 Soporte y Contacto

Para problemas técnicos o personalización del sitio:

- **Documentación**: Este README
- **Issues**: Crear issue en el repositorio
- **Email**: Contactar al desarrollador

## 📄 Licencia

Este proyecto es propiedad de Palacio 33. Todos los derechos reservados.

---

**Desarrollado con ❤️ usando Next.js 14, TypeScript y Tailwind CSS**

🤖 Generated with [Claude Code](https://claude.ai/code)

Co-Authored-By: Claude <noreply@anthropic.com>