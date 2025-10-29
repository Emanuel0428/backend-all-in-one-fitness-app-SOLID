import IRMCalculationStrategy from '../../../interfaces/rm/IRMCalculationStrategy.js';

/**
 * Estrategia de cálculo de One Rep Max usando la fórmula de Lander
 * Fórmula: 1RM = (100 * weight) / (101.3 - 2.67123 * reps)
 * Considerada una de las más precisas para un amplio rango de repeticiones
 */
export default class LanderStrategy extends IRMCalculationStrategy {
  /**
   * Calcular el One Rep Max usando la fórmula de Lander
   * @param {Object} params - Parámetros para el cálculo
   * @param {number} params.weight - Peso levantado en kg
   * @param {number} params.reps - Repeticiones realizadas
   * @param {number} params.rpe - Tasa de esfuerzo percibido (1-10)
   * @returns {number} - One Rep Max calculado en kg
   */
  calculate({ weight, reps, rpe }) {
    // Fórmula de Lander: 1RM = (100 * weight) / (101.3 - 2.67123 * reps)
    const oneRm = (100 * weight) / (101.3 - 2.67123 * reps);
    
    // Ajustar según el RPE (Rate of Perceived Exertion)
    const rpeAdjustment = 1 + (10 - rpe) * 0.027;
    
    // Redondear al entero más cercano
    return Math.round(oneRm * rpeAdjustment);
  }

  /**
   * Verificar si esta estrategia es aplicable para el ejercicio dado
   * @param {string} exercise - Nombre del ejercicio
   * @param {boolean} isCompound - Indica si el ejercicio es compuesto
   * @returns {boolean} - True si la estrategia es aplicable, false en caso contrario
   */
  isApplicable(exercise, isCompound) {
    // La fórmula de Lander es versátil y puede usarse como fallback
    // o para ejercicios específicos donde se ha comprobado su precisión
    const specificExercises = ['Press Militar', 'Dominadas'];
    return specificExercises.includes(exercise);
  }
}
