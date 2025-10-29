/**
 * Interface para el Servicio de Alimentos
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los servicios de alimentos deben implementar.
 */
export default class IFoodService {
  /**
   * Buscar alimentos en APIs externas
   * @param {Object} searchParams - Parámetros de búsqueda
   * @param {string} searchParams.query - Consulta de búsqueda
   * @param {string} searchParams.max_results - Número máximo de resultados
   * @returns {Promise<Object>} - Resultados de la búsqueda
   */
  async searchFoods(searchParams) {
    throw new Error('Method not implemented');
  }

  /**
   * Agregar un alimento a la lista de alimentos del usuario
   * @param {Object} foodData - Datos del alimento
   * @param {string} foodData.email - Email del usuario
   * @param {string} foodData.food_id - ID del alimento
   * @param {string} foodData.food_name - Nombre del alimento
   * @param {string} foodData.food_description - Descripción del alimento
   * @param {string} foodData.type - Tipo de alimento (Desayuno, Almuerzo, Merienda, Cena)
   * @returns {Promise<Object>} - Resultado de la adición del alimento
   */
  async addFood(foodData) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener alimentos por usuario y fecha
   * @param {Object} params - Parámetros de consulta
   * @param {string} params.email - Email del usuario
   * @param {string} params.date - Fecha en formato YYYY-MM-DD
   * @returns {Promise<Object>} - Alimentos por tipo
   */
  async getFoodsByUserAndDate(params) {
    throw new Error('Method not implemented');
  }

  /**
   * Eliminar un registro de alimento
   * @param {Object} params - Parámetros de eliminación
   * @param {string} params.email - Email del usuario
   * @param {string|number} params.id_registro - ID del registro de alimento
   * @returns {Promise<Object>} - Resultado de la eliminación
   */
  async deleteFood(params) {
    throw new Error('Method not implemented');
  }

  /**
   * Actualizar un registro de alimento
   * @param {Object} foodData - Datos del alimento
   * @param {string} foodData.email - Email del usuario
   * @param {string} foodData.food_id - ID del alimento
   * @param {string} foodData.food_name - Nombre del alimento
   * @param {string} foodData.food_description - Descripción del alimento
   * @param {string} foodData.type - Tipo de alimento (Desayuno, Almuerzo, Merienda, Cena)
   * @param {string|number} foodData.id_registro - ID del registro de alimento
   * @returns {Promise<Object>} - Resultado de la actualización
   */
  async updateFood(foodData) {
    throw new Error('Method not implemented');
  }
}
