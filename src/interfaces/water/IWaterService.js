/**
 * Interface para el Servicio de Agua
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los servicios de agua deben implementar.
 */
export default class IWaterService {
  /**
   * Obtener el consumo de agua por usuario y fecha
   * @param {Object} params - Parámetros de consulta
   * @param {string} params.email - Email del usuario
   * @param {string} params.date - Fecha en formato YYYY-MM-DD
   * @returns {Promise<Object>} - Datos de consumo de agua
   */
  async getWaterByUserAndDate(params) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener el tamaño de la botella para un usuario
   * @param {Object} params - Parámetros de consulta
   * @param {string} params.email - Email del usuario
   * @returns {Promise<Object>} - Datos de tamaño de la botella
   */
  async getBottleSize(params) {
    throw new Error('Method not implemented');
  }

  /**
   * Actualizar los datos de consumo de agua
   * @param {Object} waterData - Datos de consumo de agua
   * @param {string} waterData.email - Email del usuario
   * @param {string} waterData.date - Fecha en formato YYYY-MM-DD
   * @param {number} waterData.aguasllenadas - Número de botellas llenadas
   * @param {number} [waterData.tamano_botella] - Tamaño de la botella en ml
   * @returns {Promise<Object>} - Resultado de la actualización
   */
  async updateWaterData(waterData) {
    throw new Error('Method not implemented');
  }

  /**
   * Establecer el objetivo de agua para un usuario
   * @param {Object} goalData - Datos de objetivo de agua
   * @param {string} goalData.email - Email del usuario
   * @param {number} goalData.waterGoal - Objetivo de agua en ml
   * @returns {Promise<Object>} - Resultado de establecer el objetivo de agua
   */
  async setWaterGoal(goalData) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener el objetivo de agua para un usuario
   * @param {Object} params - Parámetros de consulta
   * @param {string} params.email - Email del usuario
   * @returns {Promise<Object>} - Datos de objetivo de agua
   */
  async getWaterGoal(params) {
    throw new Error('Method not implemented');
  }
}
