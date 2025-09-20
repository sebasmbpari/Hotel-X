/**
 * Grid de habitaciones con datos dinámicos
 * Muestra todas las habitaciones disponibles
 */
export function RoomsGrid() {
  const rooms = [
    {
      id: 1,
      title: "Habitación Estándar",
      description: "Cómoda habitación con todas las comodidades básicas para una estadía placentera.",
      price: 129,
      size: "25m²",
      capacity: "2 personas",
      type: "standard",
      image: "🛏️",
      features: ["WiFi gratuito", "TV 32\"", "Aire acondicionado", "Baño privado", "Minibar"]
    },
    {
      id: 2,
      title: "Habitación Deluxe",
      description: "Amplia habitación con vista panorámica y comodidades superiores.",
      price: 199,
      size: "35m²",
      capacity: "2-3 personas",
      type: "deluxe",
      image: "🏨",
      features: ["Vista panorámica", "TV 43\"", "Escritorio", "Sofá cama", "Desayuno incluido"]
    },
    {
      id: 3,
      title: "Suite Junior",
      description: "Elegante suite con sala de estar separada y terraza privada.",
      price: 349,
      size: "50m²",
      capacity: "2-4 personas",
      type: "suite",
      image: "🏛️",
      features: ["Sala de estar", "Terraza privada", "TV 55\"", "Minibar premium", "Servicio de habitaciones"]
    },
    {
      id: 4,
      title: "Suite Presidencial",
      description: "La máxima expresión de lujo con mayordomo personal y vistas espectaculares.",
      price: 899,
      size: "100m²",
      capacity: "2-6 personas",
      type: "presidential",
      image: "👑",
      features: ["Mayordomo personal", "Vista al mar", "Jacuzzi privado", "Champagne de bienvenida", "Servicio 24/7"]
    },
    {
      id: 5,
      title: "Habitación Familiar",
      description: "Perfecta para familias con dos habitaciones conectadas y área de juegos.",
      price: 249,
      size: "45m²",
      capacity: "4-6 personas",
      type: "standard",
      image: "👨‍👩‍👧‍👦",
      features: ["Dos habitaciones", "Área de juegos", "TV en cada habitación", "Refrigerador", "Desayuno familiar"]
    },
    {
      id: 6,
      title: "Suite Honeymoon",
      description: "Romántica suite diseñada especialmente para lunas de miel y ocasiones especiales.",
      price: 499,
      size: "60m²",
      capacity: "2 personas",
      type: "suite",
      image: "💕",
      features: ["Decoración romántica", "Jacuzzi privado", "Cena privada", "Rosa en la habitación", "Masajes incluidos"]
    }
  ];

  return `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      ${rooms.map(room => `
        <div class="room-card card p-6 group" data-type="${room.type}">
          <div class="relative mb-6">
            <div class="w-full h-48 bg-gradient-to-br from-hotel-blue to-hotel-gold rounded-lg flex items-center justify-center text-6xl">
              ${room.image}
            </div>
            <div class="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full p-2">
              <svg class="w-5 h-5 text-gray-600 hover:text-red-500 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
          </div>
          
          <h3 class="text-xl font-semibold text-gray-800 mb-2">${room.title}</h3>
          <p class="text-gray-600 mb-4">${room.description}</p>
          
          <div class="grid grid-cols-2 gap-4 mb-4 text-sm">
            <div class="flex items-center text-gray-600">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"></path>
              </svg>
              ${room.size}
            </div>
            <div class="flex items-center text-gray-600">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              ${room.capacity}
            </div>
          </div>
          
          <div class="mb-4">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Comodidades:</h4>
            <ul class="text-sm text-gray-600 space-y-1">
              ${room.features.map(feature => `<li>• ${feature}</li>`).join('')}
            </ul>
          </div>
          
          <div class="flex items-center justify-between">
            <div>
              <span class="text-2xl font-bold text-hotel-gold">$${room.price}</span>
              <span class="text-sm text-gray-600 block">por noche</span>
            </div>
            <button class="btn-secondary" onclick="openBookingModal(${room.id})">
              Reservar
            </button>
          </div>
        </div>
      `).join('')}
    </div>
  `
}

