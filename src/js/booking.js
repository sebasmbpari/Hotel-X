/**
 * Script global para manejo de reservas con APIs
 */
import { apiService } from '../services/ApiService.js';

// Función global para manejar reservas
window.handleBooking = async function(offerId, title, price) {
  console.log('Iniciando reserva:', { offerId, title, price });
  
  try {
    showBookingModal(offerId, title, price);
  } catch (error) {
    console.error('Error al abrir modal de reserva:', error);
    showNotification('Error al abrir el formulario de reserva', 'error');
  }
};

// Función para mostrar modal de reserva
function showBookingModal(offerId, title, price) {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
  modal.innerHTML = `
    <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
      <div class="flex justify-between items-center mb-6">
        <h3 class="text-2xl font-bold text-gray-800">Reservar: ${title}</h3>
        <button onclick="closeBookingModal()" class="text-gray-500 hover:text-gray-700">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      
      <form id="booking-form" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Fecha de Entrada</label>
          <input type="date" name="checkIn" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent">
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Fecha de Salida</label>
          <input type="date" name="checkOut" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent">
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Huéspedes</label>
          <select name="guests" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent">
            <option value="1">1 Huésped</option>
            <option value="2">2 Huéspedes</option>
            <option value="3">3 Huéspedes</option>
            <option value="4">4 Huéspedes</option>
          </select>
        </div>
        
        <div class="bg-gray-50 p-4 rounded-lg">
          <div class="flex justify-between items-center">
            <span class="text-lg font-semibold">Total:</span>
            <span class="text-2xl font-bold text-hotel-gold">$${price}</span>
          </div>
        </div>
        
        <div class="flex space-x-4">
          <button type="button" onclick="closeBookingModal()" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-all duration-300">
            Cancelar
          </button>
          <button type="submit" class="flex-1 btn-primary">
            Confirmar Reserva
          </button>
        </div>
      </form>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Manejar envío del formulario
  document.getElementById('booking-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    await submitBooking(offerId, title, price);
  });
}

// Función para cerrar modal
window.closeBookingModal = function() {
  const modal = document.querySelector('.fixed.inset-0');
  if (modal) {
    modal.remove();
  }
};

// Función para enviar reserva
async function submitBooking(offerId, title, price) {
  const form = document.getElementById('booking-form');
  const formData = new FormData(form);
  
  const bookingData = {
    offerId,
    title,
    price,
    checkIn: formData.get('checkIn'),
    checkOut: formData.get('checkOut'),
    guests: formData.get('guests'),
    total: price
  };
  
  try {
    // Mostrar loading
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = '🔄 Procesando...';
    submitBtn.disabled = true;
    
    // Enviar a API
    const result = await apiService.submitBooking(bookingData);
    
    console.log('Reserva confirmada:', result);
    
    // Mostrar éxito
    submitBtn.textContent = '✅ ¡Reservado!';
    showNotification(`¡Reserva confirmada! Código: ${result.confirmationCode}`, 'success');
    
    // Cerrar modal después de 2 segundos
    setTimeout(() => {
      closeBookingModal();
    }, 2000);
    
  } catch (error) {
    console.error('Error al procesar reserva:', error);
    showNotification('Error al procesar la reserva. Inténtalo de nuevo.', 'error');
    
    // Restaurar botón
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Confirmar Reserva';
    submitBtn.disabled = false;
  }
}

// Función para mostrar notificaciones
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
    type === 'success' ? 'bg-green-500 text-white' : 
    type === 'error' ? 'bg-red-500 text-white' : 
    'bg-blue-500 text-white'
  }`;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 5000);
}

// Función global para abrir modal de reserva (compatibilidad)
window.openBookingModal = function() {
  showNotification('Selecciona una oferta para reservar', 'info');
};
