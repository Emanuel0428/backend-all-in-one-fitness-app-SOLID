/**
 * Interface para el Repositorio de Rutinas
 * Esto sigue el Principio de Inversión de Dependencias al definir una abstracción
 * que los módulos de alto nivel dependen, en lugar de implementaciones concretas.
 */
export default class IRoutineRepository {
  /**
   * Obtener todas las rutinas para un usuario
   * @param {number} userId - ID del usuario
   * @returns {Promise<Array>} - Array de rutinas
   */
  async getRoutinesByUserId(userId) {
    throw new Error('Method not implemented');
  }

  /**
   * Crear una nueva rutina
   * @param {Object} routineData - Datos de la rutina
   * @returns {Promise<Object>} - Rutina creada
   */
  async createRoutine(routineData) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener una rutina por ID
   * @param {string|number} id - ID de la rutina
   * @returns {Promise<Object|null>} - Datos de la rutina o null si no se encuentra
   */
  async getRoutineById(id) {
    throw new Error('Method not implemented');
  }

  /**
   * Actualizar los ejercicios de una rutina
   * @param {string|number} id - ID de la rutina
   * @param {Array} exercises - Array de ejercicios
   * @returns {Promise<Object>} - Resultado de la actualización
   */
  async updateRoutineExercises(id, exercises) {
    throw new Error('Method not implemented');
  }

  /**
   * Eliminar una rutina
   * @param {string|number} id - ID de la rutina
   * @returns {Promise<Object>} - Resultado de la eliminación
   */
  async deleteRoutine(id) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener el historial de una rutina por fecha
   * @param {string|number} routineId - ID de la rutina
   * @param {string} date - Fecha en formato YYYY-MM-DD
   * @returns {Promise<Array>} - Array de entradas de historial
   */
  async getRoutineHistoryByDate(routineId, date) {
    throw new Error('Method not implemented');
  }

  /**
   * Actualizar o crear el historial de una rutina
   * @param {string|number} routineId - ID de la rutina
   * @param {string} date - Fecha en formato YYYY-MM-DD
   * @param {Array} exercises - Array de ejercicios con series y notas
   * @returns {Promise<Object>} - Resultado de la actualización
   */
  async updateOrCreateRoutineHistory(routineId, date, exercises) {
    throw new Error('Method not implemented');
  }

  /**
   * Eliminar el historial de una rutina
   * @param {string|number} routineId - ID de la rutina
   * @returns {Promise<Object>} - Resultado de la eliminación
   */
  async deleteRoutineHistory(routineId) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener el ID del día por nombre
   * @param {string} dayName - Nombre del día
   * @returns {Promise<number|null>} - ID del día o null si no se encuentra
   */
  async getDayIdByName(dayName) {
    throw new Error('Method not implemented');
  }
}
