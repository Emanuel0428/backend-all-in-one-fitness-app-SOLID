import ICalorieGoalService from '../../interfaces/auth/ICalorieGoalService.js';

/**
 * Implementación del Servicio de Objetivo de Calorías
 * Esto sigue el Principio de Responsabilidad Única al manejar solo operaciones de objetivo de calorías
 */
export default class CalorieGoalService extends ICalorieGoalService {
  /**
   * Constructor para CalorieGoalService
   * @param {Object} userRepository - Repositorio para operaciones de usuario
   * @param {Object} calorieGoalRepository - Repositorio para operaciones de objetivo de calorías
   */
  constructor(userRepository, calorieGoalRepository) {
    super();
    this.userRepository = userRepository;
    this.calorieGoalRepository = calorieGoalRepository;
  }

  /**
   * Establecer el objetivo de calorías para un usuario
   * @param {Object} goalData - Datos del objetivo de calorías
   * @returns {Promise<Object>} - Resultado de establecer el objetivo de calorías
   */
  async setCalorieGoal({ email, calorieGoal }) {
    // Obtener el ID del usuario desde el email
    const user = await this.userRepository.findUserByEmail(email);
    const userId = user.idusuario;
    
    // Establecer el objetivo de calorías
    return await this.calorieGoalRepository.setForUser(userId, calorieGoal);
  }

  /**
   * Obtener el objetivo de calorías para un usuario
   * @param {string} email - Email del usuario
   * @returns {Promise<Object>} - Objetivo de calorías del usuario
   */
  async getCalorieGoal(email) {
    // Obtener el ID del usuario desde el email
    const user = await this.userRepository.findUserByEmail(email);
    const userId = user.idusuario;
    
    // Obtener el objetivo de calorías
    return await this.calorieGoalRepository.getByUserId(userId);
  }

  /**
   * Obtener el objetivo de calorías por ID de usuario
   * @param {number} userId - ID del usuario
   * @returns {Promise<Object>} - Objetivo de calorías del usuario
   */
  async getCalorieGoalByUserId(userId) {
    // Obtener el usuario por ID
    const user = await this.userRepository.findUserById(userId);
    if (!user) {
      throw new Error('No se encontró el usuario con ese ID.');
    }
    
    // Obtener el objetivo de calorías
    return await this.calorieGoalRepository.getByUserId(userId);
  }
}
