/**
 * Script de análisis de sentimiento con IA
 * Maneja la funcionalidad del analizador de sentimiento
 */

// Función para cargar el modelo de análisis de sentimiento
async function loadSentimentModel() {
  try {
    console.log('Cargando modelo de análisis de sentimiento...');
    // Simular carga del modelo
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Modelo cargado exitosamente');
    return true;
  } catch (error) {
    console.error('Error cargando modelo:', error);
    return false;
  }
}

// Función para analizar el sentimiento del texto
async function analyzeSentiment(text) {
  // Algoritmo mejorado de análisis de sentimiento
  const positiveWords = [
    'excelente', 'fantástico', 'maravilloso', 'perfecto', 'increíble', 'genial', 
    'bueno', 'recomiendo', 'satisfecho', 'feliz', 'contento', 'agradable',
    'hermoso', 'bonito', 'lindo', 'espectacular', 'impresionante', 'sorprendente',
    'delicioso', 'divino', 'exquisito', 'magnífico', 'sublime', 'extraordinario',
    'amable', 'atento', 'servicial', 'profesional', 'cordial', 'simpático',
    'limpio', 'ordenado', 'cómodo', 'acogedor', 'espacioso', 'moderno',
    'rápido', 'eficiente', 'puntual', 'confiable', 'seguro', 'tranquilo',
    'mejor', 'superior', 'destacado', 'notable', 'excepcional', 'único'
  ];
  
  const negativeWords = [
    'terrible', 'malo', 'horrible', 'pésimo', 'decepcionante', 'frustrante',
    'odio', 'nunca', 'evitar', 'problema', 'error', 'falla', 'defecto',
    'sucio', 'desordenado', 'incómodo', 'pequeño', 'viejo', 'anticuado',
    'lento', 'ineficiente', 'tardado', 'retraso', 'espera', 'colas',
    'ruidoso', 'molesto', 'irritante', 'desagradable', 'feo', 'horroroso',
    'caro', 'costoso', 'sobreprecio', 'estafa', 'engaño', 'mentira',
    'grosero', 'maleducado', 'desatento', 'poco profesional', 'hostil',
    'peor', 'inferior', 'deficiente', 'inaceptable', 'intolerable'
  ];
  
  const neutralWords = [
    'normal', 'regular', 'promedio', 'estándar', 'típico', 'común',
    'aceptable', 'tolerable', 'pasable', 'decente', 'correcto', 'básico'
  ];
  
  // Limpiar y tokenizar el texto
  const cleanText = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ') // Remover puntuación
    .replace(/\s+/g, ' ') // Normalizar espacios
    .trim();
  
  const words = cleanText.split(' ');
  let positiveScore = 0;
  let negativeScore = 0;
  let neutralScore = 0;
  
  // Análisis de palabras
  words.forEach(word => {
    if (positiveWords.some(pw => word.includes(pw))) {
      positiveScore += 1;
    }
    if (negativeWords.some(nw => word.includes(nw))) {
      negativeScore += 1;
    }
    if (neutralWords.some(nw => word.includes(nw))) {
      neutralScore += 1;
    }
  });
  
  // Análisis de frases completas
  const positivePhrases = [
    'lo recomiendo', 'muy bueno', 'excelente servicio', 'muy cómodo',
    'muy limpio', 'muy atento', 'muy profesional', 'muy agradable'
  ];
  
  const negativePhrases = [
    'no recomiendo', 'muy malo', 'pésimo servicio', 'muy incómodo',
    'muy sucio', 'muy desatento', 'poco profesional', 'muy desagradable'
  ];
  
  positivePhrases.forEach(phrase => {
    if (cleanText.includes(phrase)) positiveScore += 2;
  });
  
  negativePhrases.forEach(phrase => {
    if (cleanText.includes(phrase)) negativeScore += 2;
  });
  
  const totalScore = positiveScore + negativeScore + neutralScore;
  
  if (totalScore === 0) {
    return { label: 'neutral', confidence: 0.3 };
  }
  
  // Calcular confianza basada en la diferencia de scores
  const maxScore = Math.max(positiveScore, negativeScore, neutralScore);
  const confidence = maxScore / totalScore;
  
  let label;
  if (positiveScore > negativeScore && positiveScore > neutralScore) {
    label = 'positive';
  } else if (negativeScore > positiveScore && negativeScore > neutralScore) {
    label = 'negative';
  } else {
    label = 'neutral';
  }
  
  return { 
    label, 
    confidence: Math.max(confidence, 0.3), // Mínimo 30% de confianza
    scores: { positive: positiveScore, negative: negativeScore, neutral: neutralScore }
  };
}

// Función para mostrar el resultado del análisis
function displaySentimentResult(sentiment) {
  const resultDiv = document.getElementById('sentiment-result');
  const { label, confidence, scores } = sentiment;
  
  let emoji, color, text, bgColor;
  
  if (label === 'positive') {
    emoji = '😊';
    color = 'text-green-600';
    text = 'Positivo';
    bgColor = 'bg-green-50';
  } else if (label === 'negative') {
    emoji = '😞';
    color = 'text-red-600';
    text = 'Negativo';
    bgColor = 'bg-red-50';
  } else {
    emoji = '😐';
    color = 'text-gray-600';
    text = 'Neutral';
    bgColor = 'bg-gray-50';
  }
  
  const confidencePercent = Math.round(confidence * 100);
  const confidenceBar = Math.min(confidencePercent, 100);
  
  resultDiv.innerHTML = `
    <div class="text-center p-6 ${bgColor} rounded-lg shadow-lg">
      <div class="text-6xl mb-4">${emoji}</div>
      <h3 class="text-2xl font-bold ${color} mb-2">${text}</h3>
      <p class="text-lg text-gray-700 mb-4">Confianza: ${confidencePercent}%</p>
      
      <!-- Barra de confianza -->
      <div class="w-full bg-gray-200 rounded-full h-3 mb-4">
        <div class="${label === 'positive' ? 'bg-green-500' : label === 'negative' ? 'bg-red-500' : 'bg-gray-500'} h-3 rounded-full transition-all duration-1000" 
             style="width: ${confidenceBar}%"></div>
      </div>
      
      <!-- Detalles del análisis -->
      <div class="text-sm text-gray-600 space-y-1">
        <p>Palabras positivas: ${scores.positive}</p>
        <p>Palabras negativas: ${scores.negative}</p>
        <p>Palabras neutrales: ${scores.neutral}</p>
      </div>
      
      <!-- Mensaje personalizado -->
      <div class="mt-4 p-3 bg-white bg-opacity-50 rounded-lg">
        <p class="text-sm ${color} font-medium">
          ${getPersonalizedMessage(label, confidencePercent)}
        </p>
      </div>
    </div>
  `;
}

// Función para mensajes personalizados
function getPersonalizedMessage(label, confidence) {
  if (label === 'positive') {
    if (confidence >= 80) return '¡Excelente! Esta reseña es muy positiva.';
    if (confidence >= 60) return 'Buena reseña con sentimiento positivo.';
    return 'Reseña con tendencia positiva.';
  } else if (label === 'negative') {
    if (confidence >= 80) return 'Esta reseña expresa sentimientos muy negativos.';
    if (confidence >= 60) return 'Reseña con sentimiento negativo.';
    return 'Reseña con tendencia negativa.';
  } else {
    return 'Reseña neutral sin sentimiento marcado.';
  }
}

// Función para mostrar loading
function showLoading() {
  const resultDiv = document.getElementById('sentiment-result');
  resultDiv.innerHTML = `
    <div class="text-center p-6 bg-white rounded-lg shadow-lg">
      <div class="spinner mx-auto mb-4"></div>
      <p class="text-gray-600">Analizando sentimiento...</p>
    </div>
  `;
}

// Función para mostrar error
function showError(message) {
  const resultDiv = document.getElementById('sentiment-result');
  resultDiv.innerHTML = `
    <div class="text-center p-6 bg-red-50 rounded-lg shadow-lg">
      <div class="text-red-600 text-4xl mb-2">⚠️</div>
      <p class="text-red-600">${message}</p>
    </div>
  `;
}

// Función para mostrar indicador de escritura
function showTypingIndicator() {
  const resultDiv = document.getElementById('sentiment-result');
  resultDiv.innerHTML = `
    <div class="text-center p-6 bg-blue-50 rounded-lg shadow-lg">
      <div class="text-blue-600 text-4xl mb-2">✍️</div>
      <p class="text-blue-600">Escribiendo... Haz clic en "Analizar" cuando termines</p>
    </div>
  `;
}

// Función para resetear el resultado
function resetResult() {
  const resultDiv = document.getElementById('sentiment-result');
  resultDiv.innerHTML = `
    <div class="text-center p-6 bg-gray-50 rounded-lg">
      <div class="text-4xl mb-2">🤔</div>
      <p class="text-gray-600">Escribe una reseña para analizar</p>
    </div>
  `;
}

// Inicializar análisis de sentimiento
function initSentimentAnalysis() {
  console.log('Inicializando análisis de sentimiento...');
  
  // Cargar modelo
  loadSentimentModel();
  
  // Configurar botones
  const analyzeBtn = document.getElementById('analyze-btn');
  const clearBtn = document.getElementById('clear-btn');
  const textInput = document.getElementById('review-text');
  
  if (analyzeBtn) {
    console.log('Configurando botón de análisis...');
    analyzeBtn.addEventListener('click', async () => {
      console.log('Botón de análisis clickeado');
      const text = textInput.value.trim();
      
      if (text) {
        console.log('Analizando texto:', text);
        showLoading();
        try {
          const sentiment = await analyzeSentiment(text);
          console.log('Resultado del análisis:', sentiment);
          displaySentimentResult(sentiment);
        } catch (error) {
          console.error('Error analyzing sentiment:', error);
          showError('Error al analizar el sentimiento. Inténtalo de nuevo.');
        }
      } else {
        showError('Por favor, escribe una reseña antes de analizar.');
      }
    });
  } else {
    console.error('Botón de análisis no encontrado');
  }
  
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      textInput.value = '';
      resetResult();
    });
  }
  
  // Análisis en tiempo real mientras escribe
  if (textInput) {
    let timeoutId;
    textInput.addEventListener('input', () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const text = textInput.value.trim();
        if (text.length > 10) {
          showTypingIndicator();
        } else {
          resetResult();
        }
      }, 500);
    });
  }
}

// Exportar funciones para uso global
window.initSentimentAnalysis = initSentimentAnalysis;
window.analyzeSentiment = analyzeSentiment;
window.displaySentimentResult = displaySentimentResult;
