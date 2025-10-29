import ISubscriptionState from '../../../interfaces/subscription/ISubscriptionState.js';

/**
 * Estado de Suscripción Gratuita
 * Implementa las restricciones para usuarios con suscripción gratuita
 */
export default class FreeState extends ISubscriptionState {
  /**
   * Los usuarios gratuitos no pueden acceder a características premium
   * @returns {boolean} - false
   */
  canAccessPremiumFeature() {
    return false;
  }

  /**
   * Los usuarios gratuitos pueden guardar máximo 3 rutinas
   * @returns {number} - 3
   */
  getMaxSavedRoutines() {
    return 3;
  }
}
