import IFoodRepository from '../../interfaces/food/IFoodRepository.js';
import FoodReadRepository from './FoodReadRepository.js';
import FoodWriteRepository from './FoodWriteRepository.js';

/**
 * Implementación de Supabase para el Repositorio de Comidas
 */
export default class SupabaseFoodRepository extends IFoodRepository {
  constructor() {
    super();
    this.readRepo = new FoodReadRepository();
    this.writeRepo = new FoodWriteRepository();
  }

  async addFood(userId, foodData) {
    return this.writeRepo.addFood(userId, foodData);
  }

  async getFoodsByUserAndDate(userId, date) {
    return this.readRepo.getFoodsByUserAndDate(userId, date);
  }

  async getFoodById(userId, recordId) {
    return this.readRepo.getFoodById(userId, recordId);
  }

  async deleteFood(userId, recordId) {
    return this.writeRepo.deleteFood(userId, recordId);
  }

  async updateFood(recordId, foodData) {
    return this.writeRepo.updateFood(recordId, foodData);
  }
}


