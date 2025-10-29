import RMService from './RMService.js';
import RMCalculatorService from './RMCalculatorService.js';
import SupabaseRMRepository from '../../repositories/rm/SupabaseRMRepository.js';

/**
 * Factoría para crear servicios de RM con dependencias
 * Esto sigue el Principio de Inversión de Dependencias al crear y inyectar dependencias
 */
export default class RMServiceFactory {
  /**
   * Obtener una instancia del RMService con sus dependencias
   * @returns {RMService} - RMService configurado
   */
  static getRMService() {
    const rmCalculatorService = new RMCalculatorService();
    const rmRepository = new SupabaseRMRepository();
    
    return new RMService(rmCalculatorService, rmRepository);
  }

  /**
   * Obtener una instancia del RMCalculatorService
   * @returns {RMCalculatorService} - RMCalculatorService
   */
  static getRMCalculatorService() {
    return new RMCalculatorService();
  }

  /**
   * Obtener una instancia del RMRepository
   * @returns {SupabaseRMRepository} - RMRepository
   */
  static getRMRepository() {
    return new SupabaseRMRepository();
  }
}
