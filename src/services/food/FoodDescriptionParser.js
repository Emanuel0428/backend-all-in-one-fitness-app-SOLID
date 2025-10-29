import GramConversionStrategy from './strategies/GramConversionStrategy.js';
import OunceConversionStrategy from './strategies/OunceConversionStrategy.js';
import CupConversionStrategy from './strategies/CupConversionStrategy.js';
import UnitConversionStrategy from './strategies/UnitConversionStrategy.js';
import NutritionCalculator from './NutritionCalculator.js';
import UnitExtractor from './UnitExtractor.js';

/**
 * Clase utilitaria para analizar descripciones de alimentos
 * Esto sigue el Principio de Responsabilidad Única al manejar solo el análisis de descripciones de alimentos
 * Implementa el patrón Strategy para las conversiones de unidades
 */
export default class FoodDescriptionParser {
  /**
   * Constructor para FoodDescriptionParser
   */
  constructor() {
    this.unitStrategy = null;
    this.nutritionCalculator = new NutritionCalculator();
    this.unitExtractor = new UnitExtractor();
    
    // Inicializar las estrategias
    this.strategies = {
      'g': new GramConversionStrategy(),
      'oz': new OunceConversionStrategy(),
      'cup': new CupConversionStrategy(),
      'unit': new UnitConversionStrategy()
    };
  }

  /**
   * Establecer la estrategia de conversión de unidades
   * @param {Object} strategy - La estrategia de conversión a utilizar
   */
  setUnitStrategy(strategy) {
    this.unitStrategy = strategy;
  }

  /**
   * Seleccionar automáticamente la estrategia de conversión basada en la unidad base
   * @param {string} baseUnit - La unidad base para la conversión
   */
  selectStrategy(baseUnit) {
    if (this.strategies[baseUnit]) {
      this.setUnitStrategy(this.strategies[baseUnit]);
    } else {
      this.setUnitStrategy(this.strategies['unit']);
    }
  }

  /**
   * Procesar los datos de alimentos y aplicar la conversión de unidades
   * @param {Object} parsedDescription - Los datos de descripción analizados
   * @param {Object} quantityInfo - La información de cantidad y unidad
   * @returns {Object} - Los datos de nutrición ajustados
   */
  process(parsedDescription, quantityInfo) {
    const { quantity: adjustedQuantity, unit: adjustedUnit } = quantityInfo;
    
    // Extraer la unidad base y la cantidad base usando el extractor
    const { baseUnit, baseQuantity } = this.unitExtractor.extractBaseUnitAndQuantity(parsedDescription);

    let factor = 1;
    
    if (adjustedQuantity && adjustedUnit && baseQuantity && baseUnit) {
      // Seleccionar la estrategia apropiada para la unidad base
      this.selectStrategy(baseUnit);
      
      if (this.unitStrategy) {
        try {
          factor = this.unitStrategy.convert(adjustedQuantity, baseQuantity, baseUnit, adjustedUnit);
        } catch (error) {
          console.error(`Error en la conversión: ${error.message}`);
          // Si hay un error en la estrategia específica, intentamos con la estrategia de unidad genérica
          this.setUnitStrategy(this.strategies['unit']);
          factor = this.unitStrategy.convert(adjustedQuantity, baseQuantity, baseUnit, adjustedUnit);
        }
      }
    }

    // Calcular valores de nutrición ajustados
    const adjustedNutrition = this.nutritionCalculator.calculateAdjustedNutrition(parsedDescription, factor);

    return {
      ...adjustedNutrition,
      perg: adjustedUnit === 'g' ? adjustedQuantity : parsedDescription.perg,
      peroz: adjustedUnit === 'oz' ? adjustedQuantity : parsedDescription.peroz,
      percup: adjustedUnit === 'cup' ? adjustedQuantity : parsedDescription.percup,
      peru: adjustedUnit === 'unit' ? adjustedQuantity : parsedDescription.peru,
    };
  }

  /**
   * Analizar una cadena de descripción de alimento en datos estructurados de nutrición
   * @param {string} description - Cadena de descripción de alimento
   * @returns {Object} - Datos de nutrición analizados
   */
  parseDescription(description) {
    const result = {
      calories: null,
      fat: null,
      carbs: null,
      protein: null,
      perg: null,
      peroz: null,
      percup: null,
      peru: null,
    };

    if (!description) {
      return result;
    }

    const parts = description.split(' - ');
    if (parts.length < 2) {
      return result;
    }

    const perPart = parts[0].trim();
    const perMatchG = perPart.match(/Per\s+(\d+(?:\.\d+)?)\s*g/i);
    const perMatchOz = perPart.match(/Per\s+([\d\/]+)\s*(fl\s*)?oz/i);
    const perMatchCup = perPart.match(/Per\s+([\d\/]+)\s*(cup|cups)/i);
    const perMatchUnit = perPart.match(/Per\s+(\d+)\s*(\w+)/i);

    if (perMatchG) {
      result.perg = parseInt(perMatchG[1], 10);
    } else if (perMatchOz) {
      const ozValue = perMatchOz[1];
      result.peroz = this.parseFraction(ozValue);
    } else if (perMatchCup) {
      const cupValue = perMatchCup[1];
      result.percup = this.parseFraction(cupValue);
    } else if (perMatchUnit) {
      const unitValue = perMatchUnit[1];
      result.peru = parseInt(unitValue, 10);
    }

    const nutritionPart = parts[1].split(' | ');
    nutritionPart.forEach((item) => {
      if (item.includes('Calories')) {
        const match = item.match(/Calories:\s*(\d+)\s*kcal/i);
        if (match) result.calories = parseInt(match[1], 10);
      } else if (item.includes('Fat')) {
        const match = item.match(/Fat:\s*([\d.]+)\s*g/i);
        if (match) result.fat = parseFloat(match[1]);
      } else if (item.includes('Carbs')) {
        const match = item.match(/Carbs:\s*([\d.]+)\s*g/i);
        if (match) result.carbs = parseFloat(match[1]);
      } else if (item.includes('Protein')) {
        const match = item.match(/Protein:\s*([\d.]+)\s*g/i);
        if (match) result.protein = parseFloat(match[1]);
      }
    });

    return result;
  }

  /**
   * Analizar una cadena de fracción en un valor numérico o una cadena de fracción
   * @param {string} value - Cadena de fracción
   * @returns {number|string|null} - Fracción analizada
   */
  parseFraction(value) {
    if (typeof value !== 'string') return null;

    const fractionMatch = value.match(/^(\d+)(?:\/(\d+))?$/);
    if (fractionMatch) {
      const whole = fractionMatch[1];
      const numerator = fractionMatch[2] ? fractionMatch[2] : null;
      if (numerator) {
        return `${whole}/${numerator}`;
      }
      return parseInt(whole, 10);
    }
    return parseInt(value, 10) || null;
  }

  /**
   * Extraer cantidad y unidad de la descripción de alimento
   * @param {string} description - Descripción de alimento
   * @returns {Object} - Cantidad y unidad extraídas
   */
  extractQuantityAndUnit(description) {
    const perMatchG = description.match(/Per\s+(\d+(?:\.\d+)?)\s*g/i);
    const perMatchOz = description.match(/Per\s+([\d\/]+)\s*(fl\s*)?oz/i);
    const perMatchCup = description.match(/Per\s+([\d\/]+)\s*(cup|cups)/i);
    const perMatchUnit = description.match(/Per\s+(\d+)\s*(\w+)/i);

    let quantity = null;
    let unit = null;

    if (perMatchG) {
      quantity = parseInt(perMatchG[1], 10);
      unit = 'g';
    } else if (perMatchOz) {
      quantity = this.parseFraction(perMatchOz[1]);
      unit = 'oz';
    } else if (perMatchCup) {
      quantity = this.parseFraction(perMatchCup[1]);
      unit = 'cup';
    } else if (perMatchUnit) {
      quantity = parseInt(perMatchUnit[1], 10);
      unit = 'unit';
    }

    return { quantity, unit };
  }

  /**
   * Calcular valores de nutrición ajustados basados en la cantidad
   * @param {Object} parsedDescription - Datos de descripción analizados
   * @param {Object} quantityInfo - Información de cantidad y unidad
   * @returns {Object} - Valores de nutrición ajustados
   */
  calculateAdjustedNutrition(parsedDescription, quantityInfo) {
    return this.process(parsedDescription, quantityInfo);
  }
}