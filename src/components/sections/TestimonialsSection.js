/**
 * Sección de testimonios de clientes
 * Muestra reseñas y experiencias de huéspedes
 */
export function TestimonialsSection() {
  return `
    <section class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Lo que dicen nuestros huéspedes
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Miles de huéspedes han confiado en nosotros para sus momentos especiales
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Testimonial 1 -->
          <div class="card p-6">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-hotel-gold rounded-full flex items-center justify-center text-white font-bold text-lg">
                M
              </div>
              <div class="ml-4">
                <h4 class="font-semibold text-gray-800">María González</h4>
                <div class="flex text-yellow-400">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>
            <p class="text-gray-600 italic">
              "Una experiencia increíble. El servicio es excepcional y las habitaciones son de ensueño. 
              Definitivamente volveremos."
            </p>
          </div>

          <!-- Testimonial 2 -->
          <div class="card p-6">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-hotel-gold rounded-full flex items-center justify-center text-white font-bold text-lg">
                J
              </div>
              <div class="ml-4">
                <h4 class="font-semibold text-gray-800">Juan Pérez</h4>
                <div class="flex text-yellow-400">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>
            <p class="text-gray-600 italic">
              "Perfecto para viajes de negocios. Excelente ubicación, WiFi rápido y personal muy atento. 
              Lo recomiendo 100%."
            </p>
          </div>

          <!-- Testimonial 3 -->
          <div class="card p-6">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-hotel-gold rounded-full flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
              <div class="ml-4">
                <h4 class="font-semibold text-gray-800">Ana Rodríguez</h4>
                <div class="flex text-yellow-400">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>
            <p class="text-gray-600 italic">
              "Celebramos nuestro aniversario aquí y fue mágico. El paquete romántico superó todas nuestras expectativas."
            </p>
          </div>
        </div>

        <div class="text-center mt-12">
          <a href="/reseñas" data-route="/reseñas" class="btn-primary text-lg px-8 py-4">
            Ver Más Reseñas
          </a>
        </div>
      </div>
    </section>
  `
}

