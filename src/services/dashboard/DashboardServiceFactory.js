import DashboardService from './DashboardService.js';
import SupabaseDashboardRepository from '../../repositories/dashboard/SupabaseDashboardRepository.js';
import SupabaseUserRepository from '../../repositories/user/SupabaseUserRepository.js';

/**
 * Factoría para crear servicios de dashboard con dependencias
 * Esto sigue el Principio de Inversión de Dependencias al crear y inyectar dependencias
 */
export default class DashboardServiceFactory {
  /**
   * Obtener una instancia del DashboardService con sus dependencias
   * @returns {DashboardService} - DashboardService configurado
   */
  static getDashboardService() {
    const userRepository = new SupabaseUserRepository();
    const dashboardRepository = new SupabaseDashboardRepository();
    
    return new DashboardService(userRepository, dashboardRepository);
  }

  /**
   * Obtener una instancia del DashboardRepository
   * @returns {SupabaseDashboardRepository} - DashboardRepository
   */
  static getDashboardRepository() {
    return new SupabaseDashboardRepository();
  }
}
