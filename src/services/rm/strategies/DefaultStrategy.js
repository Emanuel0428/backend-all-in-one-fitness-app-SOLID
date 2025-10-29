import IRMCalculationStrategy from '../../../interfaces/rm/IRMCalculationStrategy.js';

/**
 * Estrategia de cálculo de One Rep Max por defecto
 * Utiliza una combinación de Epley y Brzycki según el número de repeticiones
 * Sirve como fallback cuando ninguna otra estrategia es aplicable
 */
export default class DefaultStrategy extends IRMCalculationStrategy {
  /**
   * Calcular el One Rep Max usando una estrategia adaptativa
   * @param {Object} params - Parámetros para el cálculo
   * @param {number} params.weight - Peso levantado en kg
   * @param {number} params.reps - Repeticiones realizadas
   * @param {number} params.rpe - Tasa de esfuerzo percibido (1-10)
   * @returns {number} - One Rep Max calculado en kg
   */
  calculate({ weight, reps, rpe }) {
    let oneRm;
    
    // Usar Epley para pocas repeticiones, Brzycki para muchas
    if (reps <= 10) {
      // Fórmula de Epley: 1RM = weight * (1 + reps/30)
      oneRm = weight * (1 + reps / 30);
    } else {
      // Fórmula de Brzycki: 1RM = weight * (36 / (37 - reps))
      oneRm = weight * (36 / (37 - reps));
    }
    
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
    // Esta es la estrategia por defecto, siempre es aplicable
    return true;
  }
}
