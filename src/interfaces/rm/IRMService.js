/**
 * Interface para el Servicio de One Rep Max
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los servicios de One Rep Max deben implementar.
 */
export default class IRMService {
  /**
   * Calcular One Rep Max
   * @param {Object} params - Parámetros para el cálculo
   * @param {number} params.weight - Peso levantado
   * @param {string} params.unit - Unidad de peso (kg o lb)
   * @param {number} params.reps - Repeticiones realizadas
   * @param {number} params.rpe - Tasa de esfuerzo percibido (1-10)
   * @param {string} params.exercise - Nombre del ejercicio
   * @param {string} [params.formula] - Fórmula específica a usar (opcional)
   * @returns {Promise<number>} - One Rep Max calculado
   */
  async calculateOneRepMax({ weight, unit, reps, rpe, exercise, formula }) {
    throw new Error('Method not implemented');
  }

  /**
   * Guardar un registro de One Rep Max
   * @param {Object} params - Parámetros para guardar
   * @param {string} params.email - Email del usuario
   * @param {number} params.weight - Peso levantado
   * @param {string} params.unit - Unidad de peso (kg o lb)
   * @param {number} params.reps - Repeticiones realizadas
   * @param {number} params.rpe - Tasa de esfuerzo percibido (1-10)
   * @param {number} params.rm_maximo - One Rep Max calculado
   * @param {string} params.fecha - Fecha del registro
   * @param {string} params.exercise - Nombre del ejercicio
   * @returns {Promise<Object>} - Mensaje de éxito
   */
  async saveOneRepMax({ email, weight, unit, reps, rpe, rm_maximo, fecha, exercise }) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener progreso de RM para un usuario y ejercicio
   * @param {Object} params - Parámetros para la consulta
   * @param {string} params.email - Email del usuario
   * @param {string} params.exercise - Nombre del ejercicio
   * @returns {Promise<Array>} - Array de registros de RM
   */
  async getRMProgress({ email, exercise }) {
    throw new Error('Method not implemented');
  }
}