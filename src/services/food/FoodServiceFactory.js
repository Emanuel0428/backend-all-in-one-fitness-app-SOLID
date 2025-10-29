import FoodService from './FoodService.js';
import FatSecretApiService from './FatSecretApiService.js';
import FoodDescriptionParser from './FoodDescriptionParser.js';
import SupabaseFoodRepository from '../../repositories/food/SupabaseFoodRepository.js';
import SupabaseUserRepository from '../../repositories/user/SupabaseUserRepository.js';

/**
 * Factoría para crear servicios de alimentos con dependencias
 * Esto sigue el Principio de Inversión de Dependencias al crear y inyectar dependencias
 */
export default class FoodServiceFactory {
  /**
   * Obtener una instancia del FoodService con sus dependencias
   * @returns {FoodService} - FoodService configurado
   */
  static getFoodService() {
    const userRepository = new SupabaseUserRepository();
    const foodRepository = new SupabaseFoodRepository();
    const externalFoodApiService = new FatSecretApiService();
    const foodDescriptionParser = new FoodDescriptionParser();
    
    return new FoodService(
      userRepository, 
      foodRepository, 
      externalFoodApiService, 
      foodDescriptionParser
    );
  }

  /**
   * Obtener una instancia del FoodRepository
   * @returns {SupabaseFoodRepository} - FoodRepository
   */
  static getFoodRepository() {
    return new SupabaseFoodRepository();
  }

  /**
   * Obtener una instancia del ExternalFoodApiService
   * @returns {FatSecretApiService} - ExternalFoodApiService
   */
  static getExternalFoodApiService() {
    return new FatSecretApiService();
  }

  /**
   * Obtener una instancia del FoodDescriptionParser
   * @returns {FoodDescriptionParser} - FoodDescriptionParser
   */
  static getFoodDescriptionParser() {
    return new FoodDescriptionParser();
  }
}
