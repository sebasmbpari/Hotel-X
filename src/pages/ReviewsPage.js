import { ReviewsHeader } from '../components/ReviewsHeader.js'
import { SentimentAnalyzer } from '../components/SentimentAnalyzer.js'
import { ReviewsGrid } from '../components/ReviewsGrid.js'

/**
 * Página de reseñas con análisis de sentimiento
 * Incluye funcionalidad de IA para analizar reseñas
 */
export function ReviewsPage() {
  return `
    <div class="bg-gray-50 min-h-screen">
      ${ReviewsHeader()}
      
      <div class="container mx-auto px-4 py-12">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Análisis de Sentimiento -->
          <div class="lg:col-span-1">
            ${SentimentAnalyzer()}
          </div>
          
          <!-- Reseñas -->
          <div class="lg:col-span-2">
            ${ReviewsGrid()}
          </div>
        </div>
      </div>
    </div>

    <script>
      // Función para analizar sentimiento
      function analyzeSentiment(text) {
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
        
        const cleanText = text.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
        const words = cleanText.split(' ');
        
        let positiveScore = 0;
        let negativeScore = 0;
        
        words.forEach(word => {
          if (positiveWords.some(pw => word.includes(pw))) positiveScore++;
          if (negativeWords.some(nw => word.includes(nw))) negativeScore++;
        });
        
        const totalScore = positiveScore + negativeScore;
        if (totalScore === 0) return { label: 'neutral', confidence: 0.3 };
        
        const confidence = Math.abs(positiveScore - negativeScore) / totalScore;
        const label = positiveScore > negativeScore ? 'positive' : 'negative';
        
        return { 
          label, 
          confidence: Math.max(confidence, 0.3),
          scores: { positive: positiveScore, negative: negativeScore, neutral: 0 }
        };
      }

      // Función para mostrar resultado
      function displayResult(sentiment) {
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
        
        resultDiv.innerHTML = 
          '<div class="text-center p-6 ' + bgColor + ' rounded-lg shadow-lg">' +
            '<div class="text-6xl mb-4">' + emoji + '</div>' +
            '<h3 class="text-2xl font-bold ' + color + ' mb-2">' + text + '</h3>' +
            '<p class="text-lg text-gray-700 mb-4">Confianza: ' + confidencePercent + '%</p>' +
            '<div class="w-full bg-gray-200 rounded-full h-3 mb-4">' +
              '<div class="' + (label === 'positive' ? 'bg-green-500' : label === 'negative' ? 'bg-red-500' : 'bg-gray-500') + ' h-3 rounded-full transition-all duration-1000" style="width: ' + confidencePercent + '%"></div>' +
            '</div>' +
            '<div class="text-sm text-gray-600 space-y-1">' +
              '<p>Palabras positivas: ' + scores.positive + '</p>' +
              '<p>Palabras negativas: ' + scores.negative + '</p>' +
            '</div>' +
          '</div>';
      }

      // Función para mostrar loading
      function showLoading() {
        const resultDiv = document.getElementById('sentiment-result');
        resultDiv.innerHTML = 
          '<div class="text-center p-6 bg-white rounded-lg shadow-lg">' +
            '<div class="spinner mx-auto mb-4"></div>' +
            '<p class="text-gray-600">Analizando sentimiento...</p>' +
          '</div>';
      }

      // Función para resetear
      function resetResult() {
        const resultDiv = document.getElementById('sentiment-result');
        resultDiv.innerHTML = 
          '<div class="text-center p-6 bg-gray-50 rounded-lg">' +
            '<div class="text-4xl mb-2">🤔</div>' +
            '<p class="text-gray-600">Escribe una reseña para analizar</p>' +
          '</div>';
      }

      // Inicializar cuando se carga la página
      document.addEventListener('DOMContentLoaded', function() {
        console.log('Inicializando análisis de sentimiento...');
        
        const analyzeBtn = document.getElementById('analyze-btn');
        const clearBtn = document.getElementById('clear-btn');
        const textInput = document.getElementById('review-text');
        
        if (analyzeBtn) {
          analyzeBtn.addEventListener('click', function() {
            console.log('Botón clickeado!');
            const text = textInput.value.trim();
            
            if (text) {
              console.log('Analizando:', text);
              showLoading();
              
              setTimeout(() => {
                const sentiment = analyzeSentiment(text);
                console.log('Resultado:', sentiment);
                displayResult(sentiment);
              }, 1000);
            } else {
              alert('Por favor, escribe una reseña antes de analizar.');
            }
          });
        }
        
        if (clearBtn) {
          clearBtn.addEventListener('click', function() {
            textInput.value = '';
            resetResult();
          });
        }
      });
    </script>
  `
}
