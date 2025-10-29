/**
 * Interface para el Servicio de Consulta de IA
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * para consultar servicios de IA.
 */
export default class IAIQueryService {
  /**
   * Consultar IA para respuesta general
   * @param {string} message - Mensaje del usuario
   * @param {string} context - Contexto para la consulta
   * @returns {Promise<string|Object>} - Respuesta de IA
   */
  async queryAI(message, context = 'general') {
    throw new Error('Method not implemented');
  }
}
