import IWaterService from '../../interfaces/water/IWaterService.js';

/**
 * Implementación del Servicio de Agua
 */
export default class WaterService extends IWaterService {
  /**
   * Constructor para WaterService
   * @param {Object} userRepository - Repositorio para operaciones de usuario
   * @param {Object} waterRepository - Repositorio para operaciones de agua
   */
  constructor(userRepository, waterRepository) {
    super();
    this.userRepository = userRepository;
    this.waterRepository = waterRepository;
  }

  /**
   * Obtener el consumo de agua por usuario y fecha
   * @param {Object} params - Parámetros de consulta
   * @returns {Promise<Object>} - Datos de consumo de agua
   */
  async getWaterByUserAndDate({ email, date }) {
    // Obtener el ID del usuario desde el correo electrónico
    const user = await this.userRepository.findUserByEmail(email);
    const userId = user.idusuario;
    
    // Obtener los datos de agua desde el repositorio
    return await this.waterRepository.getWaterByUserAndDate(userId, date);
  }

  /**
   * Obtener el tamaño de la botella para un usuario
   * @param {Object} params - Parámetros de consulta
   * @returns {Promise<Object>} - Datos de tamaño de la botella
   */
  async getBottleSize({ email }) {
    // Obtener el ID del usuario desde el correo electrónico
    const user = await this.userRepository.findUserByEmail(email);
    const userId = user.idusuario;
    
    // Obtener el tamaño de la botella desde el repositorio
    return await this.waterRepository.getBottleSize(userId);
  }

  /**
   * Actualizar los datos de consumo de agua
   * @param {Object} waterData - Datos de agua
   * @returns {Promise<Object>} - Resultado de la actualización
   */
  async updateWaterData({ email, date, aguasllenadas, tamano_botella }) {
    // Obtener el ID del usuario desde el correo electrónico
    const user = await this.userRepository.findUserByEmail(email);
    const userId = user.idusuario;
    
    // Preparar los datos para el repositorio
    const waterDataForRepo = {
      aguasllenadas,
      tamano_botella
    };
    
    // Actualizar los datos de agua en el repositorio
    return await this.waterRepository.updateWaterData(userId, date, waterDataForRepo);
  }

  /**
   * Establecer el objetivo de consumo de agua
   * @param {Object} goalData - Datos del objetivo
   * @returns {Promise<Object>} - Resultado de establecer el objetivo de consumo de agua
   */
  async setWaterGoal({ email, waterGoal }) {
    // Obtener el ID del usuario desde el correo electrónico
    const user = await this.userRepository.findUserByEmail(email);
    const userId = user.idusuario;
    
    // Parsear el objetivo de consumo de agua
    const parsedWaterGoal = waterGoal === 0 ? null : parseInt(waterGoal);
    
    // Establecer el objetivo de consumo de agua en el repositorio
    return await this.waterRepository.setWaterGoal(userId, parsedWaterGoal);
  }

  /**
   * Obtener el objetivo de consumo de agua
   * @param {Object} params - Parámetros de consulta
   * @returns {Promise<Object>} - Datos del objetivo de consumo de agua
   */
  async getWaterGoal({ email }) {
    // Obtener el ID del usuario desde el correo electrónico
    const user = await this.userRepository.findUserByEmail(email);
    const userId = user.idusuario;
    
    // Obtener el objetivo de consumo de agua desde el repositorio
    return await this.waterRepository.getWaterGoal(userId);
  }
}
