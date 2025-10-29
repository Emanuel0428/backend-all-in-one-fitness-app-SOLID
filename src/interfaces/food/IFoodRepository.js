/**
 * Interface para el Repositorio de Alimentos
 * Esto sigue el Principio de Inversión de Dependencias al definir una abstracción
 * que los módulos de alto nivel dependen, en lugar de implementaciones concretas.
 */
export default class IFoodRepository {
  /**
   * Agregar un alimento a la lista de alimentos del usuario
   * @param {number} userId - ID del usuario
   * @param {Object} foodData - Datos del alimento
   * @returns {Promise<Object>} - Resultado de la adición del alimento
   */
  async addFood(userId, foodData) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener alimentos por usuario y fecha
   * @param {number} userId - ID del usuario
   * @param {string} date - Fecha en formato YYYY-MM-DD
   * @returns {Promise<Array>} - Array de registros de alimentos
   */
  async getFoodsByUserAndDate(userId, date) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener un registro de alimento por ID
   * @param {number} userId - ID del usuario
   * @param {string|number} recordId - ID del registro de alimento
   * @returns {Promise<Object|null>} - Registro de alimento o null si no se encuentra
   */
  async getFoodById(userId, recordId) {
    throw new Error('Method not implemented');
  }

  /**
   * Eliminar un registro de alimento
   * @param {number} userId - ID del usuario
   * @param {string|number} recordId - ID del registro de alimento
   * @returns {Promise<Object>} - Resultado de la eliminación
   */
  async deleteFood(userId, recordId) {
    throw new Error('Method not implemented');
  }

  /**
   * Actualizar un registro de alimento
   * @param {string|number} recordId - ID del registro de alimento
   * @param {Object} foodData - Datos del alimento
   * @returns {Promise<Object>} - Resultado de la actualización
   */
  async updateFood(recordId, foodData) {
    throw new Error('Method not implemented');
  }
}
