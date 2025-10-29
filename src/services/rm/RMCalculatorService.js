import EpleyStrategy from './strategies/EpleyStrategy.js';
import BrzyckiStrategy from './strategies/BrzyckiStrategy.js';
import LanderStrategy from './strategies/LanderStrategy.js';
import DefaultStrategy from './strategies/DefaultStrategy.js';

/**
 * Servicio para calcular el one rep max
 * Esto sigue el Principio de Responsabilidad Única al manejar solo los cálculos de RM
 * Implementa el patrón Strategy para diferentes algoritmos de cálculo
 */
export default class RMCalculatorService {
  /**
   * Constructor para RMCalculatorService
   */
  constructor() {
    // Inicializar las estrategias de cálculo
    this.strategies = [
      new EpleyStrategy(),
      new BrzyckiStrategy(),
      new LanderStrategy(),
      new DefaultStrategy() // Siempre debe ser la última como fallback
    ];
  }

  /**
   * Convertir peso entre kg y lb
   * @param {number} value - Valor del peso
   * @param {string} fromUnit - Unidad de origen (kg o lb)
   * @param {string} toUnit - Unidad de destino (kg o lb)
   * @returns {number} - Peso convertido
   */
  convertWeight(value, fromUnit, toUnit) {
    if (fromUnit === toUnit) return value;
    return toUnit === 'kg'
      ? Math.round(value * 0.453592)
      : Math.round(value / 0.453592);
  }

  /**
   * Verificar si un ejercicio es un movimiento compuesto
   * @param {string} exercise - Nombre del ejercicio
   * @returns {boolean} - True si es compuesto, false en caso contrario
   */
  isCompoundExercise(exercise) {
    return [
      'Peso Muerto',
      'Sentadilla',
      'Press de Banca',
      'Press Militar',
    ].includes(exercise);
  }

  /**
   * Seleccionar la estrategia más adecuada para el ejercicio dado
   * @param {string} exercise - Nombre del ejercicio
   * @returns {Object} - La estrategia seleccionada
   */
  selectStrategy(exercise) {
    const isCompound = this.isCompoundExercise(exercise);
    
    // Buscar la primera estrategia aplicable
    for (const strategy of this.strategies) {
      if (strategy.isApplicable(exercise, isCompound)) {
        return strategy;
      }
    }
    
    // Si ninguna estrategia es aplicable (no debería ocurrir debido a DefaultStrategy)
    return this.strategies[this.strategies.length - 1];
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
   * @returns {number} - One rep max calculado
   */
  calculateOneRepMax({ weight, unit, reps, rpe, exercise, formula }) {
    // Convertir el peso a kg para cálculos internos
    const weightInKg = unit === 'lb' ? this.convertWeight(weight, 'lb', 'kg') : weight;
    
    // Seleccionar la estrategia adecuada
    let selectedStrategy;
    
    // Si se especifica una fórmula, usarla
    if (formula) {
      switch (formula.toLowerCase()) {
        case 'epley':
          selectedStrategy = this.strategies[0]; // EpleyStrategy
          break;
        case 'brzycki':
          selectedStrategy = this.strategies[1]; // BrzyckiStrategy
          break;
        case 'lander':
          selectedStrategy = this.strategies[2]; // LanderStrategy
          break;
        default:
          selectedStrategy = this.selectStrategy(exercise);
      }
    } else {
      selectedStrategy = this.selectStrategy(exercise);
    }
    
    // Calcular el 1RM usando la estrategia seleccionada
    const oneRmInKg = selectedStrategy.calculate({
      weight: weightInKg,
      reps,
      rpe
    });
    
    // Convertir de nuevo a la unidad original si es necesario
    return unit === 'lb' ? this.convertWeight(oneRmInKg, 'kg', 'lb') : oneRmInKg;
  }
}