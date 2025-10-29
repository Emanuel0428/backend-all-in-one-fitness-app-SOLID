import RMServiceFactory from '../../services/rm/RMServiceFactory.js';

const rmService = RMServiceFactory.getRMService();

export default class RMMutationController {
  /** Guardar registro de 1RM */
  async saveOneRepMax(req, res) {
    try {
      const { email, weight, unit, reps, rpe, rm_maximo, fecha, exercise } = req.body;
      if (!email || !weight || !unit || !reps || !rpe || !rm_maximo || !fecha || !exercise) {
        return res.status(400).json({ error: 'Faltan datos requeridos: email, weight, unit, reps, rpe, rm_maximo, fecha y exercise son obligatorios' });
      }
      if (weight <= 0 || reps <= 0 || rpe < 1 || rpe > 10 || reps > 30 || rm_maximo <= 0) {
        return res.status(400).json({ error: 'Valores inválidos: weight, reps y rm_maximo deben ser > 0, rpe entre 1 y 10, reps <= 30' });
      }
      if (!['kg', 'lb'].includes(unit)) {
        return res.status(400).json({ error: 'Unidad inválida: debe ser "kg" o "lb"' });
      }
      const result = await rmService.saveOneRepMax({ email, weight, unit, reps, rpe, rm_maximo, fecha, exercise });
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error al guardar el 1RM' });
    }
  }
}


