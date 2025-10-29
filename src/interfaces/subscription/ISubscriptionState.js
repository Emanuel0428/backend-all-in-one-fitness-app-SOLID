/**
 * Interface para el Estado de Suscripción
 * Define el contrato que deben implementar todos los estados de suscripción
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los estados de suscripción deben implementar.
 */
export default class ISubscriptionState {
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
