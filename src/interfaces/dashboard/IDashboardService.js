/**
 * Interface para el Servicio de Dashboard
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los servicios de dashboard deben implementar.
 */
export default class IDashboardService {
  /**
   * Obtener datos de dashboard para un usuario
   * @param {Object} params - Parámetros de consulta
   * @param {string} params.email - Email del usuario
   * @param {string} params.startDate - Fecha de inicio en formato YYYY-MM-DD
   * @param {string} params.endDate - Fecha de fin en formato YYYY-MM-DD
   * @returns {Promise<Object>} - Datos de dashboard
   */
  async getDashboardData(params) {
    throw new Error('Method not implemented');
  }
}
