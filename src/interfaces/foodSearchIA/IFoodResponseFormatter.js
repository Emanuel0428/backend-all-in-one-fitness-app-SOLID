/**
 * Interface para el Formateador de Respuestas de Alimentos
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * para el formateo de respuestas de análisis de alimentos.
 */
export default class IFoodResponseFormatter {
  /**
   * Formatear respuesta de análisis de alimentos
   * @param {string} foodName - Nombre del alimento
   * @param {string} foodDescription - Descripción nutricional del alimento
   * @returns {Object} - Respuesta formateada de alimento
   */
  formatResponse(foodName, foodDescription) {
    throw new Error('Method not implemented');
  }

  /**
   * Analizar respuesta de OpenAI para extraer información de alimentos
   * @param {string} responseContent - Contenido de la respuesta de OpenAI
   * @returns {Object} - Información de alimentos analizada
   */
  parseOpenAIResponse(responseContent) {
    throw new Error('Method not implemented');
  }
}
