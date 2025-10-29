/**
 * Interface para el Servicio de Chat
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los servicios de chat deben implementar.
 */
export default class IChatService {
  /**
   * Procesar un mensaje de chat
   * @param {string} message - Mensaje del usuario
   * @param {number} idusuario - ID del usuario
   * @param {number} conversationId - ID de la conversación
   * @returns {Promise<string>} - Respuesta del bot
   */
  async processChatMessage(message, idusuario, conversationId) {
    throw new Error('Method not implemented');
  }
}
