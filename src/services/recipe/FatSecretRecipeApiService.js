import axios from 'axios';
import CryptoJS from 'crypto-js';
import dotenv from 'dotenv';
import IExternalRecipeApiService from '../../interfaces/recipe/IExternalRecipeApiService.js';

dotenv.config();

/**
 * Implementación del Servicio de API de Recetas de FatSecret
 */
export default class FatSecretRecipeApiService extends IExternalRecipeApiService {
  constructor(translationService) {
    super();
    this.API_URL = 'https://platform.fatsecret.com/rest/server.api';
    this.CONSUMER_KEY = process.env.FATSECRET_CONSUMER_KEY;
    this.CONSUMER_SECRET = process.env.FATSECRET_CONSUMER_SECRET;
    this.OAUTH_VERSION = '1.0';
    this.OAUTH_SIGNATURE_METHOD = 'HMAC-SHA1';
    this.translationService = translationService;
  }

  /**
   * Generar un nonce aleatorio para OAuth
   * @returns {string} - Nonce aleatorio
   */
  generateNonce() {
    return Math.random().toString(36).substring(2, 15);
  }

  /**
   * Generar marca de tiempo para OAuth
   * @returns {string} - Marca de tiempo actual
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
   * Buscar recetas desde la API de FatSecret
   * @param {string} searchExpression - Consulta de búsqueda
   * @param {string} maxResults - Número máximo de resultados
   * @returns {Promise<Object>} - Resultados de la búsqueda
   */
  async searchRecipes(searchExpression, maxResults = '10') {
    try {
      // Traducir la expresión de búsqueda a inglés para mejores resultados
      const translatedSearchExpression = await this.translationService.translateText(searchExpression, 'en');
      
      const params = {
        method: 'recipes.search.v3',
        oauth_consumer_key: this.CONSUMER_KEY,
        oauth_nonce: this.generateNonce(),
        oauth_timestamp: this.generateTimestamp(),
        oauth_signature_method: this.OAUTH_SIGNATURE_METHOD,
        oauth_version: this.OAUTH_VERSION,
        format: 'json',
        search_expression: translatedSearchExpression,
        must_have_images: 'true',
        max_results: maxResults,
      };

      const signature = this.generateSignature('GET', this.API_URL, params);
      params.oauth_signature = signature;

      const response = await axios.get(this.API_URL, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching recipes:', error.response?.data || error.message);
      throw new Error('Error al consultar la API de FatSecret');
    }
  }

  /**
   * Obtener detalles de una receta desde la API de FatSecret
   * @param {string} recipeId - ID de la receta
   * @returns {Promise<Object>} - Detalles de la receta
   */
  async getRecipeDetails(recipeId) {
    try {
      const params = {
        method: 'recipe.get.v3',
        oauth_consumer_key: this.CONSUMER_KEY,
        oauth_nonce: this.generateNonce(),
        oauth_timestamp: this.generateTimestamp(),
        oauth_signature_method: this.OAUTH_SIGNATURE_METHOD,
        oauth_version: this.OAUTH_VERSION,
        format: 'json',
        recipe_id: recipeId,
        include_nutrition: 'true',
      };

      const signature = this.generateSignature('GET', this.API_URL, params);
      params.oauth_signature = signature;

      const response = await axios.get(this.API_URL, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching recipe details:', error.response?.data || error.message);
      throw new Error('Error al consultar la API de FatSecret');
    }
  }
}
