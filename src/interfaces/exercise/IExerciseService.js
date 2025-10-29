/**
 * Interface para el Servicio de Ejercicios
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los servicios de ejercicios deben implementar.
 */
export default class IExerciseService {
  /**
   * Obtener ejercicios por parte del cuerpo
   * @param {string} bodyPart - Parte del cuerpo para filtrar ejercicios
   * @returns {Promise<Array>} - Array de ejercicios
   */
  async getExercisesByBodyPart(bodyPart) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener todas las partes del cuerpo válidas
   * @returns {Array<string>} - Array de nombres de partes del cuerpo válidas
   */
  getValidBodyParts() {
    throw new Error('Method not implemented');
  }
}
