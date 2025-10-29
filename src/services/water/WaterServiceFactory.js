import WaterService from './WaterService.js';
import SupabaseWaterRepository from '../../repositories/water/SupabaseWaterRepository.js';
import SupabaseUserRepository from '../../repositories/user/SupabaseUserRepository.js';

/**
 * Factoría para crear servicios de agua con dependencias
 * Esto sigue el Principio de Inversión de Dependencias al crear y inyectar dependencias
 */
export default class WaterServiceFactory {
  /**
   * Obtener una instancia del WaterService con sus dependencias
   * @returns {WaterService} - WaterService configurado
   */
  static getWaterService() {
    const userRepository = new SupabaseUserRepository();
    const waterRepository = new SupabaseWaterRepository();
    
    return new WaterService(userRepository, waterRepository);
  }

  /**
   * Obtener una instancia del WaterRepository
   * @returns {SupabaseWaterRepository} - WaterRepository
   */
  static getWaterRepository() {
    return new SupabaseWaterRepository();
  }
}
