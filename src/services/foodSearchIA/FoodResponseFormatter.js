import IFoodResponseFormatter from '../../interfaces/foodSearchIA/IFoodResponseFormatter.js';

/**
 * Implementación del Formateador de Respuesta de Alimento
 */
export default class FoodResponseFormatter extends IFoodResponseFormatter {
  /**
   * Generar un ID de 7 dígitos aleatorio
   * @returns {number} - ID de 7 dígitos aleatorio
   */
  generate7DigitId() {
    return Math.floor(1000000 + Math.random() * 9000000);
  }

  /**
   * Formatear la respuesta de análisis de alimento
   * @param {string} foodName - Nombre del alimento
   * @param {string} foodDescription - Descripción nutricional del alimento
   * @returns {Object} - Respuesta de alimento formateada
   */
  formatResponse(foodName, foodDescription) {
    return {
      foods: {
        food: [
          {
            food_description: foodDescription,
            food_id: this.generate7DigitId(),
            food_name: foodName,
            food_type: "Generic",
            food_url: "",
          },
        ],
        max_results: "1",
        page_number: "0",
        total_results: "1",
      },
    };
  }

  /**
   * Analizar la respuesta de OpenAI para extraer información de alimento
   * @param {string} responseContent - Contenido de la respuesta de OpenAI
   * @returns {Object} - Información de alimento analizada
   */
  parseOpenAIResponse(responseContent) {
    const lines = responseContent.split("\n");
    if (lines.length < 2) {
      throw new Error("Asegúrate de que la imagen contenga un alimento identificable.");
    }

    const foodNameMatch = lines[0].match(/Food name: (.*?)\./);
    if (!foodNameMatch) {
      throw new Error("No se pudo identificar el nombre del alimento en la respuesta de OpenAI.");
    }

    const foodName = foodNameMatch[1];

    // Verificar si OpenAI indicó que el alimento es desconocido (si no se pudo identificar el alimento)
    if (foodName.toLowerCase() === "unknown") {
      throw new Error("No se pudo identificar ningún alimento en la imagen proporcionada.");
    }

    const foodDescriptionMatch = lines[1].match(
      /Per 100g - Calories: (\d+)kcal \| Fat: ([\d.]+)g \| Carbs: ([\d.]+)g \| Protein: ([\d.]+)g/
    );
    if (!foodDescriptionMatch) {
      throw new Error("No se pudo parsear la información nutricional en la respuesta de OpenAI.");
    }

    const foodDescription = `Per 100g - Calories: ${foodDescriptionMatch[1]}kcal | Fat: ${foodDescriptionMatch[2]}g | Carbs: ${foodDescriptionMatch[3]}g | Protein: ${foodDescriptionMatch[4]}g`;

    return {
      foodName,
      foodDescription
    };
  }
}
