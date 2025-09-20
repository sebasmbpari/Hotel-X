/**
 * Componente de filtros para habitaciones
 * Permite filtrar habitaciones por tipo
 */
export function RoomsFilter() {
  return `
    <div class="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h3 class="text-xl font-semibold text-gray-800 mb-4">Filtrar Habitaciones</h3>
      <div class="flex flex-wrap gap-3">
        <button class="room-filter-btn bg-hotel-gold text-white px-6 py-2 rounded-full font-medium transition-all duration-300" data-filter="all">
          Todas
        </button>
        <button class="room-filter-btn bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-medium transition-all duration-300" data-filter="standard">
          Estándar
        </button>
        <button class="room-filter-btn bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-medium transition-all duration-300" data-filter="deluxe">
          Deluxe
        </button>
        <button class="room-filter-btn bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-medium transition-all duration-300" data-filter="suite">
          Suite
        </button>
        <button class="room-filter-btn bg-gray-200 text-gray-700 px-6 py-2 rounded-full font-medium transition-all duration-300" data-filter="presidential">
          Presidencial
        </button>
      </div>
    </div>
  `
}

