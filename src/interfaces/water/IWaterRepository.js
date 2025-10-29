/**
 * Interface para el Repositorio de Agua
 * Esto sigue el Principio de Inversión de Dependencias al definir una abstracción
 * que los módulos de alto nivel dependen, en lugar de implementaciones concretas.
 */
export default class IWaterRepository {
  /**
   * Obtener el consumo de agua por usuario y fecha
   * @param {number} userId - ID del usuario
   * @param {string} date - Fecha en formato YYYY-MM-DD
   * @returns {Promise<Object|null>} - Datos de consumo de agua o null si no se encuentra
   */
  async getWaterByUserAndDate(userId, date) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener el tamaño de la botella para un usuario
   * @param {number} userId - ID del usuario
   * @returns {Promise<Object>} - Datos de tamaño de la botella
   */
  async getBottleSize(userId) {
    throw new Error('Method not implemented');
  }

  /**
   * Actualizar los datos de consumo de agua
   * @param {number} userId - ID del usuario
   * @param {string} date - Fecha en formato YYYY-MM-DD
   * @param {Object} waterData - Datos de consumo de agua
   * @returns {Promise<Object>} - Resultado de la actualización
   */
  async updateWaterData(userId, date, waterData) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener el objetivo de agua para un usuario
   * @param {number} userId - ID del usuario
   * @returns {Promise<Object>} - Datos de objetivo de agua
   */
  async getWaterGoal(userId) {
    throw new Error('Method not implemented');
  }

  /**
   * Establecer el objetivo de agua para un usuario
   * @param {number} userId - ID del usuario
   * @param {number|null} waterGoal - Objetivo de agua en ml
   * @returns {Promise<Object>} - Resultado de establecer el objetivo de agua
   */
  async setWaterGoal(userId, waterGoal) {
    throw new Error('Method not implemented');
  }
}
