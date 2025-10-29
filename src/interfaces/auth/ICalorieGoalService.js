/**
 * Interface para el Servicio de Objetivo de Calorías
 * Esto sigue el Principio de Responsabilidad Única al separar la gestión de objetivo de calorías
 * de las responsabilidades de autenticación.
 */
export default class ICalorieGoalService {
  /**
   * Establecer objetivo de calorías para un usuario
   * @param {Object} goalData - Datos del objetivo
   * @param {string} goalData.email - Email del usuario
   * @param {number} goalData.calorieGoal - Valor del objetivo de calorías
   * @returns {Promise<Object>} - Resultado de la configuración del objetivo de calorías
   */
  async setCalorieGoal(goalData) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener objetivo de calorías para un usuario
   * @param {string} email - Email del usuario
   * @returns {Promise<Object>} - Objetivo de calorías del usuario
   */
  async getCalorieGoal(email) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener objetivo de calorías por ID de usuario
   * @param {number} userId - ID del usuario
   * @returns {Promise<Object>} - Objetivo de calorías del usuario
   */
  async getCalorieGoalByUserId(userId) {
    throw new Error('Method not implemented');
  }
}
