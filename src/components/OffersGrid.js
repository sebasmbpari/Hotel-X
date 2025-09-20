/**
 * Grid de ofertas con datos dinámicos
 * Muestra todas las ofertas disponibles
 */
export function OffersGrid() {
  const offers = [
    {
      id: 1,
      title: "Escape Romántico",
      description: "Perfecto para parejas. Incluye desayuno, cena romántica y spa para dos.",
      price: 299,
      originalPrice: 429,
      discount: 30,
      category: "romantic",
      image: "💕",
      features: ["Desayuno incluido", "Cena romántica", "Spa para dos", "Vista al mar"]
    },
    {
      id: 2,
      title: "Paquete Familiar",
      description: "Ideal para familias. Habitación familiar, desayuno incluido y actividades para niños.",
      price: 199,
      originalPrice: 265,
      discount: 25,
      category: "family",
      image: "👨‍👩‍👧‍👦",
      features: ["Habitación familiar", "Desayuno incluido", "Actividades niños", "Piscina"]
    },
    {
      id: 3,
      title: "Viaje de Negocios",
      description: "Para ejecutivos. Incluye WiFi premium, centro de negocios y desayuno ejecutivo.",
      price: 179,
      originalPrice: 224,
      discount: 20,
      category: "business",
      image: "💼",
      features: ["WiFi premium", "Centro de negocios", "Desayuno ejecutivo", "Servicio 24/7"]
    },
    {
      id: 4,
      title: "Suite Presidencial",
      description: "La máxima expresión de lujo. Suite de 100m² con terraza privada y mayordomo personal.",
      price: 899,
      originalPrice: 1299,
      discount: 31,
      category: "luxury",
      image: "👑",
      features: ["Suite 100m²", "Terraza privada", "Mayordomo personal", "Champagne de bienvenida"]
    },
    {
      id: 5,
      title: "Luna de Miel",
      description: "Romance en su máxima expresión. Decoración especial, cena privada y masajes en pareja.",
      price: 599,
      originalPrice: 799,
      discount: 25,
      category: "romantic",
      image: "💍",
      features: ["Decoración especial", "Cena privada", "Masajes en pareja", "Rosa en la habitación"]
    },
    {
      id: 6,
      title: "Aventura Familiar",
      description: "Diversión garantizada para toda la familia. Incluye parque acuático y actividades outdoor.",
      price: 249,
      originalPrice: 349,
      discount: 29,
      category: "family",
      image: "🏊‍♂️",
      features: ["Parque acuático", "Actividades outdoor", "Habitación con vista", "Desayuno buffet"]
    }
  ];

  return `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      ${offers.map(offer => `
        <div class="offer-card card p-6 group" data-category="${offer.category}">
          <div class="relative mb-6">
            <div class="w-full h-48 bg-gradient-to-br from-hotel-blue to-hotel-gold rounded-lg flex items-center justify-center text-6xl">
              ${offer.image}
            </div>
            <div class="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              -${offer.discount}%
            </div>
            <div class="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full p-2">
              <svg class="w-5 h-5 text-gray-600 hover:text-red-500 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
          </div>
          
          <h3 class="text-xl font-semibold text-gray-800 mb-2">${offer.title}</h3>
          <p class="text-gray-600 mb-4">${offer.description}</p>
          
          <div class="mb-4">
            <h4 class="text-sm font-semibold text-gray-700 mb-2">Incluye:</h4>
            <ul class="text-sm text-gray-600 space-y-1">
              ${offer.features.map(feature => `<li>• ${feature}</li>`).join('')}
            </ul>
          </div>
          
          <div class="flex items-center justify-between">
            <div>
              <span class="text-2xl font-bold text-hotel-gold">$${offer.price}</span>
              <span class="text-gray-500 line-through ml-2">$${offer.originalPrice}</span>
              <span class="text-sm text-gray-600 block">por noche</span>
            </div>
            <button class="btn-secondary" onclick="handleBooking(${offer.id}, '${offer.title}', ${offer.price})">
              Reservar
            </button>
          </div>
        </div>
      `).join('')}
    </div>
  `
}

