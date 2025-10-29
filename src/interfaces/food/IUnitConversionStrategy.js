/**
 * Interface for unit conversion strategies
 * Follows the Strategy Pattern to encapsulate different unit conversion algorithms
 */
export default class IUnitConversionStrategy {
  /**
   * Convert a value from source unit to target unit
   * @param {number} value - The value to convert
   * @param {number} baseQuantity - The base quantity for the conversion
   * @param {string} sourceUnit - The source unit
   * @param {string} targetUnit - The target unit
   * @returns {number} - The converted value
   */
  convert(value, baseQuantity, sourceUnit, targetUnit) {
    throw new Error('Method convert() must be implemented');
  }
}
