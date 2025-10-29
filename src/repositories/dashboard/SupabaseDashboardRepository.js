import IDashboardRepository from '../../interfaces/dashboard/IDashboardRepository.js';
import DashboardReadRepository from './DashboardReadRepository.js';

export default class SupabaseDashboardRepository extends IDashboardRepository {
  constructor() {
    super();
    this.readRepo = new DashboardReadRepository();
  }

  async getFoodData(userId, startDate, endDate) {
    return this.readRepo.getFoodData(userId, startDate, endDate);
  }

  async getCalorieGoal(userId) {
    return this.readRepo.getCalorieGoal(userId);
  }

  async getWaterData(userId, startDate, endDate) {
    return this.readRepo.getWaterData(userId, startDate, endDate);
  }
}


