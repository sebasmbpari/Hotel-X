/**
 * Servicio de análisis de sentimiento con TensorFlow.js
 * Proporciona funcionalidades de IA para análisis de texto
 */
export class SentimentService {
  constructor() {
    this.model = null;
    this.isModelLoaded = false;
    this.vocabulary = this.buildVocabulary();
  }

  /**
   * Construye un vocabulario básico para análisis de sentimiento
   * @returns {Object} - Vocabulario con palabras positivas y negativas
   */
  buildVocabulary() {
    return {
      positive: [
        'excelente', 'fantástico', 'maravilloso', 'perfecto', 'increíble', 'genial',
        'bueno', 'recomiendo', 'satisfecho', 'feliz', 'contento', 'agradable',
        'hermoso', 'bonito', 'lindo', 'espectacular', 'impresionante', 'sorprendente',
        'delicioso', 'divino', 'exquisito', 'magnífico', 'sublime', 'extraordinario',
        'amable', 'atento', 'servicial', 'profesional', 'cordial', 'simpático',
        'limpio', 'ordenado', 'cómodo', 'acogedor', 'espacioso', 'moderno',
        'rápido', 'eficiente', 'puntual', 'confiable', 'seguro', 'tranquilo'
      ],
      negative: [
        'terrible', 'malo', 'horrible', 'pésimo', 'decepcionante', 'frustrante',
        'odio', 'nunca', 'evitar', 'problema', 'error', 'falla', 'defecto',
        'sucio', 'desordenado', 'incómodo', 'pequeño', 'viejo', 'anticuado',
        'lento', 'ineficiente', 'tardado', 'retraso', 'espera', 'colas',
        'ruidoso', 'molesto', 'irritante', 'desagradable', 'feo', 'horroroso',
        'caro', 'costoso', 'sobreprecio', 'estafa', 'engaño', 'mentira',
        'grosero', 'maleducado', 'desatento', 'poco profesional', 'hostil'
      ],
      neutral: [
        'normal', 'regular', 'promedio', 'estándar', 'típico', 'común',
        'aceptable', 'tolerable', 'pasable', 'decente', 'correcto', 'básico'
      ]
    };
  }

  /**
   * Carga el modelo de análisis de sentimiento
   * @returns {Promise<boolean>} - True si el modelo se cargó correctamente
   */
  async loadModel() {
    try {
      // En un proyecto real, aquí cargarías un modelo pre-entrenado de TensorFlow.js
      // Por ahora, simulamos la carga del modelo
      console.log('Cargando modelo de análisis de sentimiento...');
      
      // Simular tiempo de carga
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      this.isModelLoaded = true;
      console.log('Modelo cargado exitosamente');
      return true;
    } catch (error) {
      console.error('Error cargando modelo:', error);
      return false;
    }
  }

  /**
   * Analiza el sentimiento de un texto
   * @param {string} text - Texto a analizar
   * @returns {Promise<Object>} - Resultado del análisis
   */
  async analyzeSentiment(text) {
    if (!this.isModelLoaded) {
      await this.loadModel();
    }

    try {
      const words = this.preprocessText(text);
      const sentiment = this.classifySentiment(words);
      const confidence = this.calculateConfidence(words, sentiment);
      
      return {
        label: sentiment,
        confidence: confidence,
        words: words,
        analysis: this.getDetailedAnalysis(words)
      };
    } catch (error) {
      console.error('Error analyzing sentiment:', error);
      throw new Error('Error al analizar el sentimiento');
    }
  }

  /**
   * Preprocesa el texto para análisis
   * @param {string} text - Texto original
   * @returns {Array} - Array de palabras procesadas
   */
  preprocessText(text) {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, '') // Remover puntuación
      .split(/\s+/)
      .filter(word => word.length > 2); // Filtrar palabras muy cortas
  }

  /**
   * Clasifica el sentimiento basado en el vocabulario
   * @param {Array} words - Array de palabras
   * @returns {string} - Sentimiento clasificado
   */
  classifySentiment(words) {
    let positiveScore = 0;
    let negativeScore = 0;
    let neutralScore = 0;

    words.forEach(word => {
      if (this.vocabulary.positive.some(pw => word.includes(pw))) {
        positiveScore++;
      }
      if (this.vocabulary.negative.some(nw => word.includes(nw))) {
        negativeScore++;
      }
      if (this.vocabulary.neutral.some(nw => word.includes(nw))) {
        neutralScore++;
      }
    });

    const totalScore = positiveScore + negativeScore + neutralScore;
    
    if (totalScore === 0) return 'neutral';
    
    if (positiveScore > negativeScore && positiveScore > neutralScore) {
      return 'positive';
    } else if (negativeScore > positiveScore && negativeScore > neutralScore) {
      return 'negative';
    } else {
      return 'neutral';
    }
  }

  /**
   * Calcula la confianza del análisis
   * @param {Array} words - Array de palabras
   * @param {string} sentiment - Sentimiento clasificado
   * @returns {number} - Nivel de confianza (0-1)
   */
  calculateConfidence(words, sentiment) {
    const relevantWords = words.filter(word => {
      return this.vocabulary[sentiment].some(vocabWord => word.includes(vocabWord));
    });

    const confidence = Math.min(relevantWords.length / Math.max(words.length, 1), 1);
    return Math.max(confidence, 0.3); // Mínimo 30% de confianza
  }

  /**
   * Obtiene un análisis detallado del texto
   * @param {Array} words - Array de palabras
   * @returns {Object} - Análisis detallado
   */
  getDetailedAnalysis(words) {
    const analysis = {
      positiveWords: [],
      negativeWords: [],
      neutralWords: [],
      wordCount: words.length,
      sentimentScore: 0
    };

    words.forEach(word => {
      if (this.vocabulary.positive.some(pw => word.includes(pw))) {
        analysis.positiveWords.push(word);
        analysis.sentimentScore += 1;
      }
      if (this.vocabulary.negative.some(nw => word.includes(nw))) {
        analysis.negativeWords.push(word);
        analysis.sentimentScore -= 1;
      }
      if (this.vocabulary.neutral.some(nw => word.includes(nw))) {
        analysis.neutralWords.push(word);
      }
    });

    return analysis;
  }

  /**
   * Obtiene estadísticas de sentimiento de múltiples textos
   * @param {Array} texts - Array de textos
   * @returns {Promise<Object>} - Estadísticas agregadas
   */
  async getSentimentStats(texts) {
    const results = await Promise.all(
      texts.map(text => this.analyzeSentiment(text))
    );

    const stats = {
      total: results.length,
      positive: results.filter(r => r.label === 'positive').length,
      negative: results.filter(r => r.label === 'negative').length,
      neutral: results.filter(r => r.label === 'neutral').length,
      averageConfidence: results.reduce((sum, r) => sum + r.confidence, 0) / results.length
    };

    stats.positivePercentage = (stats.positive / stats.total) * 100;
    stats.negativePercentage = (stats.negative / stats.total) * 100;
    stats.neutralPercentage = (stats.neutral / stats.total) * 100;

    return stats;
  }
}

// Instancia singleton del servicio
export const sentimentService = new SentimentService();

