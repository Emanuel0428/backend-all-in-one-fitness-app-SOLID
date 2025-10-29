import OpenAIFoodAnalysisService from './OpenAIFoodAnalysisService.js';
import ImageProcessingService from './ImageProcessingService.js';
import FoodResponseFormatter from './FoodResponseFormatter.js';

/**
 * Factoría para crear servicios de búsqueda de alimentos IA con dependencias
 * Esto sigue el Principio de Inversión de Dependencias al crear y inyectar dependencias
 */
export default class FoodSearchIAServiceFactory {
  /**
   * Obtener una instancia del FoodImageAnalysisService con sus dependencias
   * @returns {OpenAIFoodAnalysisService} - FoodImageAnalysisService configurado
   */
  static getFoodImageAnalysisService() {
    const imageProcessingService = new ImageProcessingService();
    const foodResponseFormatter = new FoodResponseFormatter();
    
    return new OpenAIFoodAnalysisService(imageProcessingService, foodResponseFormatter);
  }

  /**
   * Obtener una instancia del ImageProcessingService
   * @returns {ImageProcessingService} - ImageProcessingService
   */
  static getImageProcessingService() {
    return new ImageProcessingService();
  }

  /**
   * Obtener una instancia del FoodResponseFormatter
   * @returns {FoodResponseFormatter} - FoodResponseFormatter
   */
  static getFoodResponseFormatter() {
    return new FoodResponseFormatter();
  }
}
