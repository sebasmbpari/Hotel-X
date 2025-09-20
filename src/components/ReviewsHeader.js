/**
 * Header de la página de reseñas
 * Incluye estadísticas y información general
 */
export function ReviewsHeader() {
  return `
    <div class="gradient-bg py-16">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
          Reseñas de Nuestros Huéspedes
        </h1>
        <p class="text-xl text-gray-200 max-w-2xl mx-auto mb-8">
          Descubre lo que dicen nuestros huéspedes y analiza el sentimiento de las reseñas con IA
        </p>
        
        <!-- Estadísticas -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div class="bg-white bg-opacity-20 rounded-lg p-4">
            <div class="text-3xl font-bold text-white">4.8</div>
            <div class="text-gray-200">Calificación Promedio</div>
          </div>
          <div class="bg-white bg-opacity-20 rounded-lg p-4">
            <div class="text-3xl font-bold text-white">2,847</div>
            <div class="text-gray-200">Reseñas Totales</div>
          </div>
          <div class="bg-white bg-opacity-20 rounded-lg p-4">
            <div class="text-3xl font-bold text-white">94%</div>
            <div class="text-gray-200">Recomendaciones</div>
          </div>
          <div class="bg-white bg-opacity-20 rounded-lg p-4">
            <div class="text-3xl font-bold text-white">98%</div>
            <div class="text-gray-200">Satisfacción</div>
          </div>
        </div>
      </div>
    </div>
  `
}

