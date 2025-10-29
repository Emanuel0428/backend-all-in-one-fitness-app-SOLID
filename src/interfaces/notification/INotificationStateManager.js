/**
 * Interfaz para el gestor de estados de notificaciones
 */
export default class INotificationStateManager {
  /**
   * Cambiar el estado de una notificación
   * @param {Object} notification - Objeto de notificación
   * @param {string} newState - Nuevo estado
   * @returns {Promise<Object>} - Notificación con nuevo estado
   */
  async changeState(notification, newState) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener el estado actual de una notificación
   * @param {Object} notification - Objeto de notificación
   * @returns {INotificationState} - Estado actual
   */
  getCurrentState(notification) {
    throw new Error('Method not implemented');
  }

  /**
   * Verificar si una transición es válida
   * @param {string} currentState - Estado actual
   * @param {string} targetState - Estado destino
   * @returns {boolean} - True si la transición es válida
   */
  isValidTransition(currentState, targetState) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener todos los estados disponibles
   * @returns {Array<string>} - Lista de estados disponibles
   */
  getAvailableStates() {
    throw new Error('Method not implemented');
  }
}
