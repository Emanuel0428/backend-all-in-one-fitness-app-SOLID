import RoutineServiceFactory from '../../services/routine/RoutineServiceFactory.js';
import { NotFoundError, ForbiddenError, ValidationError } from '../../utils/errors.js';

const routineService = RoutineServiceFactory.getRoutineService();

export default class RoutineMutationController {
  /** Crear una nueva rutina */
  async createRoutine(req, res) {
    const { user_email, day, name, exercises } = req.body;
    if (!user_email || !day || !name) {
      return res.status(400).json({ error: 'Faltan datos requeridos' });
    }
    try {
      const routine = await routineService.createRoutine({ user_email, day, name, exercises });
      res.status(201).json({ routine });
    } catch (error) {
      console.error('Error en createRoutine:', error);
      const status = error instanceof ValidationError ? 400 : (error instanceof NotFoundError ? 404 : 500);
      res.status(status).json({ error: error.message || 'Error al crear la rutina' });
    }
  }

  /** Actualizar una rutina */
  async updateRoutine(req, res) {
    const { id } = req.params;
    const { exercises, fecha } = req.body;
    try {
      const routine = await routineService.updateRoutine(id, { exercises, fecha });
      res.status(200).json({ routine });
    } catch (error) {
      console.error('Error en updateRoutine:', error);
      const status = error instanceof NotFoundError ? 404 : (error instanceof ForbiddenError ? 403 : (error instanceof ValidationError ? 400 : 500));
      res.status(status).json({ error: error.message || 'Error al actualizar la rutina' });
    }
  }

  /** Eliminar una rutina */
  async deleteRoutine(req, res) {
    const { id } = req.params;
    try {
      await routineService.deleteRoutine(id);
      res.status(200).json({ message: 'Rutina eliminada correctamente' });
    } catch (error) {
      console.error('Error en deleteRoutine:', error);
      res.status(500).json({ error: error.message || 'Error al eliminar la rutina' });
    }
  }
}


