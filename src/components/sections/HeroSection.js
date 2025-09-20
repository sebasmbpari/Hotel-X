/**
 * Sección Hero principal del landing
 * Incluye CTA y formulario de búsqueda
 */
export function HeroSection() {
  return `
    <section class="gradient-bg min-h-screen flex items-center relative overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 left-0 w-full h-full bg-black bg-opacity-20"></div>
      </div>
      
      <div class="container mx-auto px-4 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div class="text-white">
            <h1 class="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Descubre el
              <span class="text-gradient">Lujo</span>
              en Hotel X
            </h1>
            <p class="text-xl md:text-2xl mb-8 text-gray-200">
              Experimenta la hospitalidad de clase mundial con nuestras ofertas exclusivas
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <button class="btn-primary text-lg px-8 py-4" onclick="openBookingModal()">
                Reservar Ahora
              </button>
              <button class="btn-secondary text-lg px-8 py-4" onclick="scrollToOffers()">
                Ver Ofertas
              </button>
            </div>
          </div>
          
          <!-- Search Form -->
          <div class="bg-white rounded-2xl p-8 shadow-2xl">
            <h3 class="text-2xl font-bold text-gray-800 mb-6 text-center">
              Encuentra tu Oferta Perfecta
            </h3>
            <form id="search-form" class="space-y-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Fecha de Entrada</label>
                  <input 
                    type="date" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent"
                    required
                  >
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Fecha de Salida</label>
                  <input 
                    type="date" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent"
                    required
                  >
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Huéspedes</label>
                  <select class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent">
                    <option value="1">1 Huésped</option>
                    <option value="2">2 Huéspedes</option>
                    <option value="3">3 Huéspedes</option>
                    <option value="4">4 Huéspedes</option>
                    <option value="5+">5+ Huéspedes</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Habitaciones</label>
                  <select class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent">
                    <option value="1">1 Habitación</option>
                    <option value="2">2 Habitaciones</option>
                    <option value="3">3 Habitaciones</option>
                    <option value="4">4+ Habitaciones</option>
                  </select>
                </div>
              </div>
              
              <button type="submit" class="w-full btn-primary text-lg py-4">
                Buscar Ofertas
              </button>
            </form>
          </div>
        </div>
      </div>
      
      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>

    <script type="module">
      import { apiService } from '../../services/ApiService.js';
      
      // Manejar formulario de búsqueda
      document.getElementById('search-form')?.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const checkIn = formData.get('checkIn') || this.querySelector('input[type="date"]').value;
        const checkOut = formData.get('checkOut') || this.querySelectorAll('input[type="date"]')[1].value;
        const guests = this.querySelector('select').value;
        
        console.log('Búsqueda realizada:', { checkIn, checkOut, guests });
        
        // Simular búsqueda con API
        try {
          showSearchLoading();
          const locations = await apiService.getLocations('Ciudad de México');
          const weather = await apiService.getWeather('Ciudad de México');
          const rooms = await apiService.getRoomAvailability({ checkIn, checkOut, guests });
          
          console.log('Resultados de búsqueda:', { locations, weather, rooms });
          showSearchResults({ locations, weather, rooms });
          
          // Redirigir a ofertas después de 2 segundos
          setTimeout(() => {
            window.location.href = '/ofertas';
          }, 2000);
          
        } catch (error) {
          console.error('Error en búsqueda:', error);
          showSearchError();
        }
      });

      // Función para mostrar loading de búsqueda
      function showSearchLoading() {
        const form = document.getElementById('search-form');
        const button = form.querySelector('button[type="submit"]');
        button.innerHTML = '🔍 Buscando...';
        button.disabled = true;
      }

      // Función para mostrar resultados
      function showSearchResults(data) {
        const form = document.getElementById('search-form');
        const button = form.querySelector('button[type="submit"]');
        button.innerHTML = '✅ ¡Encontrados! Redirigiendo...';
        
        // Mostrar notificación
        showNotification('Encontradas ' + data.rooms.length + ' habitaciones disponibles', 'success');
      }

      // Función para mostrar error
      function showSearchError() {
        const form = document.getElementById('search-form');
        const button = form.querySelector('button[type="submit"]');
        button.innerHTML = '❌ Error - Inténtalo de nuevo';
        button.disabled = false;
        
        showNotification('Error en la búsqueda. Inténtalo de nuevo.', 'error');
      }

      // Función para mostrar notificaciones
      function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        let bgColor = 'bg-blue-500 text-white';
        if (type === 'success') bgColor = 'bg-green-500 text-white';
        if (type === 'error') bgColor = 'bg-red-500 text-white';
        
        notification.className = 'fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ' + bgColor;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
          notification.remove();
        }, 3000);
      }

      // Función para scroll a ofertas
      function scrollToOffers() {
        const offersSection = document.querySelector('#offers-section');
        if (offersSection) {
          offersSection.scrollIntoView({ behavior: 'smooth' });
        } else {
          // Si no está en la página actual, navegar a ofertas
          window.location.href = '/ofertas';
        }
      }

      // Función para abrir modal de reserva rápida
      function openBookingModal() {
        showQuickBookingModal();
      }

      // Función para mostrar modal de reserva rápida
      function showQuickBookingModal() {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = 
          '<div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">' +
            '<div class="flex justify-between items-center mb-6">' +
              '<h3 class="text-2xl font-bold text-gray-800">Reserva Rápida</h3>' +
              '<button onclick="closeQuickBookingModal()" class="text-gray-500 hover:text-gray-700">' +
                '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
                  '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>' +
                '</svg>' +
              '</button>' +
            '</div>' +
            
            '<form id="quick-booking-form" class="space-y-4">' +
              '<div class="grid grid-cols-2 gap-4">' +
                '<div>' +
                  '<label class="block text-sm font-medium text-gray-700 mb-2">Entrada</label>' +
                  '<input type="date" name="checkIn" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent">' +
                '</div>' +
                '<div>' +
                  '<label class="block text-sm font-medium text-gray-700 mb-2">Salida</label>' +
                  '<input type="date" name="checkOut" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent">' +
                '</div>' +
              '</div>' +
              
              '<div class="grid grid-cols-2 gap-4">' +
                '<div>' +
                  '<label class="block text-sm font-medium text-gray-700 mb-2">Huéspedes</label>' +
                  '<select name="guests" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent">' +
                    '<option value="1">1 Huésped</option>' +
                    '<option value="2">2 Huéspedes</option>' +
                    '<option value="3">3 Huéspedes</option>' +
                    '<option value="4">4 Huéspedes</option>' +
                  '</select>' +
                '</div>' +
                '<div>' +
                  '<label class="block text-sm font-medium text-gray-700 mb-2">Habitaciones</label>' +
                  '<select name="rooms" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-hotel-gold focus:border-transparent">' +
                    '<option value="1">1 Habitación</option>' +
                    '<option value="2">2 Habitaciones</option>' +
                    '<option value="3">3 Habitaciones</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +
              
              '<div class="bg-hotel-gold bg-opacity-10 p-4 rounded-lg">' +
                '<p class="text-sm text-gray-700 mb-2">💡 <strong>Reserva Rápida</strong></p>' +
                '<p class="text-xs text-gray-600">Te mostraremos las mejores ofertas disponibles para tus fechas seleccionadas.</p>' +
              '</div>' +
              
              '<div class="flex space-x-4">' +
                '<button type="button" onclick="closeQuickBookingModal()" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-all duration-300">' +
                  'Cancelar' +
                '</button>' +
                '<button type="submit" class="flex-1 btn-primary">' +
                  'Buscar Ofertas' +
                '</button>' +
              '</div>' +
            '</form>' +
          '</div>';
        
        document.body.appendChild(modal);
        
        // Manejar envío del formulario
        document.getElementById('quick-booking-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          await processQuickBooking();
        });
      }

      // Función para cerrar modal de reserva rápida
      window.closeQuickBookingModal = function() {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) {
          modal.remove();
        }
      };

      // Función para procesar reserva rápida
      async function processQuickBooking() {
        const form = document.getElementById('quick-booking-form');
        const formData = new FormData(form);
        
        const searchData = {
          checkIn: formData.get('checkIn'),
          checkOut: formData.get('checkOut'),
          guests: formData.get('guests'),
          rooms: formData.get('rooms')
        };
        
        try {
          // Mostrar loading
          const submitBtn = form.querySelector('button[type="submit"]');
          const originalText = submitBtn.textContent;
          submitBtn.textContent = '🔍 Buscando...';
          submitBtn.disabled = true;
          
          // Simular búsqueda con API
          const locations = await apiService.getLocations('Ciudad de México');
          const weather = await apiService.getWeather('Ciudad de México');
          const rooms = await apiService.getRoomAvailability(searchData);
          
          console.log('Búsqueda rápida realizada:', { locations, weather, rooms });
          
          // Mostrar éxito
          submitBtn.textContent = '✅ ¡Encontradas!';
          showNotification('Encontradas ' + rooms.length + ' habitaciones disponibles', 'success');
          
          // Cerrar modal y redirigir después de 2 segundos
          setTimeout(() => {
            closeQuickBookingModal();
            window.location.href = '/ofertas';
          }, 2000);
          
        } catch (error) {
          console.error('Error en búsqueda rápida:', error);
          showNotification('Error en la búsqueda. Inténtalo de nuevo.', 'error');
          
          // Restaurar botón
          const submitBtn = form.querySelector('button[type="submit"]');
          submitBtn.textContent = 'Buscar Ofertas';
          submitBtn.disabled = false;
        }
      }

      // Hacer funciones globales
      window.scrollToOffers = scrollToOffers;
      window.openBookingModal = openBookingModal;
    </script>
  `
}

