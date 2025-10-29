/**
 * Interface para el Repositorio de One Rep Max
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los repositorios de One Rep Max deben implementar.
 */
export default class IRMRepository {
  /**
   * Guardar un registro de One Rep Max
   * @param {Object} params - Parámetros para guardar
   * @param {number} params.idusuario - ID del usuario
   * @param {number} params.weight - Peso levantado
   * @param {string} params.unit - Unidad de peso (kg o lb)
   * @param {number} params.reps - Repeticiones realizadas
   * @param {number} params.rpe - Tasa de esfuerzo percibido (1-10)
   * @param {number} params.rm_maximo - One Rep Max calculado
   * @param {string} params.fecha - Fecha del registro
   * @param {string} params.exercise - Nombre del ejercicio
   * @returns {Promise<Object>} - Mensaje de éxito
   */
  async saveRMRecord({ idusuario, weight, unit, reps, rpe, rm_maximo, fecha, exercise }) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener progreso de RM para un usuario y ejercicio
   * @param {number} idusuario - ID del usuario
   * @param {string} exercise - Nombre del ejercicio
   * @returns {Promise<Array>} - Array de registros de RM
   */
  async getRMRecords(idusuario, exercise) {
    throw new Error('Method not implemented');
  }
}
