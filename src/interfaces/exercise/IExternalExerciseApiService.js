/**
 * Interface para el Servicio de Ejercicios Externos
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * para las interacciones con APIs externas.
 */
export default class IExternalExerciseApiService {
  /**
   * Obtener ejercicios desde APIs externas por parte del cuerpo
   * @param {string} bodyPart - Parte del cuerpo para filtrar ejercicios
   * @returns {Promise<Array>} - Array de ejercicios
   */
  async fetchExercisesByBodyPart(bodyPart) {
    throw new Error('Method not implemented');
  }
}
