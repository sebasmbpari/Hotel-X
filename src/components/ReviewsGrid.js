/**
 * Grid de reseñas con análisis de sentimiento
 * Muestra reseñas reales con clasificación de sentimiento
 */
export function ReviewsGrid() {
  const reviews = [
    {
      id: 1,
      name: "María González",
      rating: 5,
      date: "2024-01-15",
      text: "El hotel es absolutamente fantástico. El servicio es excepcional, las habitaciones son de ensueño y la ubicación es perfecta. Definitivamente volveremos.",
      sentiment: "positive",
      verified: true
    },
    {
      id: 2,
      name: "Carlos Ruiz",
      rating: 4,
      date: "2024-01-12",
      text: "Muy buena experiencia en general. La habitación estaba limpia y cómoda, aunque el desayuno podría mejorar un poco.",
      sentiment: "positive",
      verified: true
    },
    {
      id: 3,
      name: "Ana Martínez",
      rating: 5,
      date: "2024-01-10",
      text: "Increíble estadía. El personal es muy atento, las instalaciones son modernas y la vista desde la habitación es espectacular.",
      sentiment: "positive",
      verified: true
    },
    {
      id: 4,
      name: "Roberto Silva",
      rating: 2,
      date: "2024-01-08",
      text: "La habitación tenía algunos problemas de limpieza y el ruido del aire acondicionado era molesto. No cumplió mis expectativas.",
      sentiment: "negative",
      verified: false
    },
    {
      id: 5,
      name: "Laura Fernández",
      rating: 5,
      date: "2024-01-05",
      text: "Perfecto para nuestro aniversario. El paquete romántico superó todas nuestras expectativas. Altamente recomendado.",
      sentiment: "positive",
      verified: true
    },
    {
      id: 6,
      name: "Miguel Torres",
      rating: 3,
      date: "2024-01-03",
      text: "El hotel está bien pero el precio es un poco alto para lo que ofrece. El servicio es correcto pero nada especial.",
      sentiment: "neutral",
      verified: true
    },
    {
      id: 7,
      name: "Isabel Vargas",
      rating: 4,
      date: "2024-01-01",
      text: "Buena experiencia en general. La habitación era cómoda y el desayuno estaba delicioso. Solo faltó un poco más de calidez en el servicio.",
      sentiment: "positive",
      verified: true
    },
    {
      id: 8,
      name: "Diego Morales",
      rating: 1,
      date: "2023-12-28",
      text: "Terrible experiencia. La habitación estaba sucia, el personal fue grosero y el ruido era insoportable. No lo recomiendo para nada.",
      sentiment: "negative",
      verified: false
    }
  ];

  const getSentimentIcon = (sentiment) => {
    switch(sentiment) {
      case 'positive': return '😊';
      case 'negative': return '😞';
      case 'neutral': return '😐';
      default: return '🤔';
    }
  };

  const getSentimentColor = (sentiment) => {
    switch(sentiment) {
      case 'positive': return 'text-green-600 bg-green-50';
      case 'negative': return 'text-red-600 bg-red-50';
      case 'neutral': return 'text-gray-600 bg-gray-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h3 class="text-2xl font-semibold text-gray-800">Reseñas Recientes</h3>
        <div class="flex items-center space-x-2">
          <span class="text-sm text-gray-600">Ordenar por:</span>
          <select class="px-3 py-1 border border-gray-300 rounded-lg text-sm">
            <option value="recent">Más recientes</option>
            <option value="rating">Mejor calificadas</option>
            <option value="sentiment">Por sentimiento</option>
          </select>
        </div>
      </div>

      <div class="space-y-4">
        ${reviews.map(review => `
          <div class="bg-white rounded-lg shadow-lg p-6">
            <div class="flex items-start justify-between mb-4">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-hotel-gold rounded-full flex items-center justify-center text-white font-bold">
                  ${review.name.charAt(0)}
                </div>
                <div>
                  <div class="flex items-center space-x-2">
                    <h4 class="font-semibold text-gray-800">${review.name}</h4>
                    ${review.verified ? '<span class="text-blue-500 text-sm">✓ Verificado</span>' : ''}
                  </div>
                  <div class="flex items-center space-x-2">
                    <div class="flex text-yellow-400">
                      ${'⭐'.repeat(review.rating)}
                    </div>
                    <span class="text-sm text-gray-500">${review.date}</span>
                  </div>
                </div>
              </div>
              
              <!-- Análisis de sentimiento -->
              <div class="flex items-center space-x-2 ${getSentimentColor(review.sentiment)} px-3 py-1 rounded-full">
                <span class="text-lg">${getSentimentIcon(review.sentiment)}</span>
                <span class="text-sm font-medium capitalize">${review.sentiment === 'positive' ? 'Positivo' : review.sentiment === 'negative' ? 'Negativo' : 'Neutral'}</span>
              </div>
            </div>
            
            <p class="text-gray-700 leading-relaxed">${review.text}</p>
            
            <div class="mt-4 flex items-center justify-between">
              <div class="flex items-center space-x-4 text-sm text-gray-500">
                <button class="flex items-center space-x-1 hover:text-hotel-gold transition-colors">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"></path>
                  </svg>
                  <span>Útil</span>
                </button>
                <button class="flex items-center space-x-1 hover:text-hotel-gold transition-colors">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                  </svg>
                  <span>Responder</span>
                </button>
              </div>
              
              <button class="text-gray-400 hover:text-red-500 transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path>
                </svg>
              </button>
            </div>
          </div>
        `).join('')}
      </div>
      
      <!-- Cargar más reseñas -->
      <div class="text-center mt-8">
        <button class="btn-secondary px-8 py-3">
          Cargar Más Reseñas
        </button>
      </div>
    </div>
  `
}

