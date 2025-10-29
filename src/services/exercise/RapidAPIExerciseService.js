import axios from 'axios';
import dotenv from 'dotenv';
import IExternalExerciseApiService from '../../interfaces/exercise/IExternalExerciseApiService.js';

dotenv.config();

/**
 * Implementación de RapidAPI para el Servicio de API Externa de Ejercicio
 */
export default class RapidAPIExerciseService extends IExternalExerciseApiService {
  constructor() {
    super();
    this.RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
    this.API_HOST = 'exercisedb.p.rapidapi.com';
    this.API_URL = 'https://exercisedb.p.rapidapi.com/exercises/bodyPart';
  }

  /**
   * Obtener ejercicios desde RapidAPI por parte del cuerpo
   * @param {string} bodyPart - Parte del cuerpo para filtrar ejercicios
   * @returns {Promise<Array>} - Array de ejercicios
   */
  async fetchExercisesByBodyPart(bodyPart) {
    const options = {
      method: 'GET',
      url: `${this.API_URL}/${bodyPart}`,
      params: {
        limit: '20',
        t: Date.now(), // Añadir timestamp para evitar caching
      },
      headers: {
        'x-rapidapi-key': this.RAPIDAPI_KEY,
        'x-rapidapi-host': this.API_HOST,
        'Cache-Control': 'no-cache',
      },
    };

    try {
      const response = await axios.request(options);
      return response.data;
    } catch (error) {
      console.error('Error fetching exercises:', error.response?.data || error.message);
      throw new Error('Error al consultar los ejercicios desde la API externa');
    }
  }
}
