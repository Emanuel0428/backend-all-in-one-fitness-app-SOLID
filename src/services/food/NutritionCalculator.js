/**
 * Clase utilitaria para calcular los valores nutricionales ajustados
 * Esto sigue el Principio de Responsabilidad Única al manejar solo el cálculo de valores nutricionales
 * Implementa el patrón Strategy para las conversiones de unidades
 */
export default class NutritionCalculator {
  /**
   * Calcular los valores nutricionales ajustados basados en el factor de conversión
   * @param {Object} foodData - Los datos del alimento que contienen información nutricional
   * @param {number} factor - El factor de conversión a aplicar
   * @returns {Object} - Los valores nutricionales ajustados
   */
  calculateAdjustedNutrition(foodData, factor) {
    const adjustedCalories = foodData.calories ? Math.round(foodData.calories * factor) : null;
    const adjustedFat = foodData.fat ? Number((foodData.fat * factor).toFixed(2)) : null;
    const adjustedCarbs = foodData.carbs ? Number((foodData.carbs * factor).toFixed(2)) : null;
    const adjustedProtein = foodData.protein ? Number((foodData.protein * factor).toFixed(2)) : null;

    return {
      calories: adjustedCalories,
      fat: adjustedFat,
      carbs: adjustedCarbs,
      protein: adjustedProtein
    };
  }
}
