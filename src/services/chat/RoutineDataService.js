import { getUserRoutinesByIdOrEmail } from '../../controllers/Routine/index.js';

/**
 * Servicio para manejar datos de rutina
 * Esto sigue el Principio de Responsabilidad Única al manejar solo operaciones de datos de rutina
 */
export default class RoutineDataService {
  /**
   * Obtener datos de rutina para un usuario
   * @param {number} idusuario - ID del usuario
   * @returns {Promise<string>} - Datos de rutina formateados
   */
  async fetchRoutineData(idusuario) {
    try {
      console.log('processChatMessage - Llamando a getUserRoutines con idusuario:', idusuario);
      const routines = await getUserRoutinesByIdOrEmail(idusuario);
      console.log('processChatMessage - Resultado de getUserRoutines:', routines);
      if (routines.length === 0) {
        console.log('processChatMessage - No se encontraron rutinas');
        return 'No tienes rutinas registradas. ¿Quieres crear una nueva rutina?';
      } else {
        console.log('processChatMessage - Respondiendo con número de rutinas');
        return `Tienes ${routines.length} rutinas registradas. ¿Quieres ver los detalles de alguna?`;
      }
    } catch (error) {
      console.error('processChatMessage - Error al procesar rutinas:', error.message);
      return 'Lo siento, no pude obtener tu información de rutinas. ¿En qué más te ayudo?';
    }
  }
}
