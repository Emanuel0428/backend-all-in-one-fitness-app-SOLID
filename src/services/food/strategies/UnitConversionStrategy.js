import IUnitConversionStrategy from '../../../interfaces/food/IUnitConversionStrategy.js';

/**
 * Estrategia de conversión para unidades personalizadas (como porciones)
 * Maneja conversiones donde la unidad es personalizada o cuando las unidades son iguales
 */
export default class UnitConversionStrategy extends IUnitConversionStrategy {
  /**
   * Convertir un valor cuando las unidades son iguales o personalizadas
   * @param {number} value - El valor a convertir
   * @param {number} baseQuantity - La cantidad base para la conversión
   * @param {string} sourceUnit - La unidad de origen
   * @param {string} targetUnit - La unidad de destino
   * @returns {number} - El factor de conversión
   */
  convert(value, baseQuantity, sourceUnit, targetUnit) {
    // Si las unidades son iguales, simplemente calculamos el factor
    if (sourceUnit === targetUnit) {
      return value / baseQuantity;
    }
    
    // Si alguna de las unidades es personalizada, no podemos hacer una conversión estándar
    if (sourceUnit === 'unit' || targetUnit === 'unit') {
      // En este caso, asumimos una relación 1:1 para unidades personalizadas
      return value / baseQuantity;
    }
    
    throw new Error(`UnitConversionStrategy no puede manejar la conversión de ${sourceUnit} a ${targetUnit}`);
  }
}
