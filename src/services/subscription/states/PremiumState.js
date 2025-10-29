import ISubscriptionState from '../../../interfaces/subscription/ISubscriptionState.js';

/**
 * Estado de Suscripción Premium
 * Implementa los beneficios para usuarios con suscripción premium
 */
export default class PremiumState extends ISubscriptionState {
  /**
   * Los usuarios premium pueden acceder a todas las características
   * @returns {boolean} - true
   */
  canAccessPremiumFeature() {
    return true;
  }

  /**
   * Los usuarios premium pueden guardar rutinas ilimitadas
   * @returns {number} - -1 (ilimitado)
   */
  getMaxSavedRoutines() {
    return -1; // -1 representa ilimitado
  }
}
