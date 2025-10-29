/**
 * Interface para el Repositorio de Conversaciones
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * para la persistencia de datos de conversaciones.
 */
export default class IConversationRepository {
  /**
   * Actualizar el título de la conversación
   * @param {number} conversationId - ID de la conversación
   * @param {string} title - Nuevo título
   * @returns {Promise<void>}
   */
  async updateConversationTitle(conversationId, title) {
    throw new Error('Method not implemented');
  }
}
