import IUnitConversionStrategy from '../../../interfaces/food/IUnitConversionStrategy.js';

/**
   * Estrategia de conversión de tazas a otras unidades
   * Maneja las conversiones donde la unidad fuente es tazas
 */
export default class CupConversionStrategy extends IUnitConversionStrategy {
  /**
   * Convertir un valor de tazas a la unidad objetivo
   * @param {number} value - El valor a convertir
   * @param {number} baseQuantity - La cantidad base para la conversión
   * @param {string} sourceUnit - La unidad fuente (debe ser 'cup')
   * @param {string} targetUnit - La unidad objetivo
   * @returns {number} - El valor convertido
   */
  convert(value, baseQuantity, sourceUnit, targetUnit) {
    if (sourceUnit !== 'cup') {
      throw new Error('CupConversionStrategy can only convert from cups');
    }
    
    let factor = 1;
    
    if (targetUnit === 'cup') {
      // Mismo tipo de unidad - simplemente ajustamos por la cantidad base
      factor = value / baseQuantity;
    } else if (targetUnit === 'g') {
      // Convertir de tazas a gramos
      factor = (value * 240) / baseQuantity;
    } else if (targetUnit === 'oz') {
      // Convertir de tazas a onzas
      factor = (value * 8) / baseQuantity;
    } else {
      throw new Error(`Unsupported target unit: ${targetUnit}`);
    }
    
    return factor;
  }
}