import { RoomsFilter } from '../components/RoomsFilter.js'
import { RoomsGrid } from '../components/RoomsGrid.js'

/**
 * Página de habitaciones del hotel
 * Muestra diferentes tipos de habitaciones con filtros
 */
export function RoomsPage() {
  return `
    <div class="bg-gray-50 min-h-screen">
      <!-- Header Section -->
      <div class="gradient-bg py-16">
        <div class="container mx-auto px-4 text-center">
          <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
            Nuestras Habitaciones
          </h1>
          <p class="text-xl text-gray-200 max-w-2xl mx-auto">
            Elige la habitación perfecta para tu estadía con nosotros
          </p>
        </div>
      </div>

      <!-- Filters and Content -->
      <div class="container mx-auto px-4 py-12">
        ${RoomsFilter()}
        ${RoomsGrid()}
      </div>
    </div>

    <script>
      // Inicializar filtros de habitaciones
      window.initRoomsFilter = function() {
        const filterButtons = document.querySelectorAll('.room-filter-btn');
        const roomCards = document.querySelectorAll('.room-card');

        filterButtons.forEach(button => {
          button.addEventListener('click', () => {
            // Remover clase activa de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('bg-hotel-gold', 'text-white'));
            filterButtons.forEach(btn => btn.classList.add('bg-gray-200', 'text-gray-700'));
            
            // Agregar clase activa al botón clickeado
            button.classList.remove('bg-gray-200', 'text-gray-700');
            button.classList.add('bg-hotel-gold', 'text-white');
            
            // Filtrar habitaciones
            const filter = button.getAttribute('data-filter');
            
            roomCards.forEach(card => {
              if (filter === 'all' || card.getAttribute('data-type') === filter) {
                card.style.display = 'block';
                card.classList.add('animate-fade-in-up');
              } else {
                card.style.display = 'none';
              }
            });
          });
        });
      };

      // Inicializar al cargar la página
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', window.initRoomsFilter);
      } else {
        window.initRoomsFilter();
      }
    </script>
  `
}

