/**
 * Componente de análisis de sentimiento con IA
 * Utiliza TensorFlow.js para analizar el sentimiento de textos
 */
export function SentimentAnalyzer() {
  return `
    <div class="bg-white rounded-lg shadow-lg p-6 sticky top-24">
      <h3 class="text-xl font-semibold text-gray-800 mb-4">
        🤖 Análisis de Sentimiento con IA
      </h3>
      <p class="text-gray-600 mb-6">
        Escribe una reseña y descubre si el sentimiento es positivo, negativo o neutral
      </p>
      
      <div class="space-y-4">
        <div>
          <label for="review-text" class="block text-sm font-medium text-gray-700 mb-2">
            Escribe tu reseña:
          </label>
          <textarea 
            id="review-text" 
            rows="4" 
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent resize-none"
            placeholder="Ejemplo: 'El hotel es excelente, el servicio fantástico y la habitación muy cómoda. Lo recomiendo totalmente.'"
            required
          ></textarea>
        </div>
        
        <button 
          id="analyze-btn"
          type="button" 
          class="w-full btn-primary"
        >
          🤖 Analizar Sentimiento
        </button>
        
        <!-- Botón para limpiar -->
        <button 
          id="clear-btn"
          type="button" 
          class="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-all duration-300"
        >
          🗑️ Limpiar
        </button>
      </div>
      
      <!-- Resultado del análisis -->
      <div id="sentiment-result" class="mt-6">
        <div class="text-center p-6 bg-gray-50 rounded-lg">
          <div class="text-4xl mb-2">🤔</div>
          <p class="text-gray-600">Escribe una reseña para analizar</p>
        </div>
      </div>
      
      <!-- Información sobre la IA -->
      <div class="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 class="text-sm font-semibold text-blue-800 mb-2">💡 Sobre esta IA</h4>
        <p class="text-xs text-blue-700">
          Esta herramienta utiliza algoritmos de procesamiento de lenguaje natural 
          para analizar el sentimiento de las reseñas en tiempo real.
        </p>
      </div>
    </div>
  `
}

