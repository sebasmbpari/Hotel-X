import { renderRouter } from './router/Router.js'
import { Header } from './components/Header.js'
import { Footer } from './components/Footer.js'

/**
 * Componente principal de la aplicación SPA
 * Maneja la estructura general y el enrutamiento
 */
export function App() {
  return `
    <div class="min-h-screen bg-gray-50">
      ${Header()}
      <main id="main-content" class="min-h-screen">
        ${renderRouter()}
      </main>
      ${Footer()}
    </div>
  `
}
