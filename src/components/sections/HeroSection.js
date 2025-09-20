/**
 * Sección Hero principal del landing
 * Incluye CTA y formulario de búsqueda
 */
export function HeroSection() {
  return `
    <section class="gradient-bg min-h-screen flex items-center relative overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 left-0 w-full h-full bg-black bg-opacity-20"></div>
      </div>
      
      <div class="container mx-auto px-4 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div class="text-white">
            <h1 class="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Descubre el
              <span class="text-gradient">Lujo</span>
              en Hotel X
            </h1>
            <p class="text-xl md:text-2xl mb-8 text-gray-200">
              Experimenta la hospitalidad de clase mundial con nuestras ofertas exclusivas
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <button class="btn-primary text-lg px-8 py-4" onclick="openBookingModal()">
                Reservar Ahora
              </button>
              <button class="btn-secondary text-lg px-8 py-4" onclick="scrollToOffers()">
                Ver Ofertas
              </button>
            </div>
          </div>
          
          <!-- Search Form -->
          <div class="bg-white rounded-2xl p-8 shadow-2xl">
            <h3 class="text-2xl font-bold text-gray-800 mb-6 text-center">
              Encuentra tu Oferta Perfecta
            </h3>
            <form id="search-form" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Fecha de Entrada</label>
                  <input 
                    type="date" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent"
                    required
                  >
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Fecha de Salida</label>
                  <input 
                    type="date" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent"
                    required
                  >
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Huéspedes</label>
                  <select class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent">
                    <option value="1">1 Huésped</option>
                    <option value="2">2 Huéspedes</option>
                    <option value="3">3 Huéspedes</option>
                    <option value="4">4 Huéspedes</option>
                    <option value="5+">5+ Huéspedes</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Habitaciones</label>
                  <select class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent">
                    <option value="1">1 Habitación</option>
                    <option value="2">2 Habitaciones</option>
                    <option value="3">3 Habitaciones</option>
                    <option value="4">4+ Habitaciones</option>
                  </select>
                </div>
              </div>
              
              <button type="submit" class="w-full btn-primary text-lg py-4">
                Buscar Ofertas
              </button>
            </form>
          </div>
        </div>
      </div>
      
      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>

    <script>
      // Manejar formulario de búsqueda
      document.getElementById('search-form')?.addEventListener('submit', function(e) {
        e.preventDefault();
        // Simular búsqueda y redirigir a ofertas
        window.location.hash = '#ofertas';
        // En una implementación real, aquí procesarías la búsqueda
        console.log('Búsqueda realizada');
      });

      // Función para scroll a ofertas
      function scrollToOffers() {
        const offersSection = document.querySelector('#offers-section');
        if (offersSection) {
          offersSection.scrollIntoView({ behavior: 'smooth' });
        } else {
          // Si no está en la página actual, navegar a ofertas
          window.location.href = '/ofertas';
        }
      }

      // Función para abrir modal de reserva
      function openBookingModal() {
        // Implementar modal de reserva
        alert('Modal de reserva - Funcionalidad en desarrollo');
      }
    </script>
  `
}

