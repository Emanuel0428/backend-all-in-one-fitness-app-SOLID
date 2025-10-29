import ChatMessageController from './ChatMessageController.js';

const controller = new ChatMessageController();

export const handleChatMessage = controller.handleChatMessage.bind(controller);


