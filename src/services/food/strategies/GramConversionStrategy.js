import IUnitConversionStrategy from '../../../interfaces/food/IUnitConversionStrategy.js';

/**
 * Estrategia de conversión de gramos a otras unidades
 * Maneja las conversiones donde la unidad fuente es gramos
 */
export default class GramConversionStrategy extends IUnitConversionStrategy {
  /**
   * Convertir un valor de gramos a la unidad objetivo
   * @param {number} value - El valor a convertir
   * @param {number} baseQuantity - La cantidad base para la conversión
   * @param {string} sourceUnit - La unidad fuente (debe ser 'g')
   * @param {string} targetUnit - La unidad objetivo
   * @returns {number} - El valor convertido
   */
  convert(value, baseQuantity, sourceUnit, targetUnit) {
    if (sourceUnit !== 'g') {
      throw new Error('GramConversionStrategy can only convert from grams');
    }
    
    let factor = 1;
    
    if (targetUnit === 'g') {
      // Mismo tipo de unidad - simplemente ajustamos por la cantidad base
      factor = value / baseQuantity;
    } else if (targetUnit === 'oz') {
      // Convertir de gramos a onzas
      factor = (value / 28.3495) / baseQuantity;
    } else if (targetUnit === 'cup') {
      // Convertir de gramos a tazas
      factor = (value / 240) / baseQuantity;
    } else {
      throw new Error(`Unsupported target unit: ${targetUnit}`);
    }
    
    return factor;
  }
}