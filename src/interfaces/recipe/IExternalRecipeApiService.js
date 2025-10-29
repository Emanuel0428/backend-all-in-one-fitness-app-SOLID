/**
 * Interface para el Servicio de Recetas Externas
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * para las interacciones con APIs externas.
 */
export default class IExternalRecipeApiService {
  /**
   * Buscar recetas en APIs externas
   * @param {string} searchExpression - Consulta de búsqueda
   * @param {string} maxResults - Número máximo de resultados
   * @returns {Promise<Object>} - Resultados de la búsqueda
   */
  async searchRecipes(searchExpression, maxResults) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener detalles de una receta desde APIs externas
   * @param {string} recipeId - ID de la receta
   * @returns {Promise<Object>} - Detalles de la receta
   */
  async getRecipeDetails(recipeId) {
    throw new Error('Method not implemented');
  }
}
