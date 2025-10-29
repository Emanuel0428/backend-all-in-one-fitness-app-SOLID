/**
 * Interfaz para el estado de una notificación
 */
export default class INotificationState {
  /**
   * Marcar notificación como leída
   * @param {Object} notification - Objeto de notificación
   * @returns {Promise<Object>} - Notificación actualizada
   */
  async markAsRead(notification) {
    throw new Error('Method not implemented');
  }

  /**
   * Archivar notificación
   * @param {Object} notification - Objeto de notificación
   * @returns {Promise<Object>} - Notificación actualizada
   */
  async archive(notification) {
    throw new Error('Method not implemented');
  }

  /**
   * Eliminar notificación
   * @param {Object} notification - Objeto de notificación
   * @returns {Promise<Object>} - Resultado de la eliminación
   */
  async delete(notification) {
    throw new Error('Method not implemented');
  }

  /**
   * Enviar notificación
   * @param {Object} notification - Objeto de notificación
   * @returns {Promise<Object>} - Notificación actualizada
   */
  async send(notification) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener el estado actual
   * @returns {string} - Nombre del estado
   */
  getStateName() {
    throw new Error('Method not implemented');
  }

  /**
   * Verificar si la transición es válida
   * @param {string} targetState - Estado destino
   * @returns {boolean} - True si la transición es válida
   */
  canTransitionTo(targetState) {
    throw new Error('Method not implemented');
  }
}
