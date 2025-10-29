/**
 * Clase responsable de extraer información de unidades de los datos de alimentos
 * Esto sigue el Principio de Responsabilidad Única al manejar solo la extracción de unidades
 */
export default class UnitExtractor {
  /**
   * Extraer la unidad base y la cantidad base de los datos de descripción
   * @param {Object} parsedDescription - Los datos de descripción analizados
   * @returns {Object} - La unidad base y la cantidad base
   */
  extractBaseUnitAndQuantity(parsedDescription) {
    let baseUnit = null;
    let baseQuantity = null;
    
    if (parsedDescription.perg) {
      baseUnit = 'g';
      baseQuantity = parsedDescription.perg;
    } else if (parsedDescription.peroz) {
      baseUnit = 'oz';
      baseQuantity = parsedDescription.peroz;
    } else if (parsedDescription.percup) {
      baseUnit = 'cup';
      baseQuantity = parsedDescription.percup;
    } else if (parsedDescription.peru) {
      baseUnit = 'unit';
      baseQuantity = parsedDescription.peru;
    }
    
    return { baseUnit, baseQuantity };
  }
}
