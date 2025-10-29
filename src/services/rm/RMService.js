import IRMService from '../../interfaces/rm/IRMService.js';
import { ValidationError } from '../../utils/errors.js';
import { getIdUsuarioByEmail } from '../../utils/helpers.js';

/**
 * Implementación del Servicio de RM
 */
export default class RMService extends IRMService {
  /**
   * Constructor para RMService
   * @param {Object} rmCalculatorService - Servicio para cálculos de RM
   * @param {Object} rmRepository - Repositorio para persistencia de datos de RM
   */
  constructor(rmCalculatorService, rmRepository) {
    super();
    this.rmCalculatorService = rmCalculatorService;
    this.rmRepository = rmRepository;
  }

  /**
   * Calcular el one rep max
   * @param {Object} params - Parámetros para el cálculo
   * @param {number} params.weight - Peso levantado
   * @param {string} params.unit - Unidad de peso (kg o lb)
   * @param {number} params.reps - Repeticiones realizadas
   * @param {number} params.rpe - Tasa de esfuerzo percibido (1-10)
   * @param {string} params.exercise - Nombre del ejercicio
   * @param {string} [params.formula] - Fórmula específica a usar (opcional)
   * @returns {Promise<number>} - One rep max calculado
   */
  async calculateOneRepMax({ weight, unit, reps, rpe, exercise, formula }) {
    try {
      return this.rmCalculatorService.calculateOneRepMax({ 
        weight, 
        unit, 
        reps, 
        rpe, 
        exercise,
        formula
      });
    } catch (error) {
      console.error('Error in calculateOneRepMax:', error);
      throw error;
    }
  }

  /**
   * Guardar el one rep max
   * @param {Object} params - Parámetros para guardar
   * @param {string} params.email - Correo electrónico del usuario
   * @param {number} params.weight - Peso levantado
   * @param {string} params.unit - Unidad de peso (kg o lb)
   * @param {number} params.reps - Repeticiones realizadas
   * @param {number} params.rpe - Tasa de esfuerzo percibido (1-10)
   * @param {number} params.rm_maximo - One rep max calculado
   * @param {string} params.fecha - Fecha del registro
   * @param {string} params.exercise - Nombre del ejercicio
   * @returns {Promise<Object>} - Mensaje de éxito
   */
  async saveOneRepMax({ email, weight, unit, reps, rpe, rm_maximo, fecha, exercise }) {
    try {
      const idusuario = await getIdUsuarioByEmail(email);
      
      return await this.rmRepository.saveRMRecord({
        idusuario,
        weight,
        unit,
        reps,
        rpe,
        rm_maximo,
        fecha,
        exercise
      });
    } catch (error) {
      console.error('Error in saveOneRepMax:', error);
      throw error;
    }
  }

  /**
   * Obtener el progreso de RM para un usuario y ejercicio
   * @param {Object} params - Parámetros para la consulta
   * @param {string} params.email - Correo electrónico del usuario
   * @param {string} params.exercise - Nombre del ejercicio
   * @returns {Promise<Array>} - Array of RM records
   */
  async getRMProgress({ email, exercise }) {
    try {
      const idusuario = await getIdUsuarioByEmail(email);
      return await this.rmRepository.getRMRecords(idusuario, exercise);
    } catch (error) {
      console.error('Error in getRMProgress:', error);
      throw error;
    }
  }
}