/**
 * Sección de vista previa de ofertas
 * Muestra las mejores ofertas en la página principal
 */
export function OffersPreviewSection() {
  return `
    <section id="offers-section" class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Ofertas Especiales
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Aprovecha nuestras promociones exclusivas y ahorra en tu próxima estadía
          </p>
          <a href="/ofertas" data-route="/ofertas" class="btn-primary text-lg px-8 py-4">
            Ver Todas las Ofertas
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Oferta 1 -->
          <div class="card p-6 group">
            <div class="relative mb-6">
              <div class="w-full h-48 bg-gradient-to-br from-hotel-blue to-hotel-gold rounded-lg flex items-center justify-center">
                <span class="text-white text-6xl">🏨</span>
              </div>
              <div class="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                -30%
              </div>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-2">Escape Romántico</h3>
            <p class="text-gray-600 mb-4">Perfecto para parejas. Incluye desayuno, cena romántica y spa para dos.</p>
            <div class="flex items-center justify-between">
              <div>
                <span class="text-2xl font-bold text-hotel-gold">$299</span>
                <span class="text-gray-500 line-through ml-2">$429</span>
                <span class="text-sm text-gray-600 block">por noche</span>
              </div>
              <button class="btn-secondary" onclick="openBookingModal()">
                Reservar
              </button>
            </div>
          </div>

          <!-- Oferta 2 -->
          <div class="card p-6 group">
            <div class="relative mb-6">
              <div class="w-full h-48 bg-gradient-to-br from-hotel-gold to-yellow-400 rounded-lg flex items-center justify-center">
                <span class="text-white text-6xl">👨‍👩‍👧‍👦</span>
              </div>
              <div class="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                -25%
              </div>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-2">Paquete Familiar</h3>
            <p class="text-gray-600 mb-4">Ideal para familias. Habitación familiar, desayuno incluido y actividades para niños.</p>
            <div class="flex items-center justify-between">
              <div>
                <span class="text-2xl font-bold text-hotel-gold">$199</span>
                <span class="text-gray-500 line-through ml-2">$265</span>
                <span class="text-sm text-gray-600 block">por noche</span>
              </div>
              <button class="btn-secondary" onclick="openBookingModal()">
                Reservar
              </button>
            </div>
          </div>

          <!-- Oferta 3 -->
          <div class="card p-6 group">
            <div class="relative mb-6">
              <div class="w-full h-48 bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg flex items-center justify-center">
                <span class="text-white text-6xl">💼</span>
              </div>
              <div class="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                -20%
              </div>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-2">Viaje de Negocios</h3>
            <p class="text-gray-600 mb-4">Para ejecutivos. Incluye WiFi premium, centro de negocios y desayuno ejecutivo.</p>
            <div class="flex items-center justify-between">
              <div>
                <span class="text-2xl font-bold text-hotel-gold">$179</span>
                <span class="text-gray-500 line-through ml-2">$224</span>
                <span class="text-sm text-gray-600 block">por noche</span>
              </div>
              <button class="btn-secondary" onclick="openBookingModal()">
                Reservar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}

