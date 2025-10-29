import ISubscriptionState from '../../../interfaces/subscription/ISubscriptionState.js';

/**
 * Estado de Suscripción de Prueba
 * Implementa los beneficios para usuarios en período de prueba
 */
export default class TrialState extends ISubscriptionState {
  /**
   * Los usuarios en prueba pueden acceder a características premium temporalmente
   * @returns {boolean} - true
   */
  canAccessPremiumFeature() {
    return true;
  }

  /**
   * Los usuarios en prueba pueden guardar hasta 10 rutinas
   * @returns {number} - 10
   */
  getMaxSavedRoutines() {
    return 10;
  }
}
