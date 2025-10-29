import RMServiceFactory from '../../services/rm/RMServiceFactory.js';

const rmService = RMServiceFactory.getRMService();

export default class RMQueryController {
  /** Calcular 1RM */
  async calculateOneRepMax(req, res) {
    try {
      const { weight, unit, reps, rpe, exercise, formula } = req.body;
      if (!weight || !unit || !reps || !rpe || !exercise) {
        return res.status(400).json({ error: 'Faltan datos requeridos: weight, unit, reps, rpe y exercise son obligatorios' });
      }
      if (weight <= 0 || reps <= 0 || rpe < 1 || rpe > 10 || reps > 30) {
        return res.status(400).json({ error: 'Valores inválidos: weight y reps deben ser > 0, rpe entre 1 y 10, reps <= 30' });
      }
      if (!['kg', 'lb'].includes(unit)) {
        return res.status(400).json({ error: 'Unidad inválida: debe ser "kg" o "lb"' });
      }
      
      // Permitir que el usuario especifique la fórmula (opcional)
      const result = await rmService.calculateOneRepMax({ 
        weight, 
        unit, 
        reps, 
        rpe, 
        exercise,
        formula // Opcional: 'epley', 'brzycki', 'lander'
      });
      
      return res.status(200).json({ 
        oneRepMax: result,
        formula: formula || 'auto' // Informar qué fórmula se utilizó
      });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error al calcular el 1RM' });
    }
  }

  /** Obtener progreso del 1RM */
  async getRMProgress(req, res) {
    try {
      const { email, exercise } = req.query;
      if (!email || !exercise) {
        return res.status(400).json({ error: 'Faltan datos requeridos: email y exercise son obligatorios' });
      }
      const result = await rmService.getRMProgress({ email, exercise });
      return res.status(200).json({ rmRecords: result });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error al obtener el progreso del 1RM' });
    }
  }
}