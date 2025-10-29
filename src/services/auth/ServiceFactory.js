import AuthService from './AuthService.js';
import CalorieGoalService from './CalorieGoalService.js';
import PasswordValidatorService from './PasswordValidatorService.js';
import SupabaseUserRepository from '../../repositories/user/SupabaseUserRepository.js';
import SupabaseCalorieGoalRepository from '../../repositories/user/SupabaseCalorieGoalRepository.js';
import SupabaseAuthProvider from './SupabaseAuthProvider.js';

/**
 * Factoría para crear servicios con dependencias
 * Esto sigue el Principio de Inversión de Dependencias al crear y inyectar dependencias
 */
export default class ServiceFactory {
  /**
   * Obtener una instancia del AuthService con sus dependencias
   * @returns {AuthService} - AuthService configurado
   */
  static getAuthService() {
    const userRepository = new SupabaseUserRepository();
    const passwordValidator = new PasswordValidatorService();
    const authProvider = new SupabaseAuthProvider();
    return new AuthService(userRepository, passwordValidator, authProvider);
  }

  /**
   * Obtener una instancia del CalorieGoalService con sus dependencias
   * @returns {CalorieGoalService} - CalorieGoalService configurado
   */
  static getCalorieGoalService() {
    const userRepository = new SupabaseUserRepository();
    const calorieGoalRepository = new SupabaseCalorieGoalRepository();
    return new CalorieGoalService(userRepository, calorieGoalRepository);
  }

  /**
   * Obtener una instancia del PasswordValidatorService
   * @returns {PasswordValidatorService} - PasswordValidatorService
   */
  static getPasswordValidatorService() {
    return new PasswordValidatorService();
  }

  /**
   * Obtener una instancia del UserRepository
   * @returns {SupabaseUserRepository} - UserRepository
   */
  static getUserRepository() {
    return new SupabaseUserRepository();
  }
}
