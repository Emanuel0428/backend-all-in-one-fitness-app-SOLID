import SubscriptionService from './SubscriptionService.js';
import SupabaseSubscriptionRepository from '../../repositories/subscription/SupabaseSubscriptionRepository.js';

/**
 * Factoría para crear servicios de suscripción con dependencias
 * Esto sigue el Principio de Inversión de Dependencias al crear y inyectar dependencias
 */
export default class SubscriptionServiceFactory {
  /**
   * Obtener una instancia del SubscriptionService con sus dependencias
   * @returns {SubscriptionService} - SubscriptionService configurado
   */
  static getSubscriptionService() {
    const subscriptionRepository = new SupabaseSubscriptionRepository();
    return new SubscriptionService(subscriptionRepository);
  }

  /**
   * Obtener una instancia del SubscriptionRepository
   * @returns {SupabaseSubscriptionRepository} - SubscriptionRepository
   */
  static getSubscriptionRepository() {
    return new SupabaseSubscriptionRepository();
  }
}
