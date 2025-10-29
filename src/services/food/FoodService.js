import IFoodService from '../../interfaces/food/IFoodService.js';
import { ForbiddenError, NotFoundError } from '../../utils/errors.js';

/**
 * Implementación del Servicio de Alimentos
 */
export default class FoodService extends IFoodService {
  /**
   * Constructor para FoodService
   * @param {Object} userRepository - Repositorio para operaciones de usuario
   * @param {Object} foodRepository - Repositorio para operaciones de alimentos
   * @param {Object} externalFoodApiService - Servicio para operaciones de API externa de alimentos
   * @param {Object} foodDescriptionParser - Utilidad para analizar descripciones de alimentos
   */
  constructor(userRepository, foodRepository, externalFoodApiService, foodDescriptionParser) {
    super();
    this.userRepository = userRepository;
    this.foodRepository = foodRepository;
    this.externalFoodApiService = externalFoodApiService;
    this.foodDescriptionParser = foodDescriptionParser;
    this.TIMEZONE = 'America/Bogota';
  }

  /**
   * Buscar alimentos en la API externa
   * @param {Object} searchParams - Parámetros de búsqueda
   * @returns {Promise<Object>} - Resultados de la búsqueda
   */
  async searchFoods({ query, max_results }) {
    return await this.externalFoodApiService.searchFoods(query, max_results);
  }

  /**
   * Agregar un alimento a los registros del usuario
   * @param {Object} foodData - Datos del alimento
   * @returns {Promise<Object>} - Resultado de la adición de alimento
   */
  async addFood({ email, food_id, food_name, food_description, type }) {
    // Obtener ID del usuario desde el email
    const user = await this.userRepository.findUserByEmail(email);
    const userId = user.idusuario;
    
    // Analizar descripción de alimento
    const parsedDescription = this.foodDescriptionParser.parseDescription(food_description);
    
    // Extraer cantidad y unidad
    const quantityInfo = this.foodDescriptionParser.extractQuantityAndUnit(food_description);
    
    // Calcular valores de nutrición ajustados
    const adjustedNutrition = this.foodDescriptionParser.calculateAdjustedNutrition(
      parsedDescription, 
      quantityInfo
    );
    
    // Obtener fecha actual en timezone Bogotá y conservarla con offset -05:00
    const now = new Date();
    const localDateISOString = now
      .toLocaleString('sv-SE', { timeZone: this.TIMEZONE })
      .replace(' ', 'T') + '-05:00';
    // Preparar datos de alimento para el repositorio
    const foodDataForRepo = {
      id_comida: food_id,
      nombre_comida: food_name,
      descripcion: food_description,
      fecha: localDateISOString,
      calorias: adjustedNutrition.calories,
      grasas: adjustedNutrition.fat,
      carbs: adjustedNutrition.carbs,
      proteina: adjustedNutrition.protein,
      perg: adjustedNutrition.perg,
      peroz: adjustedNutrition.peroz,
      percup: adjustedNutrition.percup,
      peru: adjustedNutrition.peru,
      tipo: type
    };
    
    // Agregar alimento al repositorio
    return await this.foodRepository.addFood(userId, foodDataForRepo);
  }

  /**
   * Obtener alimentos por usuario y fecha
   * @param {Object} params - Parámetros de consulta
   * @returns {Promise<Object>} - Alimentos por tipo
   */
  async getFoodsByUserAndDate({ email, date }) {
    // Obtener ID del usuario desde el email
    const user = await this.userRepository.findUserByEmail(email);
    const userId = user.idusuario;
    
    // Obtener alimentos desde el repositorio
    const foods = await this.foodRepository.getFoodsByUserAndDate(userId, date);
    
    // Organizar alimentos por tipo
    const organizedFoods = {
      Desayuno: [],
      Almuerzo: [],
      Merienda: [],
      Cena: [],
    };
    
    // Verificar si la fecha es hoy
    const now = new Date();
    const isToday = date === now.toLocaleDateString("en-CA", { timeZone: this.TIMEZONE });
    
    // Procesar cada elemento de alimento
    foods.forEach((food) => {
      if (food.tipo && organizedFoods[food.tipo]) {
        organizedFoods[food.tipo].push({
          ...food,
          isEditable: new Date(food.fecha).toLocaleDateString("en-CA", { timeZone: this.TIMEZONE }) === 
                      now.toLocaleDateString("en-CA", { timeZone: this.TIMEZONE }),
        });
      }
    });
    
    return {
      foods: organizedFoods,
      currentFoodType: null,
      isToday,
    };
  }

  /**
   * Eliminar un registro de alimento
   * @param {Object} params - Parámetros de eliminación
   * @returns {Promise<Object>} - Resultado de la eliminación
   */
  async deleteFood({ email, id_registro }) {
    // Obtener ID del usuario desde el email
    const user = await this.userRepository.findUserByEmail(email);
    const userId = user.idusuario;
    
    // Verificar si el alimento existe y pertenece al usuario
    const food = await this.foodRepository.getFoodById(userId, id_registro);
    
    if (!food) {
      throw new NotFoundError(`Comida con id_registro ${id_registro} no encontrada para este usuario`);
    }
    
    if (food.idusuario !== userId) {
      throw new ForbiddenError('No tienes permiso para eliminar esta comida');
    }
    
    // Eliminar alimento
    return await this.foodRepository.deleteFood(userId, id_registro);
  }

  /**
   * Actualizar un registro de alimento
   * @param {Object} foodData - Datos del alimento
   * @returns {Promise<Object>} - Resultado de la actualización
   */
  async updateFood({ email, food_id, food_name, food_description, type, id_registro }) {
    // Obtener ID del usuario desde el email
    const user = await this.userRepository.findUserByEmail(email);
    const userId = user.idusuario;
    
    // Verificar si el alimento existe y pertenece al usuario
    const food = await this.foodRepository.getFoodById(userId, id_registro);
    
    if (!food) {
      throw new NotFoundError(`Comida con id_registro ${id_registro} no encontrada para este usuario`);
    }
    
    if (food.idusuario !== userId) {
      throw new ForbiddenError('No tienes permiso para actualizar esta comida');
    }
    
    // Analizar descripción de alimento
    const parsedDescription = this.foodDescriptionParser.parseDescription(food_description);
    
    // Extraer cantidad y unidad
    const quantityInfo = this.foodDescriptionParser.extractQuantityAndUnit(food_description);
    
    // Calcular valores de nutrición ajustados
    const adjustedNutrition = this.foodDescriptionParser.calculateAdjustedNutrition(
      parsedDescription, 
      quantityInfo
    );
    
    // Obtener fecha actual en timezone Bogotá y conservarla con offset -05:00
    const now = new Date();
    const localDateISOString = now
      .toLocaleString('sv-SE', { timeZone: this.TIMEZONE })
      .replace(' ', 'T') + '-05:00';
    
    // Preparar datos de alimento para el repositorio
    const foodDataForRepo = {
      id_comida: food_id,
      nombre_comida: food_name,
      descripcion: food_description,
      fecha: localDateISOString,
      calorias: adjustedNutrition.calories,
      grasas: adjustedNutrition.fat,
      carbs: adjustedNutrition.carbs,
      proteina: adjustedNutrition.protein,
      perg: adjustedNutrition.perg,
      peroz: adjustedNutrition.peroz,
      percup: adjustedNutrition.percup,
      peru: adjustedNutrition.peru,
      tipo: type
    };
    
    // Actualizar alimento
    return await this.foodRepository.updateFood(id_registro, foodDataForRepo);
  }
}
