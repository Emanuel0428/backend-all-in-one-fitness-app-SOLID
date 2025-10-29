/**
 * Interface para el Extractor de Palabras Clave
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * para la extracción de palabras clave.
 */
export default class IKeywordExtractor {
  /**
   * Extraer palabra clave de un mensaje
   * @param {string} message - Mensaje del usuario
   * @returns {Promise<string>} - Palabra clave extraída
   */
  async extractKeyword(message) {
    throw new Error('Method not implemented');
  }
}
