import axios from 'axios';
import dotenv from 'dotenv';
import ITranslationService from '../../interfaces/common/ITranslationService.js';

dotenv.config();

/**
 * Implementación de OpenAI para el Servicio de Traducción
 */
export default class OpenAITranslationService extends ITranslationService {
  constructor() {
    super();
    this.OPENAI_API_KEY = process.env.OPENAI_API_KEY;
    this.OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
    this.MODEL = 'gpt-4o-mini';
  }

  /**
   * Traducir texto usando OpenAI API
   * @param {string} text - Texto a traducir
   * @param {string} targetLang - Código del idioma de destino
   * @returns {Promise<string>} - Texto traducido
   */
  async translateText(text, targetLang = 'es') {
    try {
      const response = await axios.post(
        this.OPENAI_API_URL,
        {
          model: this.MODEL,
          messages: [
            { role: 'system', content: `You are a translator. Translate the following text to ${targetLang}.` },
            { role: 'user', content: text },
          ],
          max_tokens: 500,
          temperature: 0.3,
        },
        {
          headers: {
            Authorization: `Bearer ${this.OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data.choices[0].message.content.trim();
    } catch (error) {
      throw new Error(`Error al traducir el texto con OpenAI: ${error.message}`);
    }
  }
}
