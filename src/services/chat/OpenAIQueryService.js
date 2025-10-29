import axios from 'axios';
import dotenv from 'dotenv';
import IAIQueryService from '../../interfaces/chat/IAIQueryService.js';

dotenv.config();

/**
 * Implementación de OpenAI para el Servicio de Consulta de IA
 */
export default class OpenAIQueryService extends IAIQueryService {
  /**
   * Constructor para OpenAIQueryService
   */
  constructor() {
    super();
    this.OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'tu-api-key-aqui';
    this.OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
  }

  /**
   * Consultar OpenAI para una respuesta general
   * @param {string} message - Mensaje del usuario
   * @param {string} context - Contexto para la consulta
   * @returns {Promise<string|Object>} - Respuesta de OpenAI
   */
  async queryAI(message, context = 'general') {
    try {
      console.log('queryOpenAI - Iniciando consulta a Open AI con mensaje:', message, 'y contexto:', context);
      let systemPrompt = '';
      if (context === 'analyze') {
        systemPrompt = `Eres FitMate, un asistente de fitness amigable. Tu tarea es analizar el mensaje del usuario y determinar si requiere consultar datos específicos del usuario o si puedes responder directamente. Si el mensaje pide un resumen de calorías consumidas, un objetivo de calorías, o datos específicos del usuario (como "cuántas calorías he consumido hoy"), responde con un objeto JSON: { "action": "fetchCalories", "response": null }. Si el mensaje es una pregunta general sobre fitness o nutrición (como "cuántas calorías debo consumir para subir de peso"), responde con un objeto JSON: { "action": "general", "response": "Tu respuesta aquí" }.`;
      } else {
        systemPrompt = 'Eres FitMate, un asistente de fitness amigable que ayuda a los usuarios con consejos de nutrición, ejercicio y más. Responde de manera detallada y estructurada, usando Markdown para formatear tus respuestas (títulos con #, listas con - o números, negritas con **, etc.).';
      }

      const response = await axios.post(
        this.OPENAI_API_URL,
        {
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: message },
          ],
          max_tokens: 1000,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const result = response.data.choices[0].message.content.trim();
      console.log('queryOpenAI - Respuesta de Open AI:', result);

      if (context === 'analyze') {
        try {
          const parsedResult = JSON.parse(result);
          console.log('queryOpenAI - Respuesta parseada:', parsedResult);
          return parsedResult;
        } catch (error) {
          console.error('queryOpenAI - Error al parsear respuesta de Open AI:', error.message);
          return { action: 'general', response: 'Lo siento, no pude procesar tu pregunta correctamente. ¿En qué más te ayudo?' };
        }
      }

      return result;
    } catch (error) {
      console.error('queryOpenAI - Error al consultar Open AI:', error.message);
      return 'Lo siento, no pude procesar tu pregunta en este momento. ¿En qué más te ayudo?';
    }
  }
}
