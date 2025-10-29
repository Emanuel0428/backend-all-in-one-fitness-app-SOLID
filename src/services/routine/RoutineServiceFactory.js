import RoutineService from './RoutineService.js';
import SupabaseRoutineRepository from '../../repositories/routine/SupabaseRoutineRepository.js';
import SupabaseUserRepository from '../../repositories/user/SupabaseUserRepository.js';

/**
 * Factoría para crear servicios de rutina con dependencias
 * Esto sigue el Principio de Inversión de Dependencias al crear y inyectar dependencias
 */
export default class RoutineServiceFactory {
  /**
   * Obtener una instancia del RoutineService con sus dependencias
   * @returns {RoutineService} - RoutineService configurado
   */
  static getRoutineService() {
    const userRepository = new SupabaseUserRepository();
    const routineRepository = new SupabaseRoutineRepository();
    
    return new RoutineService(userRepository, routineRepository);
  }

  /**
   * Obtener una instancia del RoutineRepository
   * @returns {SupabaseRoutineRepository} - RoutineRepository
   */
  static getRoutineRepository() {
    return new SupabaseRoutineRepository();
  }

  /**
   * Obtener una instancia del UserRepository
   * @returns {SupabaseUserRepository} - UserRepository
   */
  static getUserRepository() {
    return new SupabaseUserRepository();
  }
}
