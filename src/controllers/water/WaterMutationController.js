import WaterServiceFactory from '../../services/water/WaterServiceFactory.js';

const waterService = WaterServiceFactory.getWaterService();

export default class WaterMutationController {
  async updateWaterData(req, res) {
    try {
      const { email, date, aguasllenadas, tamano_botella } = req.body;
      if (!email || !date || aguasllenadas === undefined) {
        return res.status(400).json({ error: 'Email, fecha y aguas llenadas son requeridos.' });
      }
      const result = await waterService.updateWaterData({ email, date, aguasllenadas, tamano_botella });
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error en el servidor.' });
    }
  }

  async setWaterGoal(req, res) {
    try {
      const { email, waterGoal } = req.body;
      if (!email || waterGoal === undefined) {
        return res.status(400).json({ error: 'Faltan datos requeridos: email y waterGoal.' });
      }
      if (!Number.isInteger(waterGoal)) {
        return res.status(400).json({ error: 'El objetivo de agua debe ser un número entero.' });
      }
      if (waterGoal !== 0 && waterGoal < 1000) {
        return res.status(400).json({ error: 'El objetivo de agua debe ser 0 (para eliminar) o mayor o igual a 1000 ml.' });
      }
      const result = await waterService.setWaterGoal({ email, waterGoal });
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Ocurrió un error inesperado. Intenta de nuevo.' });
    }
  }
}


