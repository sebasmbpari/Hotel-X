/**
 * Servicio para consumir APIs externas
 * Maneja las llamadas a APIs de hoteles y ubicaciones
 */
export class ApiService {
  constructor() {
    this.baseUrl = 'https://api.example.com'; // API de ejemplo
    this.timeout = 10000; // 10 segundos
  }

  /**
   * Obtiene datos de ubicaciones desde una API externa
   * @param {string} query - Término de búsqueda
   * @returns {Promise<Array>} - Lista de ubicaciones
   */
  async getLocations(query) {
    try {
      // Simulación de API externa para ubicaciones
      const mockLocations = [
        { id: 1, name: 'Centro de la Ciudad', country: 'México', city: 'Ciudad de México' },
        { id: 2, name: 'Zona Rosa', country: 'México', city: 'Ciudad de México' },
        { id: 3, name: 'Polanco', country: 'México', city: 'Ciudad de México' },
        { id: 4, name: 'Condesa', country: 'México', city: 'Ciudad de México' },
        { id: 5, name: 'Roma Norte', country: 'México', city: 'Ciudad de México' }
      ];

      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 500));

      return mockLocations.filter(location => 
        location.name.toLowerCase().includes(query.toLowerCase()) ||
        location.city.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      console.error('Error fetching locations:', error);
      throw new Error('No se pudieron cargar las ubicaciones');
    }
  }

  /**
   * Obtiene datos del clima desde una API externa
   * @param {string} city - Ciudad para consultar el clima
   * @returns {Promise<Object>} - Datos del clima
   */
  async getWeather(city) {
    try {
      // Simulación de API de clima
      const mockWeather = {
        temperature: Math.floor(Math.random() * 15) + 20, // 20-35°C
        condition: ['Soleado', 'Parcialmente nublado', 'Nublado'][Math.floor(Math.random() * 3)],
        humidity: Math.floor(Math.random() * 30) + 40, // 40-70%
        windSpeed: Math.floor(Math.random() * 10) + 5 // 5-15 km/h
      };

      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 800));

      return mockWeather;
    } catch (error) {
      console.error('Error fetching weather:', error);
      throw new Error('No se pudo obtener la información del clima');
    }
  }

  /**
   * Obtiene datos de atracciones turísticas cercanas
   * @param {number} lat - Latitud
   * @param {number} lng - Longitud
   * @returns {Promise<Array>} - Lista de atracciones
   */
  async getNearbyAttractions(lat, lng) {
    try {
      // Simulación de API de atracciones
      const mockAttractions = [
        { name: 'Museo Nacional de Arte', distance: '0.5 km', rating: 4.5 },
        { name: 'Palacio de Bellas Artes', distance: '1.2 km', rating: 4.7 },
        { name: 'Zócalo', distance: '1.8 km', rating: 4.3 },
        { name: 'Parque Chapultepec', distance: '2.5 km', rating: 4.6 },
        { name: 'Torre Latinoamericana', distance: '0.8 km', rating: 4.4 }
      ];

      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 600));

      return mockAttractions;
    } catch (error) {
      console.error('Error fetching attractions:', error);
      throw new Error('No se pudieron cargar las atracciones cercanas');
    }
  }

  /**
   * Envía datos de reserva a una API externa
   * @param {Object} bookingData - Datos de la reserva
   * @returns {Promise<Object>} - Confirmación de la reserva
   */
  async submitBooking(bookingData) {
    try {
      // Simulación de envío de reserva
      const mockResponse = {
        id: 'BK' + Date.now(),
        status: 'confirmed',
        confirmationCode: Math.random().toString(36).substr(2, 8).toUpperCase(),
        total: bookingData.total,
        checkIn: bookingData.checkIn,
        checkOut: bookingData.checkOut
      };

      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 1000));

      return mockResponse;
    } catch (error) {
      console.error('Error submitting booking:', error);
      throw new Error('No se pudo procesar la reserva');
    }
  }

  /**
   * Obtiene datos de disponibilidad de habitaciones
   * @param {Object} searchParams - Parámetros de búsqueda
   * @returns {Promise<Array>} - Lista de habitaciones disponibles
   */
  async getRoomAvailability(searchParams) {
    try {
      // Simulación de API de disponibilidad
      const mockRooms = [
        { id: 1, type: 'standard', available: true, price: 129 },
        { id: 2, type: 'deluxe', available: true, price: 199 },
        { id: 3, type: 'suite', available: false, price: 349 },
        { id: 4, type: 'presidential', available: true, price: 899 }
      ];

      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 700));

      return mockRooms.filter(room => room.available);
    } catch (error) {
      console.error('Error fetching room availability:', error);
      throw new Error('No se pudo verificar la disponibilidad');
    }
  }
}

// Instancia singleton del servicio
export const apiService = new ApiService();

