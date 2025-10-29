/**
 * Interface para el Servicio de Alimentos Externos
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * para las interacciones con APIs externas.
 */
export default class IExternalFoodApiService {
  /**
   * Buscar alimentos en APIs externas
   * @param {string} query - Consulta de búsqueda
   * @param {string} maxResults - Número máximo de resultados
   * @returns {Promise<Object>} - Resultados de la búsqueda
   */
  async searchFoods(query, maxResults) {
    throw new Error('Method not implemented');
  }

  /**
   * Traducir texto usando APIs externas
   * @param {string} text - Texto a traducir
   * @param {string} targetLang - Código del idioma objetivo
   * @returns {Promise<string>} - Texto traducido
   */
  async translateText(text, targetLang) {
    throw new Error('Method not implemented');
  }
}
