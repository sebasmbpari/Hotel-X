/**
 * Componente de filtros para ofertas
 * Permite filtrar ofertas por categoría
 */
export function OffersFilter() {
  return `
    <div class="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h3 class="text-xl font-semibold text-gray-800 mb-4">Filtrar Ofertas</h3>
      <div class="flex flex-wrap gap-3">
        <button class="filter-btn bg-hotel-gold text-white px-6 py-2 rounded-full font-medium transition-all duration-300" data-filter="all">
          Todas
        </button>
        <button class="filter-btn bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-medium transition-all duration-300" data-filter="romantic">
          Románticas
        </button>
        <button class="filter-btn bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-medium transition-all duration-300" data-filter="family">
          Familiares
        </button>
        <button class="filter-btn bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-medium transition-all duration-300" data-filter="business">
          Negocios
        </button>
        <button class="filter-btn bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-medium transition-all duration-300" data-filter="luxury">
          Lujo
        </button>
      </div>
    </div>
  `
}

