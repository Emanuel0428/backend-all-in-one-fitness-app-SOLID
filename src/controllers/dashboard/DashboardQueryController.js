import DashboardServiceFactory from '../../services/dashboard/DashboardServiceFactory.js';
import { NotFoundError, ValidationError } from '../../utils/errors.js';

const dashboardService = DashboardServiceFactory.getDashboardService();

export default class DashboardQueryController {
  /** Obtener datos del dashboard para un usuario */
  async getDashboardData(req, res) {
    try {
      const { email, startDate, endDate } = req.query;

      if (!email || !startDate || !endDate) {
        return res.status(400).json({
          error: 'Faltan datos requeridos: email, startDate y endDate son obligatorios',
        });
      }

      const dashboardData = await dashboardService.getDashboardData({ email, startDate, endDate });
      return res.status(200).json(dashboardData);
    } catch (err) {
      console.error(`[getDashboardData] Error: ${err.message || err}`);
      const status = err instanceof NotFoundError ? 404 : err instanceof ValidationError ? 400 : 500;
      return res.status(status).json({ error: err.message || 'Error al obtener los datos del dashboard' });
    }
  }
}


