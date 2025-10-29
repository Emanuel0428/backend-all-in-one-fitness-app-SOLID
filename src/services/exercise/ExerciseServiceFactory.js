import ExerciseService from './ExerciseService.js';
import RapidAPIExerciseService from './RapidAPIExerciseService.js';
import OpenAITranslationService from '../common/OpenAITranslationService.js';

/**
 * Factoría para crear servicios de ejercicio con dependencias
 * Esto sigue el Principio de Inversión de Dependencias al crear y inyectar dependencias
 */
export default class ExerciseServiceFactory {
  /**
   * Obtener una instancia del ExerciseService con sus dependencias
   * @returns {ExerciseService} - ExerciseService configurado
   */
  static getExerciseService() {
    const externalExerciseApiService = new RapidAPIExerciseService();
    const translationService = new OpenAITranslationService();
    
    return new ExerciseService(
      externalExerciseApiService, 
      translationService
    );
  }

  /**
   * Obtener una instancia del ExternalExerciseApiService
   * @returns {RapidAPIExerciseService} - ExternalExerciseApiService
   */
  static getExternalExerciseApiService() {
    return new RapidAPIExerciseService();
  }

  /**
   * Obtener una instancia del TranslationService
   * @returns {OpenAITranslationService} - TranslationService
   */
  static getTranslationService() {
    return new OpenAITranslationService();
  }
}
