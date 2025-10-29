import { getCalorieGoalByUserId } from '../../controllers/auth/index.js';

/**
 * Servicio para manejar datos de calorías
 * Esto sigue el Principio de Responsabilidad Única al manejar solo operaciones de datos de calorías
 */
export default class CaloriesDataService {
  /**
   * Constructor para CaloriesDataService
   * @param {Object} foodService - Servicio para operaciones de alimentos
   * @param {Object} userRepository - Repositorio para operaciones de usuario
   */
  constructor(foodService, userRepository) {
    this.foodService = foodService;
    this.userRepository = userRepository;
  }

  /**
   * Obtener datos de calorías para un usuario
   * @param {number} idusuario - ID del usuario
   * @param {string} message - Mensaje del usuario
   * @returns {Promise<string>} - Datos de calorías formateados
   */
  async fetchCaloriesData(idusuario, message) {
    console.log('fetchCaloriesData - Iniciando con idusuario:', idusuario);
    try {
      console.log('fetchCaloriesData - Llamando a getCalorieGoalByUserId con idusuario:', idusuario);
      const calorieGoalData = await getCalorieGoalByUserId(idusuario);
      console.log('fetchCaloriesData - Resultado de getCalorieGoalByUserId:', calorieGoalData);
      const calorieGoal = calorieGoalData?.calorieGoal ?? null;
      console.log('fetchCaloriesData - Objetivo de calorías extraído:', calorieGoal);

      console.log('fetchCaloriesData - Llamando a getEmailByUserId con idusuario:', idusuario);
      const email = await this.userRepository.getEmailByUserId(idusuario);
      console.log('fetchCaloriesData - Email obtenido:', email);

      const date = new Date().toLocaleDateString("en-CA", { timeZone: "America/Bogota" });
      console.log('fetchCaloriesData - Fecha actual:', date);
      console.log('fetchCaloriesData - Llamando a foodService.getFoodsByUserAndDate con email:', email, 'y date:', date);
      const foodData = await this.foodService.getFoodsByUserAndDate({ email, date });
      console.log('fetchCaloriesData - Resultado de foodService.getFoodsByUserAndDate:', JSON.stringify(foodData, null, 2));

      console.log('fetchCaloriesData - Combinando alimentos de todas las categorías');
      const allFoods = [
        ...(foodData.foods.Desayuno || []),
        ...(foodData.foods.Almuerzo || []),
        ...(foodData.foods.Merienda || []),
        ...(foodData.foods.Cena || []),
      ];
      console.log('fetchCaloriesData - Alimentos combinados (allFoods):', JSON.stringify(allFoods, null, 2));

      console.log('fetchCaloriesData - Calculando total de calorías');
      const totalCalories = allFoods.reduce((sum, food) => {
        const calories = parseFloat(food.calorias) || 0;
        console.log('fetchCaloriesData - Calorías de alimento:', food.nombre_comida, calories);
        return sum + calories;
      }, 0);
      console.log('fetchCaloriesData - Total de calorías calculado:', totalCalories);

      const lowerMessage = message.toLowerCase();
      if (lowerMessage.includes('objetivo')) {
        console.log('fetchCaloriesData - Respondiendo con objetivo de calorías');
        return `Tu objetivo de calorías es ${calorieGoal ?? 'no establecido'}. ¿Quieres establecer uno?`;
      }
      console.log('fetchCaloriesData - Respondiendo con total de calorías y objetivo');
      return `Hoy has consumido ${totalCalories} calorías. Tu objetivo es ${calorieGoal ?? 'no establecido'}.`;
    } catch (error) {
      console.error('fetchCaloriesData - Error al procesar calorías:', error.message);
      return 'Lo siento, no pude obtener tu información de calorías. ¿En qué más te ayudo?';
    }
  }
}
