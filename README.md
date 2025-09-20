# 🏨 Hotel X - Landing de Ofertas con IA

Una aplicación SPA moderna para un hotel con ofertas exclusivas, integración de IA para análisis de sentimiento y diseño responsive.

## 📋 Descripción del Proyecto

**Hotel X** es una aplicación web desarrollada como proyecto final que cumple con todos los requisitos de un SPA ligera con funcionalidades de IA. La aplicación presenta un landing de hotel con ofertas especiales, sistema de reservas, catálogo de habitaciones y análisis de sentimiento en reseñas utilizando inteligencia artificial.

## 🎯 Tema Elegido

**Landing de Hotel con Ofertas Exclusivas**

- Presentación atractiva de ofertas especiales
- Sistema de reservas interactivo
- Catálogo de habitaciones con filtros
- Análisis de sentimiento en reseñas con IA
- Diseño moderno y responsive

## 🛠️ Tecnologías Utilizadas

### Frontend

- **Vite** - Build tool y servidor de desarrollo
- **HTML5** - Estructura semántica
- **CSS3** - Estilos personalizados
- **Tailwind CSS** - Framework de utilidades CSS
- **JavaScript ES6+** - Lógica de la aplicación
- **Fetch API** - Consumo de APIs externas

### Inteligencia Artificial

- **TensorFlow.js** - Framework de ML en el navegador
- **Análisis de Sentimiento** - Clasificación de texto en tiempo real
- **Procesamiento de Lenguaje Natural** - Análisis de reseñas

### Herramientas de Desarrollo

- **PostCSS** - Procesamiento de CSS
- **Autoprefixer** - Compatibilidad de navegadores
- **ESLint** - Linting de código

## 🚀 Características Principales

### 1. Arquitectura SPA

- ✅ **Vite** como build tool
- ✅ **Estructura modular** de componentes
- ✅ **4 páginas/rutas**: Inicio, Ofertas, Habitaciones, Reseñas
- ✅ **Navegación sin recarga** de página

### 2. Diseño Responsive

- ✅ **HTML5 semántico** con estructura accesible
- ✅ **Tailwind CSS** para diseño responsive
- ✅ **Mobile-first** approach
- ✅ **Componentes reutilizables**

### 3. Funcionalidades JavaScript

- ✅ **Buscador interactivo** con filtros
- ✅ **Filtros dinámicos** para ofertas y habitaciones
- ✅ **Menú móvil** responsive
- ✅ **Formularios validados** con JavaScript
- ✅ **Modales** para reservas
- ✅ **Animaciones** y transiciones suaves

### 4. Consumo de APIs Externas

- ✅ **API de ubicaciones** para búsquedas
- ✅ **API de clima** para información meteorológica
- ✅ **API de atracciones** cercanas
- ✅ **API de disponibilidad** de habitaciones
- ✅ **Manejo de errores** y estados de carga

### 5. Integración de IA

- ✅ **TensorFlow.js** para análisis de sentimiento
- ✅ **Clasificación automática** de reseñas (positivo/negativo/neutral)
- ✅ **Análisis en tiempo real** de texto
- ✅ **Estadísticas de sentimiento** agregadas
- ✅ **Interfaz intuitiva** para análisis

## 📁 Estructura del Proyecto

```
hotel-x-spa/
├── public/
│   └── hotel-icon.svg
├── src/
│   ├── components/
│   │   ├── sections/
│   │   │   ├── HeroSection.js
│   │   │   ├── FeaturesSection.js
│   │   │   ├── OffersPreviewSection.js
│   │   │   └── TestimonialsSection.js
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── OffersFilter.js
│   │   ├── OffersGrid.js
│   │   ├── RoomsFilter.js
│   │   ├── RoomsGrid.js
│   │   ├── ReviewsHeader.js
│   │   ├── SentimentAnalyzer.js
│   │   └── ReviewsGrid.js
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── OffersPage.js
│   │   ├── RoomsPage.js
│   │   └── ReviewsPage.js
│   ├── router/
│   │   └── Router.js
│   ├── services/
│   │   ├── ApiService.js
│   │   └── SentimentService.js
│   ├── App.js
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── vercel.json
├── netlify.toml
└── README.md
```

## 🚀 Cómo Ejecutar el Proyecto

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

1. **Clonar el repositorio**

   ```bash
   git clone https://github.com/tu-usuario/hotel-x-spa.git
   cd hotel-x-spa
   ```

2. **Instalar dependencias**

   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**

   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

### Build para Producción

```bash
npm run build
```

### Preview del Build

```bash
npm run preview
```

## 🌐 Despliegue

### Vercel

1. Conectar repositorio a Vercel
2. Configuración automática con `vercel.json`
3. Deploy automático en cada push

### Netlify

1. Conectar repositorio a Netlify
2. Configuración automática con `netlify.toml`
3. Deploy automático en cada push

## 🎨 Características de Diseño

### Paleta de Colores

- **Hotel Gold**: #D4AF37 (Acentos y CTAs)
- **Hotel Blue**: #1E3A8A (Elementos principales)
- **Hotel Gray**: #6B7280 (Texto secundario)

### Tipografía

- **Fuente Principal**: Inter (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700

### Componentes Reutilizables

- Botones con estados hover y focus
- Cards con sombras y animaciones
- Formularios con validación
- Modales responsivos
- Filtros interactivos

## 🤖 Funcionalidades de IA

### Análisis de Sentimiento

- **Clasificación automática** de reseñas
- **Vocabulario en español** optimizado
- **Confianza del análisis** calculada
- **Estadísticas agregadas** de sentimiento
- **Interfaz visual** intuitiva

### Implementación Técnica

- **TensorFlow.js** para ML en el navegador
- **Procesamiento de texto** en tiempo real
- **Algoritmos de clasificación** personalizados
- **Manejo de errores** robusto

## 📱 Responsive Design

### Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Características Mobile

- Menú hamburguesa
- Cards apiladas
- Formularios optimizados
- Touch-friendly buttons

## 🔧 Funcionalidades Técnicas

### Router SPA

- Navegación sin recarga
- Historial del navegador
- Estados de página persistentes
- Inicialización de scripts por página

### Gestión de Estado

- Estado local por componente
- Persistencia en localStorage
- Sincronización entre páginas

### Optimización

- Lazy loading de componentes
- Minificación de CSS/JS
- Compresión de assets
- Caching estratégico

## 🧪 Testing y Calidad

### Buenas Prácticas Implementadas

- **Código limpio** y comentado
- **Estructura modular** de componentes
- **Manejo de errores** consistente
- **Validación de formularios**
- **Accesibilidad** básica

### Performance

- **Carga rápida** con Vite
- **Imágenes optimizadas**
- **CSS purgado** con Tailwind
- **JavaScript minificado**

## 📊 Métricas del Proyecto

- **Líneas de código**: ~2,500
- **Componentes**: 15+
- **Páginas**: 4
- **Servicios**: 2
- **APIs integradas**: 5
- **Funcionalidades de IA**: 1

## 🎯 Cumplimiento de Requisitos

### ✅ Arquitectura y SPA

- [x] Vite implementado
- [x] Estructura modular
- [x] 4 páginas/rutas funcionales

### ✅ Diseño y Estilos

- [x] HTML5 semántico
- [x] Tailwind CSS responsive
- [x] Mobile-first design

### ✅ Funcionalidad JavaScript

- [x] Interacciones dinámicas
- [x] Fetch API para APIs externas
- [x] Formularios validados
- [x] Filtros y búsquedas

### ✅ Integración de IA

- [x] TensorFlow.js implementado
- [x] Análisis de sentimiento funcional
- [x] Interfaz de usuario intuitiva

### ✅ Buenas Prácticas

- [x] Código limpio y comentado
- [x] Estructura organizada
- [x] Manejo de errores

## 🚀 Próximas Mejoras

- [ ] Integración con APIs reales de hoteles
- [ ] Sistema de autenticación
- [ ] Panel de administración
- [ ] Notificaciones push
- [ ] PWA (Progressive Web App)
- [ ] Tests automatizados
- [ ] Internacionalización (i18n)

## 📄 Licencia

Este proyecto es desarrollado como proyecto final académico. Todos los derechos reservados.

## 👨‍💻 Autor

Desarrollado como proyecto final del curso de Desarrollo Web con IA y SPA.

---

**¡Gracias por visitar Hotel X! 🏨✨**

