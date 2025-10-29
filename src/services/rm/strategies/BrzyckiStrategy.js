import IRMCalculationStrategy from '../../../interfaces/rm/IRMCalculationStrategy.js';

/**
 * Estrategia de cálculo de One Rep Max usando la fórmula de Brzycki
 * Fórmula: 1RM = weight * (36 / (37 - reps))
 * Generalmente más precisa para ejercicios de aislamiento o con reps > 10
 */
export default class BrzyckiStrategy extends IRMCalculationStrategy {
  /**
   * Calcular el One Rep Max usando la fórmula de Brzycki
   * @param {Object} params - Parámetros para el cálculo
   * @param {number} params.weight - Peso levantado en kg
   * @param {number} params.reps - Repeticiones realizadas
   * @param {number} params.rpe - Tasa de esfuerzo percibido (1-10)
   * @returns {number} - One Rep Max calculado en kg
   */
  calculate({ weight, reps, rpe }) {
    // Fórmula de Brzycki: 1RM = weight * (36 / (37 - reps))
    const oneRm = weight * (36 / (37 - reps));
    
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
    // La fórmula de Brzycki es generalmente mejor para ejercicios de aislamiento
    return !isCompound;
  }
}
