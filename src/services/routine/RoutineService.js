import IRoutineService from '../../interfaces/routine/IRoutineService.js';
import { NotFoundError, ForbiddenError } from '../../utils/errors.js';

/**
 * Implementación del Servicio de Rutina
 */
export default class RoutineService extends IRoutineService {
  /**
   * Constructor para RoutineService
   * @param {Object} userRepository - Repositorio para operaciones de usuario
   * @param {Object} routineRepository - Repositorio para operaciones de rutina
   */
  constructor(userRepository, routineRepository) {
    super();
    this.userRepository = userRepository;
    this.routineRepository = routineRepository;
  }

  /**
   * Obtener todas las rutinas para un usuario
   * @param {string} email - Correo electrónico del usuario
   * @returns {Promise<Array>} - Array de rutinas
   */
  async getUserRoutines(email) {
    // Obtener el ID del usuario desde el correo electrónico
    const user = await this.userRepository.findUserByEmail(email);
    
    if (!user) {
      throw new NotFoundError('Usuario no encontrado');
    }
    
    // Obtener las rutinas por el ID del usuario
    return await this.routineRepository.getRoutinesByUserId(user.idusuario);
  }

  /**
   * Crear una nueva rutina
   * @param {Object} routineData - Datos de la rutina
   * @returns {Promise<Object>} - Rutina creada
   */
  async createRoutine(routineData) {
    const { user_email, day, name, exercises } = routineData;
    
    // Obtener el ID del usuario desde el correo electrónico
    const user = await this.userRepository.findUserByEmail(user_email);
    
    if (!user) {
      throw new NotFoundError('Usuario no encontrado');
    }
    
    // Obtener el ID del día desde el nombre
    const id_dia = await this.routineRepository.getDayIdByName(day);
    
    if (!id_dia) {
      throw new NotFoundError('Día no encontrado');
    }
    
    // Crear la rutina
    return await this.routineRepository.createRoutine({
      idusuario: user.idusuario,
      id_dia,
      rutina: name,
      ejercicios: exercises || [],
    });
  }

  /**
   * Update a routine
   * @param {string|number} id - Routine ID
   * @param {Object} updateData - Update data
   * @returns {Promise<Object>} - Updated routine
   */
  async updateRoutine(id, updateData) {
    const { exercises, fecha } = updateData;
    
    // Get routine by ID
    const routine = await this.routineRepository.getRoutineById(id);
    
    if (!routine) {
      throw new NotFoundError('Rutina no encontrada');
    }
    
    // If date is provided, update routine history
    if (fecha) {
      const today = new Date().toISOString().split('T')[0];
      
      if (fecha < today) {
        throw new ForbiddenError('No se pueden modificar sets de días anteriores');
      }
      
      await this.routineRepository.updateOrCreateRoutineHistory(id, fecha, exercises);
    } else {
      // Otherwise, update routine exercises
      await this.routineRepository.updateRoutineExercises(id, exercises);
    }
    
    return {
      id: routine.id,
      day: routine.day,
      name: routine.name,
      exercises: exercises || routine.exercises || [],
    };
  }

  /**
   * Delete a routine
   * @param {string|number} id - Routine ID
   * @returns {Promise<Object>} - Result of deletion
   */
  async deleteRoutine(id) {
    // Delete routine history first
    await this.routineRepository.deleteRoutineHistory(id);
    
    // Then delete the routine
    return await this.routineRepository.deleteRoutine(id);
  }

  /**
   * Get a routine by ID
   * @param {string|number} id - Routine ID
   * @param {string} [date] - Date in YYYY-MM-DD format
   * @returns {Promise<Object>} - Routine data
   */
  async getRoutineById(id, date) {
    // Get routine by ID
    const routine = await this.routineRepository.getRoutineById(id);
    
    if (!routine) {
      throw new NotFoundError('Rutina no encontrada');
    }
    
    let exercises = routine.exercises;
    
    // If date is provided, get routine history
    if (date) {
      const historialData = await this.routineRepository.getRoutineHistoryByDate(id, date);
      
      if (historialData && historialData.length > 0) {
        const historialMap = new Map(historialData.map((entry) => [entry.id_ejercicio, entry]));
        
        exercises = exercises.map((exercise) => {
          const historialEntry = historialMap.get(exercise.id);
          if (historialEntry) {
            return {
              ...exercise,
              series: historialEntry.series || [],
              note: historialEntry.note || '',
            };
          }
          return exercise;
        });
      }
    }
    
    return {
      id: routine.id,
      day: routine.day,
      name: routine.name,
      exercises,
    };
  }
}
