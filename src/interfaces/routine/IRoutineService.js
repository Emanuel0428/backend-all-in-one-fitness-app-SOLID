/**
 * Interface para el Servicio de Rutinas
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los servicios de rutinas deben implementar.
 */
export default class IRoutineService {
  /**
   * Obtener todas las rutinas para un usuario
   * @param {string} email - Email del usuario
   * @returns {Promise<Array>} - Array de rutinas
   */
  async getUserRoutines(email) {
    throw new Error('Method not implemented');
  }

  /**
   * Crear una nueva rutina
   * @param {Object} routineData - Datos de la rutina
   * @param {string} routineData.user_email - Email del usuario
   * @param {string} routineData.day - Nombre del día
   * @param {string} routineData.name - Nombre de la rutina
   * @param {Array} [routineData.exercises] - Array de ejercicios
   * @returns {Promise<Object>} - Rutina creada
   */
  async createRoutine(routineData) {
    throw new Error('Method not implemented');
  }

  /**
   * Actualizar una rutina
   * @param {string|number} id - ID de la rutina
   * @param {Object} updateData - Datos de actualización
   * @param {Array} [updateData.exercises] - Array de ejercicios
   * @param {string} [updateData.fecha] - Fecha en formato YYYY-MM-DD
   * @returns {Promise<Object>} - Rutina actualizada
   */
  async updateRoutine(id, updateData) {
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
   * Obtener una rutina por ID
   * @param {string|number} id - ID de la rutina
   * @param {string} [date] - Fecha en formato YYYY-MM-DD
   * @returns {Promise<Object>} - Datos de la rutina
   */
  async getRoutineById(id, date) {
    throw new Error('Method not implemented');
  }
}
