import ISubscriptionService from '../../interfaces/subscription/ISubscriptionService.js';
import ISubscriptionState from '../../interfaces/subscription/ISubscriptionState.js';
import { FreeState, PremiumState, TrialState } from './states/index.js';
import { NotFoundError, ValidationError } from '../../utils/errors.js';

/**
 * Implementación del Servicio de Suscripción con Patrón State
 */
export default class SubscriptionService extends ISubscriptionService {
  /**
   * Constructor para SubscriptionService
   * @param {Object} subscriptionRepository - Repositorio para persistencia de datos de suscripción
   */
  constructor(subscriptionRepository) {
    super();
    this.subscriptionRepository = subscriptionRepository;
    this.state = new FreeState(); // Estado inicial por defecto
  }

  /**
   * Establecer el estado actual de la suscripción
   * @param {ISubscriptionState} state - Nuevo estado de suscripción
   */
  setState(state) {
    if (!(state instanceof ISubscriptionState)) {
      throw new ValidationError('El estado debe implementar ISubscriptionState');
    }
    this.state = state;
  }

  /**
   * Verificar si el usuario puede acceder a características premium
   * @returns {boolean} - true si puede acceder, false en caso contrario
   */
  canAccessPremiumFeature() {
    return this.state.canAccessPremiumFeature();
  }

  /**
   * Obtener el número máximo de rutinas guardadas permitidas
   * @returns {number} - Número máximo de rutinas guardadas
   */
  getMaxSavedRoutines() {
    return this.state.getMaxSavedRoutines();
  }

  /**
   * Obtener el estado de la suscripción de un usuario
   * @param {string} email - Correo electrónico del usuario
   * @returns {Promise<Object>} - Datos de la suscripción del usuario
   */
  async getUserSubscription(email) {
    try {
      const subscriptionData = await this.subscriptionRepository.getUserSubscription(email);
      
      // Establecer el estado apropiado basado en los datos de suscripción
      this._setStateFromSubscriptionData(subscriptionData);
      
      return subscriptionData;
    } catch (error) {
      if (error.message === 'Usuario no encontrado') {
        throw new NotFoundError('Usuario no encontrado');
      }
      throw error;
    }
  }

  /**
   * Establecer el estado de suscripción basado en los datos del usuario
   * @param {Object} subscriptionData - Datos de suscripción del usuario
   * @private
   */
  _setStateFromSubscriptionData(subscriptionData) {
    const { Suscripcion } = subscriptionData;
    
    if (Suscripcion === true) {
      this.setState(new PremiumState());
    } else if (Suscripcion === false) {
      // Aquí podrías agregar lógica para detectar si es un trial
      // Por ahora, asumimos que false significa free
      this.setState(new FreeState());
    } else {
      // Estado por defecto
      this.setState(new FreeState());
    }
  }

  /**
   * Actualizar la suscripción de un usuario
   * @param {number} idusuario - ID del usuario
   * @returns {Promise<Object>} - Mensaje de éxito
   */
  async upgradeSubscription(idusuario) {
    try {
      const result = await this.subscriptionRepository.upgradeSubscription(idusuario);
      
      // Actualizar el estado a Premium después de la actualización exitosa
      this.setState(new PremiumState());
      
      return result;
    } catch (error) {
      if (error.message.includes('número válido')) {
        throw new ValidationError(error.message);
      }
      throw error;
    }
  }
}
