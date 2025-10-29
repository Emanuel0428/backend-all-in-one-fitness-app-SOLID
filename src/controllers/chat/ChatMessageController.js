import ChatServiceFactory from '../../services/chat/ChatServiceFactory.js';

const chatService = ChatServiceFactory.getChatService();

export default class ChatMessageController {
  /** Manejar mensaje de chat */
  async handleChatMessage(req, res) {
    const { message, userId, conversationId } = req.body;

    if (!message || !userId || !conversationId) {
      return res.status(400).json({ error: 'Faltan parámetros: message, userId y conversationId son requeridos.' });
    }

    try {
      const response = await chatService.processChatMessage(message, userId, conversationId);
      res.json({ message: response });
    } catch (error) {
      console.error('Error al procesar el mensaje del chat:', error);
      res.status(500).json({ error: 'Error al procesar el mensaje.' });
    }
  }
}


