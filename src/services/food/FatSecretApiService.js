import axios from 'axios';
import CryptoJS from 'crypto-js';
import dotenv from 'dotenv';
import IExternalFoodApiService from '../../interfaces/food/IExternalFoodApiService.js';

dotenv.config();

/**
 * Implementación de FatSecret API para el Servicio de API Externa de Alimentos
 */
export default class FatSecretApiService extends IExternalFoodApiService {
  constructor() {
    super();
    this.API_URL = 'https://platform.fatsecret.com/rest/server.api';
    this.CONSUMER_KEY = process.env.FATSECRET_CONSUMER_KEY;
    this.CONSUMER_SECRET = process.env.FATSECRET_CONSUMER_SECRET;
    this.OAUTH_VERSION = '1.0';
    this.OAUTH_SIGNATURE_METHOD = 'HMAC-SHA1';
    this.OPENAI_API_KEY = process.env.OPENAI_API_KEY;
    this.OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
  }

  /**
   * Generar un nonce aleatorio para OAuth
   * @returns {string} - Nonce aleatorio
   */
  generateNonce() {
    return Math.random().toString(36).substring(2, 15);
  }

  /**
   * Generar timestamp para OAuth
   * @returns {string} - Timestamp actual
   */
  generateTimestamp() {
    return Math.floor(Date.now() / 1000).toString();
  }

  /**
   * Generar firma OAuth
   * @param {string} method - Método HTTP
   * @param {string} url - URL de la API
   * @param {Object} params - Parámetros de la solicitud
   * @returns {string} - Firma OAuth
   */
  generateSignature(method, url, params) {
    const paramString = Object.keys(params)
      .sort()
      .map((key) => `${key}=${encodeURIComponent(params[key])}`)
      .join('&');
    const baseString = `${method}&${encodeURIComponent(url)}&${encodeURIComponent(paramString)}`;
    const signingKey = `${encodeURIComponent(this.CONSUMER_SECRET)}&`;
    return CryptoJS.HmacSHA1(baseString, signingKey).toString(CryptoJS.enc.Base64);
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
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: `You are a translator. Translate the following text to ${targetLang}.` },
            { role: 'user', content: text },
          ],
          max_tokens: 50,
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
      throw new Error('Error al traducir el texto con OpenAI: ' + error.message);
    }
  }

  /**
   * Buscar alimentos en FatSecret API
   * @param {string} query - Consulta de búsqueda
   * @param {string} maxResults - Número máximo de resultados
   * @returns {Promise<Object>} - Resultados de la búsqueda
   */
  async searchFoods(query, maxResults) {
    try {
      // Traducir consulta a inglés para mejores resultados
      const translatedQuery = await this.translateText(query, 'en');

      const params = {
        method: 'foods.search',
        oauth_consumer_key: this.CONSUMER_KEY,
        oauth_nonce: this.generateNonce(),
        oauth_timestamp: this.generateTimestamp(),
        oauth_signature_method: this.OAUTH_SIGNATURE_METHOD,
        oauth_version: this.OAUTH_VERSION,
        format: 'json',
        search_expression: translatedQuery,
        max_results: maxResults,
      };

      const signature = this.generateSignature('GET', this.API_URL, params);
      params.oauth_signature = signature;

      const response = await axios.get(this.API_URL, { params });
      const foodData = response.data.foods.food;

      if (!foodData) {
        return response.data;
      }

      // Traducir nombres de alimentos a español
      const translatedFoods = await Promise.all(
        (Array.isArray(foodData) ? foodData : [foodData]).map(async (food) => {
          const translatedName = await this.translateText(food.food_name, 'es');
          return {
            ...food,
            food_name: translatedName,
          };
        })
      );

      return {
        ...response.data,
        foods: {
          ...response.data.foods,
          food: translatedFoods,
        },
      };
    } catch (error) {
      throw new Error('Error al buscar alimentos: ' + error.message);
    }
  }
}
