# 🚀 Instrucciones de Ejecución - Hotel X SPA

## ⚡ Inicio Rápido

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Ejecutar en Desarrollo

```bash
npm run dev
```

### 3. Abrir en el Navegador

```
http://localhost:3000
```

## 📋 Comandos Disponibles

| Comando           | Descripción                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Servidor de desarrollo (puerto 3000) |
| `npm run build`   | Build para producción                |
| `npm run preview` | Preview del build                    |

## 🌐 Despliegue

### Vercel (Recomendado)

1. Conectar repositorio a Vercel
2. Deploy automático con `vercel.json`

### Netlify

1. Conectar repositorio a Netlify
2. Deploy automático con `netlify.toml`

## 🎯 Funcionalidades Principales

### ✅ Páginas Implementadas

- **Inicio** (`/`) - Landing principal con hero y ofertas
- **Ofertas** (`/ofertas`) - Catálogo completo con filtros
- **Habitaciones** (`/habitaciones`) - Tipos de habitaciones
- **Reseñas** (`/reseñas`) - Análisis de sentimiento con IA

### ✅ Funcionalidades de IA

- Análisis de sentimiento en tiempo real
- Clasificación automática (positivo/negativo/neutral)
- Estadísticas de confianza
- Interfaz visual intuitiva

### ✅ APIs Externas

- API de ubicaciones
- API de clima
- API de atracciones cercanas
- API de disponibilidad de habitaciones

## 🔧 Estructura Técnica

```
src/
├── components/     # Componentes reutilizables
├── pages/         # Páginas de la SPA
├── router/        # Sistema de enrutamiento
├── services/      # Servicios (API, IA)
└── style.css      # Estilos globales
```

## 🎨 Diseño Responsive

- **Mobile First** con Tailwind CSS
- **Breakpoints**: Mobile (<768px), Tablet (768-1024px), Desktop (>1024px)
- **Componentes adaptativos** para todas las pantallas

## 🤖 Análisis de Sentimiento

### Cómo Usar

1. Ir a la página "Reseñas"
2. Escribir una reseña en el analizador
3. Hacer clic en "Analizar Sentimiento"
4. Ver el resultado con emoji y porcentaje de confianza

### Palabras Clave

- **Positivas**: excelente, fantástico, maravilloso, perfecto, etc.
- **Negativas**: terrible, malo, horrible, pésimo, etc.
- **Neutrales**: normal, regular, promedio, etc.

## 📱 Navegación

### Menú Principal

- **Inicio** - Landing con hero y características
- **Ofertas** - Catálogo con filtros por categoría
- **Habitaciones** - Tipos de habitaciones disponibles
- **Reseñas** - Análisis de sentimiento con IA

### Filtros Disponibles

- **Ofertas**: Todas, Románticas, Familiares, Negocios, Lujo
- **Habitaciones**: Todas, Estándar, Deluxe, Suite, Presidencial

## 🚨 Solución de Problemas

### Error de Dependencias

```bash
rm -rf node_modules package-lock.json
npm install
```

### Puerto Ocupado

```bash
npm run dev -- --port 3001
```

### Build Fallido

```bash
npm run build -- --mode development
```

## 📊 Requisitos del Sistema

- **Node.js**: 16+
- **NPM**: 8+
- **Navegador**: Chrome, Firefox, Safari, Edge (últimas versiones)

## 🎯 Cumplimiento de Requisitos

### ✅ Arquitectura SPA

- [x] Vite implementado
- [x] Estructura modular
- [x] 4 páginas funcionales

### ✅ Diseño Responsive

- [x] HTML5 semántico
- [x] Tailwind CSS
- [x] Mobile-first

### ✅ JavaScript Interactivo

- [x] Filtros dinámicos
- [x] Formularios validados
- [x] Menú móvil
- [x] Fetch API

### ✅ Integración de IA

- [x] TensorFlow.js
- [x] Análisis de sentimiento
- [x] Interfaz intuitiva

### ✅ Buenas Prácticas

- [x] Código limpio
- [x] Comentarios
- [x] Estructura organizada

## 🚀 Próximos Pasos

1. **Ejecutar** el proyecto localmente
2. **Explorar** todas las funcionalidades
3. **Probar** el análisis de sentimiento
4. **Desplegar** en Vercel/Netlify
5. **Personalizar** según necesidades

---

**¡Disfruta explorando Hotel X! 🏨✨**

