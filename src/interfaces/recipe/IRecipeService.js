/**
 * Interface para el Servicio de Recetas
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los servicios de recetas deben implementar.
 */
export default class IRecipeService {
  /**
   * Buscar recetas
   * @param {string} searchExpression - Consulta de búsqueda
   * @param {string} maxResults - Número máximo de resultados
   * @returns {Promise<Object>} - Resultados de la búsqueda
   */
  async searchRecipes(searchExpression, maxResults) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener detalles de una receta
   * @param {string} recipeId - ID de la receta
   * @returns {Promise<Object>} - Detalles de la receta
   */
  async getRecipeDetails(recipeId) {
    throw new Error('Method not implemented');
  }
}
