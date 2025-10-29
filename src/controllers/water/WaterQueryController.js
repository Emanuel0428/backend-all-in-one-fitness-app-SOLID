import WaterServiceFactory from '../../services/water/WaterServiceFactory.js';

const waterService = WaterServiceFactory.getWaterService();

export default class WaterQueryController {
  async getWaterByUserAndDate(req, res) {
    try {
      const { email, date } = req.query;
      if (!email || !date) {
        return res.status(400).json({ error: 'Email y fecha son requeridos.' });
      }
      const result = await waterService.getWaterByUserAndDate({ email, date });
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error en el servidor.' });
    }
  }

  async getBottleSize(req, res) {
    try {
      const { email } = req.query;
      if (!email) {
        return res.status(400).json({ error: 'El email es requerido.' });
      }
      const result = await waterService.getBottleSize({ email });
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error al consultar el tamaño de la botella.' });
    }
  }

  async getWaterGoal(req, res) {
    try {
      const { email } = req.query;
      if (!email) {
        return res.status(400).json({ error: 'Falta el parámetro email.' });
      }
      const result = await waterService.getWaterGoal({ email });
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Ocurrió un error inesperado. Intenta de nuevo.' });
    }
  }
}


