import axios from "axios";
import dotenv from "dotenv";
import IFoodImageAnalysisService from '../../interfaces/foodSearchIA/IFoodImageAnalysisService.js';

dotenv.config();

/**
 * Implementación del Servicio de Análisis de Imágenes de Alimento con OpenAI
 */
export default class OpenAIFoodAnalysisService extends IFoodImageAnalysisService {
  /**
   * Constructor para OpenAIFoodAnalysisService
   * @param {Object} imageProcessingService - Servicio para procesamiento de imágenes
   * @param {Object} foodResponseFormatter - Servicio para formatear respuestas de alimentos
   */
  constructor(imageProcessingService, foodResponseFormatter) {
    super();
    this.imageProcessingService = imageProcessingService;
    this.foodResponseFormatter = foodResponseFormatter;
    this.OPENAI_API_KEY = process.env.OPENAI_API_KEY;
    this.OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";
  }

  /**
   * Analizar imagen de alimento para obtener información nutricional
   * @param {Object} file - Archivo de imagen subido
   * @returns {Promise<Object>} - Información nutricional del alimento
   */
  async analyzeFoodImage(file) {
    try {
      const base64Image = this.imageProcessingService.imageToBase64(file);

      const response = await axios.post(
        this.OPENAI_API_URL,
        {
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are a nutrition expert. Identify the food in the image and provide its nutritional information per 100g. Return the response in two lines:\n" +
                "First line: 'Food name: <food name in Spanish>.'\n" +
                "Second line: 'Per 100g - Calories: <number>kcal | Fat: <number>g | Carbs: <number>g | Protein: <number>g.'\n" +
                "Ensure the nutritional values are numeric and do not include additional text or explanations. If you cannot identify the food or the image does not contain food, respond with 'Food name: Unknown. Per 100g - Calories: 0kcal | Fat: 0g | Carbs: 0g | Protein: 0g.'",
            },
            {
              role: "user",
              content: [
                {
                  type: "image_url",
                  image_url: {
                    url: base64Image,
                  },
                },
                {
                  type: "text",
                  text: "Identify the food in this image and provide its nutritional information per 100g.",
                },
              ],
            },
          ],
          max_tokens: 150,
          temperature: 0.3,
        },
        {
          headers: {
            Authorization: `Bearer ${this.OPENAI_API_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      const responseContent = response.data.choices[0].message.content.trim();
      console.log("Respuesta de OpenAI:", responseContent);

      // Analizar la respuesta de OpenAI
      const { foodName, foodDescription } = this.foodResponseFormatter.parseOpenAIResponse(responseContent);

      // Formatear respuesta
      return this.foodResponseFormatter.formatResponse(foodName, foodDescription);
    } catch (error) {
      // Manejo de errores específicos para ciertos casos
      if (error.response && error.response.status === 401) {
        throw new Error("Error de autenticación: Verifica que la clave de API de OpenAI sea correcta.");
      } else if (error.response && error.response.status === 429) {
        throw new Error("Límite de cuota de OpenAI alcanzado. Intenta de nuevo más tarde.");
      } else if (error.message.includes("base64")) {
        throw new Error("Error al procesar la imagen: Asegúrate de que el archivo sea una imagen válida.");
      } else {
        // Error genérico con mensaje personalizado (si no se pudo identificar el alimento)
        throw new Error(error.message || "Error al analizar la imagen. Por favor, intenta con una imagen clara de un alimento.");
      }
    }
  }
}
