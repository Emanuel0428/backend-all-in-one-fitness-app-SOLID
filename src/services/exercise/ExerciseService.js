import IExerciseService from '../../interfaces/exercise/IExerciseService.js';
import { ValidationError } from '../../utils/errors.js';

/**
 * Implementación del Servicio de Ejercicio
 */
export default class ExerciseService extends IExerciseService {
  /**
   * Constructor para ExerciseService
   * @param {Object} externalExerciseApiService - Servicio para operaciones de API externa de ejercicio
   * @param {Object} translationService - Servicio para operaciones de traducción
   */
  constructor(externalExerciseApiService, translationService) {
    super();
    this.externalExerciseApiService = externalExerciseApiService;
    this.translationService = translationService;
    this.validBodyParts = [
      'back', 'cardio', 'chest', 'lower arms', 'lower legs',
      'neck', 'shoulders', 'upper arms', 'upper legs', 'waist'
    ];
  }

  /**
   * Obtener todas las partes del cuerpo válidas
   * @returns {Array<string>} - Array de nombres de partes del cuerpo válidas
   */
  getValidBodyParts() {
    return this.validBodyParts;
  }

  /**
   * Validar si una parte del cuerpo es válida
   * @param {string} bodyPart - Parte del cuerpo a validar
   * @returns {boolean} - True si es válida, false en caso contrario
   */
  isValidBodyPart(bodyPart) {
    return this.validBodyParts.includes(bodyPart.replace('%20', ' '));
  }

  /**
   * Obtener ejercicios por parte del cuerpo
   * @param {string} bodyPart - Parte del cuerpo para filtrar ejercicios
   * @returns {Promise<Array>} - Array de ejercicios traducidos
   */
  async getExercisesByBodyPart(bodyPart) {
    // Validar parte del cuerpo
    if (!this.isValidBodyPart(bodyPart)) {
      throw new ValidationError(`Parte del cuerpo no válida: ${bodyPart}. Debe ser uno de: ${this.validBodyParts.join(', ')}`);
    }

    try {
      // Obtener ejercicios desde la API externa
      const exercises = await this.externalExerciseApiService.fetchExercisesByBodyPart(bodyPart);

      // Traducir ejercicios
      const translatedExercises = await Promise.all(
        exercises.map(async (exercise) => {
          const translatedName = await this.translationService.translateText(exercise.name, 'es');
          const translatedTarget = await this.translationService.translateText(exercise.target, 'es');
          const translatedEquipment = await this.translationService.translateText(exercise.equipment, 'es');
          const translatedBodyPart = await this.translationService.translateText(exercise.bodyPart, 'es');
          const translatedInstructions = await Promise.all(
            exercise.instructions.map((instruction) =>
              this.translationService.translateText(instruction, 'es')
            )
          );
          const translatedSecondaryMuscles = await Promise.all(
            exercise.secondaryMuscles.map((muscle) =>
              this.translationService.translateText(muscle, 'es')
            )
          );

          return {
            ...exercise,
            name: translatedName,
            target: translatedTarget,
            equipment: translatedEquipment,
            bodyPart: translatedBodyPart,
            instructions: translatedInstructions,
            secondaryMuscles: translatedSecondaryMuscles,
          };
        })
      );

      return translatedExercises;
    } catch (error) {
      console.error('Error in getExercisesByBodyPart:', error.message);
      throw error;
    }
  }
}
