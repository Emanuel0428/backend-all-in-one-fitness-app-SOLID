/**
 * Interface para el Repositorio de Suscripciones
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los repositorios de suscripciones deben implementar.
 */
export default class ISubscriptionRepository {
  /**
   * Obtener el estado de la suscripción de un usuario
   * @param {string} email - Email del usuario
   * @returns {Promise<Object>} - Datos de la suscripción del usuario
   */
  async getUserSubscription(email) {
    throw new Error('Method not implemented');
  }

  /**
   * Actualizar la suscripción de un usuario
   * @param {number} idusuario - ID del usuario
   * @returns {Promise<Object>} - Mensaje de éxito
   */
  async upgradeSubscription(idusuario) {
    throw new Error('Method not implemented');
  }
}
