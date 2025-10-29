import RoutineServiceFactory from '../../services/routine/RoutineServiceFactory.js';
import { NotFoundError } from '../../utils/errors.js';

const routineService = RoutineServiceFactory.getRoutineService();

export default class RoutineQueryController {
  /** Obtener todas las rutinas para un usuario */
  async getUserRoutines(req, res) {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ error: 'El correo del usuario es requerido' });
    }
    try {
      const routines = await routineService.getUserRoutines(email);
      res.status(200).json({ routines });
    } catch (error) {
      console.error('Error en getUserRoutines:', error);
      const status = error instanceof NotFoundError ? 404 : 500;
      res.status(status).json({ error: error.message || 'Error al consultar las rutinas' });
    }
  }

  /** Obtener una rutina por ID */
  async getRoutineById(req, res) {
    const { id } = req.params;
    const { date } = req.query;
    try {
      const routine = await routineService.getRoutineById(id, date);
      res.status(200).json({ routine });
    } catch (error) {
      console.error('Error en getRoutineById:', error);
      const status = error instanceof NotFoundError ? 404 : 500;
      res.status(status).json({ error: error.message || 'Error al consultar la rutina' });
    }
  }

  /** Uso interno (no HTTP) para ChatService */
  async getUserRoutinesByIdOrEmail(userIdOrEmail) {
    try {
      if (typeof userIdOrEmail === 'number') {
        const userRepository = RoutineServiceFactory.getUserRepository();
        const user = await userRepository.findUserById(userIdOrEmail);
        return await routineService.getUserRoutines(user.Correo);
      }
      return await routineService.getUserRoutines(userIdOrEmail);
    } catch (error) {
      console.error('Error en getUserRoutinesByIdOrEmail:', error);
      throw error;
    }
  }
}


