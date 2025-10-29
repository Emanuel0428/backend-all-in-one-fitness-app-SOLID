import { ValidationError } from '../../utils/errors.js';

export default class FoodQueryController {
  /**
   * @param {Object} deps
   * @param {import('../../services/food/FoodService.js').default} deps.foodService
   */
  constructor({ foodService }) {
    this.foodService = foodService;
  }

  /** Obtener comidas por usuario y fecha */
  async getFoodsByUserAndDate(req, res) {
    try {
      const { email, date } = req.query;
      if (!email || !date) {
        return res.status(400).json({ error: 'Faltan datos requeridos: email y date son obligatorios' });
      }
      const result = await this.foodService.getFoodsByUserAndDate({ email, date });
      return res.status(200).json(result);
    } catch (err) {
      const status = err instanceof ValidationError ? 400 : 500;
      return res.status(status).json({ error: err.message || 'Error interno al consultar las comidas' });
    }
  }
}


