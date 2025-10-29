import IWaterRepository from '../../interfaces/water/IWaterRepository.js';
import WaterReadRepository from './WaterReadRepository.js';
import WaterWriteRepository from './WaterWriteRepository.js';

/**
 * Implementación de Supabase para el Repositorio de Agua
 * Esto sigue el Patrón de Repositorio y implementa la interfaz IWaterRepository
 */
export default class SupabaseWaterRepository extends IWaterRepository {
  constructor() {
    super();
    this.readRepo = new WaterReadRepository();
    this.writeRepo = new WaterWriteRepository();
  }

  /** Obtener el consumo de agua por usuario y fecha */
  async getWaterByUserAndDate(userId, date) {
    return this.readRepo.getWaterByUserAndDate(userId, date);
  }

  /** Obtener el tamaño de la botella para un usuario */
  async getBottleSize(userId) {
    return this.readRepo.getBottleSize(userId);
  }

  /** Actualizar los datos de consumo de agua */
  async updateWaterData(userId, date, waterData) {
    return this.writeRepo.updateWaterData(userId, date, waterData);
  }

  /** Obtener el objetivo de agua para un usuario */
  async getWaterGoal(userId) {
    return this.readRepo.getWaterGoal(userId);
  }

  /** Establecer el objetivo de agua para un usuario */
  async setWaterGoal(userId, waterGoal) {
    return this.writeRepo.setWaterGoal(userId, waterGoal);
  }
}


