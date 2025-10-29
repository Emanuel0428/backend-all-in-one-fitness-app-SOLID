/**
 * Interfaz para estrategias de cálculo de One Rep Max
 * Esto sigue el Principio de Segregación de Interfaces al definir un método específico
 * que todas las estrategias de cálculo deben implementar.
 */
export default class IRMCalculationStrategy {
  /**
   * Calcular el One Rep Max basado en los parámetros proporcionados
   * @param {Object} params - Parámetros para el cálculo
   * @param {number} params.weight - Peso levantado en kg
   * @param {number} params.reps - Repeticiones realizadas
   * @param {number} params.rpe - Tasa de esfuerzo percibido (1-10)
   * @returns {number} - One Rep Max calculado en kg
   */
  calculate({ weight, reps, rpe }) {
    throw new Error('Method calculate() must be implemented');
  }

  /**
   * Verificar si esta estrategia es aplicable para el ejercicio dado
   * @param {string} exercise - Nombre del ejercicio
   * @param {boolean} isCompound - Indica si el ejercicio es compuesto
   * @returns {boolean} - True si la estrategia es aplicable, false en caso contrario
   */
  isApplicable(exercise, isCompound) {
    throw new Error('Method isApplicable() must be implemented');
  }
}
