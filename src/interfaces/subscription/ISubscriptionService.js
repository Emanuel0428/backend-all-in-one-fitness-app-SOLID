/**
 * Interface para el Servicio de Suscripciones
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los servicios de suscripciones deben implementar.
 */
export default class ISubscriptionService {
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

  /**
   * Verificar si el usuario puede acceder a características premium
   * @returns {boolean} - true si puede acceder, false en caso contrario
   */
  canAccessPremiumFeature() {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener el número máximo de rutinas guardadas permitidas
   * @returns {number} - Número máximo de rutinas guardadas
   */
  getMaxSavedRoutines() {
    throw new Error('Method not implemented');
  }
}
