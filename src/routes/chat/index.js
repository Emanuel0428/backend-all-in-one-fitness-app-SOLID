import express from 'express';
import { handleChatMessage } from '../../controllers/chat/index.js';

const router = express.Router();

router.post('/chat', handleChatMessage);

export default router;


