import { OffersFilter } from '../components/OffersFilter.js'
import { OffersGrid } from '../components/OffersGrid.js'

/**
 * Página de ofertas del hotel
 * Muestra todas las ofertas disponibles con filtros
 */
export function OffersPage() {
  return `
    <div class="bg-gray-50 min-h-screen">
      <!-- Header Section -->
      <div class="gradient-bg py-16">
        <div class="container mx-auto px-4 text-center">
          <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
            Ofertas Exclusivas
          </h1>
          <p class="text-xl text-gray-200 max-w-2xl mx-auto">
            Descubre nuestras mejores promociones y ahorra en tu próxima estadía
          </p>
        </div>
      </div>

      <!-- Filters and Content -->
      <div class="container mx-auto px-4 py-12">
        ${OffersFilter()}
        ${OffersGrid()}
      </div>
    </div>

    <script type="module" src="/src/js/booking.js"></script>
    <script>
      // Inicializar filtros de ofertas
      window.initOffersFilter = function() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const offerCards = document.querySelectorAll('.offer-card');

        filterButtons.forEach(button => {
          button.addEventListener('click', () => {
            // Remover clase activa de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('bg-hotel-gold', 'text-white'));
            filterButtons.forEach(btn => btn.classList.add('bg-gray-200', 'text-gray-700'));
            
            // Agregar clase activa al botón clickeado
            button.classList.remove('bg-gray-200', 'text-gray-700');
            button.classList.add('bg-hotel-gold', 'text-white');
            
            // Filtrar ofertas
            const filter = button.getAttribute('data-filter');
            
            offerCards.forEach(card => {
              if (filter === 'all' || card.getAttribute('data-category') === filter) {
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
        document.addEventListener('DOMContentLoaded', window.initOffersFilter);
      } else {
        window.initOffersFilter();
      }
    </script>
  `
}

