import IDashboardService from '../../interfaces/dashboard/IDashboardService.js';
import { NotFoundError } from '../../utils/errors.js';

/**
 * Implementación del Servicio de Dashboard
 */
export default class DashboardService extends IDashboardService {
  /**
   * Constructor para DashboardService
   * @param {Object} userRepository - Repositorio para operaciones de usuario
   * @param {Object} dashboardRepository - Repositorio para operaciones de dashboard
   */
  constructor(userRepository, dashboardRepository) {
    super();
    this.userRepository = userRepository;
    this.dashboardRepository = dashboardRepository;
  }

  /**
   * Obtener datos de dashboard para un usuario
   * @param {Object} params - Parámetros de consulta
   * @returns {Promise<Object>} - Datos de dashboard
   */
  async getDashboardData({ email, startDate, endDate }) {
    // Obtener ID del usuario desde el email
    const user = await this.userRepository.findUserByEmail(email);
    
    if (!user) {
      throw new NotFoundError('Usuario no encontrado');
    }
    
    const userId = user.idusuario;
    
    // Ajustar fechas para el timezone
    const start = new Date(startDate);
    start.setHours(start.getHours() - 5);
    const end = new Date(endDate);
    end.setHours(end.getHours() - 5);
    
    // Obtener datos de alimentos
    const foodData = await this.dashboardRepository.getFoodData(userId, start, end);
    
    // Calcular totales de calorías y macronutrientes
    const calorieIntake = {
      totalCalories: 0,
      totalProteins: 0,
      totalFats: 0,
      totalCarbs: 0,
      dailyBreakdown: [],
    };
    
    if (foodData && foodData.length > 0) {
      foodData.forEach((entry) => {
        calorieIntake.totalCalories += parseFloat(entry.calorias) || 0;
        calorieIntake.totalProteins += parseFloat(entry.proteina) || 0;
        calorieIntake.totalFats += parseFloat(entry.grasas) || 0;
        calorieIntake.totalCarbs += parseFloat(entry.carbs) || 0;
        
        const entryDate = new Date(entry.fecha).toISOString().split("T")[0];
        const existingDay = calorieIntake.dailyBreakdown.find(
          (day) => day.date === entryDate
        );
        
        if (existingDay) {
          existingDay.calories += parseFloat(entry.calorias) || 0;
        } else {
          calorieIntake.dailyBreakdown.push({
            date: entryDate,
            calories: parseFloat(entry.calorias) || 0,
          });
        }
      });
    }
    
    // Obtener objetivo de calorías
    const calorieGoalData = await this.dashboardRepository.getCalorieGoal(userId);
    const calorieGoal = calorieGoalData || 2000; // Por defecto a 2000 si no está seteado
    
    // Obtener datos de agua
    const waterData = await this.dashboardRepository.getWaterData(userId, start, end);
    
    // Calcular total de agua ingerida
    let totalWater = 0;
    if (waterData && waterData.length > 0) {
      waterData.forEach((entry) => {
        const bottles = parseFloat(entry.aguasllenadas) || 0;
        const bottleSize = parseFloat(entry.tamano_botella) || 500;
        totalWater += bottles * bottleSize;
      });
    }
    
    // Preparar respuesta
    return {
      calorieIntake,
      calorieGoal,
      waterIntake: totalWater,
    };
  }
}
