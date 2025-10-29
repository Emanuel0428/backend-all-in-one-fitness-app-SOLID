import IRecipeService from '../../interfaces/recipe/IRecipeService.js';
import { ValidationError } from '../../utils/errors.js';

/**
 * Implementación del Servicio de Recetas
 */
export default class RecipeService extends IRecipeService {
  /**
   * Constructor para RecipeService
   * @param {Object} externalRecipeApiService - Servicio para operaciones de API de recetas externas
   * @param {Object} recipeTranslationService - Servicio para operaciones de traducción de recetas
   */
  constructor(externalRecipeApiService, recipeTranslationService) {
    super();
    this.externalRecipeApiService = externalRecipeApiService;
    this.recipeTranslationService = recipeTranslationService;
  }

  /**
   * Buscar recetas
   * @param {string} searchExpression - Consulta de búsqueda
   * @param {string} maxResults - Número máximo de resultados
   * @returns {Promise<Object>} - Resultados de la búsqueda
   */
  async searchRecipes(searchExpression, maxResults) {
    try {
      // Obtener recetas desde la API externa
      const recipeData = await this.externalRecipeApiService.searchRecipes(searchExpression, maxResults);
      
      // Traducir datos de receta
      return await this.recipeTranslationService.translateRecipeSearchResults(recipeData);
    } catch (error) {
      console.error('Error in searchRecipes:', error);
      throw error;
    }
  }

  /**
   * Obtener detalles de una receta
   * @param {string} recipeId - ID de la receta
   * @returns {Promise<Object>} - Detalles de la receta
   */
  async getRecipeDetails(recipeId) {
    try {
      // Obtener detalles de una receta desde la API externa
      const recipeData = await this.externalRecipeApiService.getRecipeDetails(recipeId);
      
      // Traducir detalles de la receta
      return await this.recipeTranslationService.translateRecipeDetails(recipeData);
    } catch (error) {
      console.error('Error in getRecipeDetails:', error);
      throw error;
    }
  }
}
