/**
 * Sección de características del hotel
 * Destaca los servicios y comodidades principales
 */
export function FeaturesSection() {
  return `
    <section class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            ¿Por qué elegir Hotel X?
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos una experiencia única que combina lujo, comodidad y servicio excepcional
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Feature 1 -->
          <div class="text-center group">
            <div class="w-20 h-20 bg-hotel-gold rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-4">Habitaciones de Lujo</h3>
            <p class="text-gray-600">Amplias habitaciones con todas las comodidades modernas y vistas espectaculares</p>
          </div>

          <!-- Feature 2 -->
          <div class="text-center group">
            <div class="w-20 h-20 bg-hotel-gold rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-4">Ubicación Privilegiada</h3>
            <p class="text-gray-600">En el corazón de la ciudad, cerca de los principales atractivos turísticos</p>
          </div>

          <!-- Feature 3 -->
          <div class="text-center group">
            <div class="w-20 h-20 bg-hotel-gold rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-4">Servicio Personalizado</h3>
            <p class="text-gray-600">Atención 24/7 con personal dedicado a hacer tu estadía memorable</p>
          </div>

          <!-- Feature 4 -->
          <div class="text-center group">
            <div class="w-20 h-20 bg-hotel-gold rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-4">Mejores Precios</h3>
            <p class="text-gray-600">Ofertas exclusivas y garantía del mejor precio para tu reserva</p>
          </div>
        </div>
      </div>
    </section>
  `
}

