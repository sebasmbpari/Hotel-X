/**
 * Componente Header con navegación responsive
 * Incluye menú móvil y navegación principal
 */
export function Header() {
  return `
    <header class="bg-white shadow-lg sticky top-0 z-50">
      <nav class="container mx-auto px-4 py-4">
        <div class="flex justify-between items-center">
          <!-- Logo -->
          <div class="flex items-center space-x-2">
            <div class="w-10 h-10 bg-hotel-gold rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-xl">H</span>
            </div>
            <span class="text-2xl font-bold text-hotel-blue">Hotel X</span>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex space-x-8">
            <a href="/" data-route="/" class="nav-link text-gray-700 hover:text-hotel-gold transition-colors duration-300">Inicio</a>
            <a href="/ofertas" data-route="/ofertas" class="nav-link text-gray-700 hover:text-hotel-gold transition-colors duration-300">Ofertas</a>
            <a href="/habitaciones" data-route="/habitaciones" class="nav-link text-gray-700 hover:text-hotel-gold transition-colors duration-300">Habitaciones</a>
            <a href="/reseñas" data-route="/reseñas" class="nav-link text-gray-700 hover:text-hotel-gold transition-colors duration-300">Reseñas</a>
          </div>

          <!-- CTA Button -->
          <div class="hidden md:block">
            <button class="btn-primary" onclick="openBookingModal()">
              Reservar Ahora
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <button id="mobile-menu-btn" class="md:hidden text-gray-700 hover:text-hotel-gold transition-colors duration-300">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>

        <!-- Mobile Navigation -->
        <div id="mobile-menu" class="md:hidden mt-4 pb-4 hidden">
          <div class="flex flex-col space-y-4">
            <a href="/" data-route="/" class="nav-link text-gray-700 hover:text-hotel-gold transition-colors duration-300 py-2">Inicio</a>
            <a href="/ofertas" data-route="/ofertas" class="nav-link text-gray-700 hover:text-hotel-gold transition-colors duration-300 py-2">Ofertas</a>
            <a href="/habitaciones" data-route="/habitaciones" class="nav-link text-gray-700 hover:text-hotel-gold transition-colors duration-300 py-2">Habitaciones</a>
            <a href="/reseñas" data-route="/reseñas" class="nav-link text-gray-700 hover:text-hotel-gold transition-colors duration-300 py-2">Reseñas</a>
            <button class="btn-primary w-full mt-4" onclick="openBookingModal()">
              Reservar Ahora
            </button>
          </div>
        </div>
      </nav>
    </header>

    <script>
      // Toggle mobile menu
      document.getElementById('mobile-menu-btn')?.addEventListener('click', function() {
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenu.classList.toggle('hidden');
      });

      // Close mobile menu when clicking on a link
      document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
          document.getElementById('mobile-menu').classList.add('hidden');
        });
      });

      // Highlight active navigation link
      function highlightActiveLink() {
        const currentPath = window.location.pathname;
        document.querySelectorAll('.nav-link').forEach(link => {
          const route = link.getAttribute('data-route');
          if (route === currentPath) {
            link.classList.add('text-hotel-gold', 'font-semibold');
          } else {
            link.classList.remove('text-hotel-gold', 'font-semibold');
          }
        });
      }

      // Call on page load and navigation
      document.addEventListener('DOMContentLoaded', highlightActiveLink);
      window.addEventListener('popstate', highlightActiveLink);
    </script>
  `
}
