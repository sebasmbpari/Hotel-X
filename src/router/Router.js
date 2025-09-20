import { HomePage } from '../pages/HomePage.js'
import { OffersPage } from '../pages/OffersPage.js'
import { RoomsPage } from '../pages/RoomsPage.js'
import { ReviewsPage } from '../pages/ReviewsPage.js'

/**
 * Router simple para SPA
 * Maneja la navegación entre páginas sin recargar
 */
export class Router {
  constructor() {
    this.routes = {
      '/': HomePage,
      '/ofertas': OffersPage,
      '/habitaciones': RoomsPage,
      '/reseñas': ReviewsPage
    }
    this.currentPath = window.location.pathname
    this.init()
  }

  init() {
    // Manejar navegación del navegador
    window.addEventListener('popstate', () => {
      this.currentPath = window.location.pathname
      this.render()
    })

    // Manejar clicks en enlaces internos
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-route]')) {
        e.preventDefault()
        const route = e.target.getAttribute('data-route')
        this.navigate(route)
      }
    })

    this.render()
  }

  navigate(path) {
    window.history.pushState({}, '', path)
    this.currentPath = path
    this.render()
  }

  render() {
    const mainContent = document.getElementById('main-content')
    if (mainContent) {
      const PageComponent = this.routes[this.currentPath] || this.routes['/']
      mainContent.innerHTML = PageComponent()
      
      // Re-inicializar scripts específicos de cada página
      this.initPageScripts()
    }
  }

  initPageScripts() {
    // Inicializar scripts específicos según la página actual
    if (this.currentPath === '/reseñas') {
      // Inicializar análisis de sentimiento
      if (window.initSentimentAnalysis) {
        window.initSentimentAnalysis()
      }
    }
    
    if (this.currentPath === '/ofertas') {
      // Inicializar filtros de ofertas
      if (window.initOffersFilter) {
        window.initOffersFilter()
      }
    }
  }
}

// Función para exportar el HTML inicial
export function renderRouter() {
  const router = new Router()
  const PageComponent = router.routes[window.location.pathname] || router.routes['/']
  return PageComponent()
}
