import IUnitConversionStrategy from '../../../interfaces/food/IUnitConversionStrategy.js';

/**
 * Estrategia de conversión de onzas a otras unidades
 * Maneja las conversiones donde la unidad fuente es onzas
 */
export default class OunceConversionStrategy extends IUnitConversionStrategy {
  /**
   * Convertir un valor de onzas a la unidad objetivo
   * @param {number} value - El valor a convertir
   * @param {number} baseQuantity - La cantidad base para la conversión
   * @param {string} sourceUnit - La unidad fuente (debe ser 'oz')
   * @param {string} targetUnit - La unidad objetivo
   * @returns {number} - El valor convertido
   */
  convert(value, baseQuantity, sourceUnit, targetUnit) {
    if (sourceUnit !== 'oz') {
      throw new Error('OunceConversionStrategy can only convert from ounces');
    }
    
    let factor = 1;
    
    if (targetUnit === 'oz') {
      // Mismo tipo de unidad - simplemente ajustamos por la cantidad base
      factor = value / baseQuantity;
    } else if (targetUnit === 'g') {
      // Convertir de onzas a gramos
      factor = (value * 28.3495) / baseQuantity;
    } else if (targetUnit === 'cup') {
      // Convertir de onzas a tazas
      factor = (value / 8) / baseQuantity;
    } else {
      throw new Error(`Unsupported target unit: ${targetUnit}`);
    }
    
    return factor;
  }
}