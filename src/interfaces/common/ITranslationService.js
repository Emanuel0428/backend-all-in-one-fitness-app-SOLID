/**
 * Interface para el Servicio de Traducción
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * para las operaciones de traducción.
 */
export default class ITranslationService {
  /**
   * Traducir texto a un idioma objetivo
   * @param {string} text - Texto a traducir
   * @param {string} targetLang - Código del idioma objetivo
   * @returns {Promise<string>} - Texto traducido
   */
  async translateText(text, targetLang) {
    throw new Error('Method not implemented');
  }
}
