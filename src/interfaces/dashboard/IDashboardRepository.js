/**
 * Interface para el Repositorio de Dashboard
 * Esto sigue el Principio de Inversión de Dependencias al definir una abstracción
 * que los módulos de alto nivel dependen, en lugar de implementaciones concretas.
 */
export default class IDashboardRepository {
  /**
   * Obtener datos de alimentos para un usuario dentro de un rango de fechas
   * @param {number} userId - ID del usuario
   * @param {Date} startDate - Fecha de inicio
   * @param {Date} endDate - Fecha de fin
   * @returns {Promise<Array>} - Array de entradas de alimentos
   */
  async getFoodData(userId, startDate, endDate) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener objetivo de calorías para un usuario
   * @param {number} userId - ID del usuario
   * @returns {Promise<number|null>} - Objetivo de calorías o null si no está configurado
   */
  async getCalorieGoal(userId) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener datos de agua para un usuario dentro de un rango de fechas
   * @param {number} userId - ID del usuario
   * @param {Date} startDate - Fecha de inicio
   * @param {Date} endDate - Fecha de fin
   * @returns {Promise<Array>} - Array de entradas de agua
   */
  async getWaterData(userId, startDate, endDate) {
    throw new Error('Method not implemented');
  }
}
