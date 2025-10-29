import IRoutineRepository from '../../interfaces/routine/IRoutineRepository.js';
import RoutineReadRepository from './RoutineReadRepository.js';
import RoutineWriteRepository from './RoutineWriteRepository.js';

export default class SupabaseRoutineRepository extends IRoutineRepository {
  constructor() {
    super();
    this.readRepo = new RoutineReadRepository();
    this.writeRepo = new RoutineWriteRepository();
  }

  async getRoutinesByUserId(userId) {
    return this.readRepo.getRoutinesByUserId(userId);
  }

  async createRoutine(routineData) {
    return this.writeRepo.createRoutine(routineData);
  }

  async getRoutineById(id) {
    return this.readRepo.getRoutineById(id);
  }

  async updateRoutineExercises(id, exercises) {
    return this.writeRepo.updateRoutineExercises(id, exercises);
  }

  async deleteRoutine(id) {
    return this.writeRepo.deleteRoutine(id);
  }

  async getRoutineHistoryByDate(routineId, date) {
    return this.readRepo.getRoutineHistoryByDate(routineId, date);
  }

  async updateOrCreateRoutineHistory(routineId, date, exercises) {
    return this.writeRepo.updateOrCreateRoutineHistory(routineId, date, exercises);
  }

  async deleteRoutineHistory(routineId) {
    return this.writeRepo.deleteRoutineHistory(routineId);
  }

  async getDayIdByName(dayName) {
    return this.readRepo.getDayIdByName(dayName);
  }
}


