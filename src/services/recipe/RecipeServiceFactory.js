import RecipeService from './RecipeService.js';
import FatSecretRecipeApiService from './FatSecretRecipeApiService.js';
import RecipeTranslationService from './RecipeTranslationService.js';
import OpenAITranslationService from '../common/OpenAITranslationService.js';

/**
 * Factoría para crear servicios de recetas con dependencias
 * Esto sigue el Principio de Inversión de Dependencias al crear y inyectar dependencias
 */
export default class RecipeServiceFactory {
  /**
   * Obtener una instancia del RecipeService con sus dependencias
   * @returns {RecipeService} - RecipeService configurado
   */
  static getRecipeService() {
    const translationService = new OpenAITranslationService();
    const externalRecipeApiService = new FatSecretRecipeApiService(translationService);
    const recipeTranslationService = new RecipeTranslationService(translationService);
    
    return new RecipeService(externalRecipeApiService, recipeTranslationService);
  }

  /**
   * Obtener una instancia del ExternalRecipeApiService
   * @returns {FatSecretRecipeApiService} - ExternalRecipeApiService
   */
  static getExternalRecipeApiService() {
    const translationService = new OpenAITranslationService();
    return new FatSecretRecipeApiService(translationService);
  }

  /**
   * Obtener una instancia del RecipeTranslationService
   * @returns {RecipeTranslationService} - RecipeTranslationService
   */
  static getRecipeTranslationService() {
    const translationService = new OpenAITranslationService();
    return new RecipeTranslationService(translationService);
  }

  /**
   * Obtener una instancia del TranslationService
   * @returns {OpenAITranslationService} - TranslationService
   */
  static getTranslationService() {
    return new OpenAITranslationService();
  }
}
