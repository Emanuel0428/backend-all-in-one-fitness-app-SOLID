import axios from 'axios';
import dotenv from 'dotenv';
import IKeywordExtractor from '../../interfaces/chat/IKeywordExtractor.js';

dotenv.config();

/**
 * Implementación de OpenAI para el Extractor de Palabras Clave
 */
export default class OpenAIKeywordExtractor extends IKeywordExtractor {
  /**
   * Constructor para OpenAIKeywordExtractor
   */
  constructor() {
    super();
    this.OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'tu-api-key-aqui';
    this.OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
  }

  /**
   * Extraer palabra clave del mensaje usando OpenAI
   * @param {string} message - Mensaje del usuario
   * @returns {Promise<string>} - Palabra clave extraída
   */
  async extractKeyword(message) {
    try {
      console.log('queryOpenAIForKeyword - Iniciando consulta a Open AI con mensaje:', message);
      const systemPrompt = 'Eres FitMate, un asistente de fitness. Extrae la primera palabra clave relevante del mensaje del usuario (como "calorías", "agua", "hidratación", "rutina", etc.) y devuélvela en un objeto JSON: { "keyword": "palabra clave" }. Considera todas las formas y variantes de palabras relacionadas (hidratación, hidratarte, agua, etc.) y agrúpalas bajo un mismo concepto. Si no hay palabra clave clara, usa "general".';

      const response = await axios.post(
        this.OPENAI_API_URL,
        {
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: message },
          ],
          max_tokens: 50,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const result = response.data.choices[0].message.content.trim();
      console.log('queryOpenAIForKeyword - Respuesta de Open AI:', result);

      try {
        const parsedResult = JSON.parse(result);
        console.log('queryOpenAIForKeyword - Palabra clave extraída:', parsedResult.keyword);
        return parsedResult.keyword;
      } catch (error) {
        console.error('queryOpenAIForKeyword - Error al parsear respuesta de Open AI:', error.message);
        
        // Detección básica de palabras clave si falla el parseo JSON (si no se puede parsear el resultado de OpenAI)
        const lowerMessage = message.toLowerCase();
        if (lowerMessage.includes('agua') || lowerMessage.includes('hidrata')) {
          return 'hidratacion';
        } else if (lowerMessage.includes('calor') || lowerMessage.includes('calorias')) {
          return 'calorias';
        } else if (lowerMessage.includes('rutina') || lowerMessage.includes('ejercicio')) {
          return 'rutina';
        }
        
        return 'general';
      }
    } catch (error) {
      console.error('queryOpenAIForKeyword - Error al consultar Open AI:', error.message);
      
      // Detección de respaldo (si no se puede parsear el resultado de OpenAI)
      const lowerMessage = message.toLowerCase();
      if (lowerMessage.includes('agua') || lowerMessage.includes('hidrata')) {
        return 'hidratacion';
      } else if (lowerMessage.includes('calor') || lowerMessage.includes('calorias')) {
        return 'calorias';
      } else if (lowerMessage.includes('rutina') || lowerMessage.includes('ejercicio')) {
        return 'rutina';
      }
      
      return 'general';
    }
  }
}
