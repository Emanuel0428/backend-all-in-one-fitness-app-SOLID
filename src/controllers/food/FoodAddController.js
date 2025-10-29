import { ValidationError } from '../../utils/errors.js';

export default class FoodAddController {
  /**
   * @param {Object} deps
   * @param {import('../../services/food/FoodService.js').default} deps.foodService
   */
  constructor({ foodService }) {
    this.foodService = foodService;
  }

  /** Agregar una comida a los registros del usuario */
  async addFood(req, res) {
    try {
      const { email, food_id, food_name, food_description, type } = req.body;
      if (!email || !food_id || !food_name || !food_description || !type) {
        return res.status(400).json({ error: 'Faltan datos requeridos: email, food_id, food_name, food_description y type son obligatorios' });
      }
      const result = await this.foodService.addFood({ email, food_id, food_name, food_description, type });
      return res.status(200).json(result);
    } catch (err) {
      const status = err instanceof ValidationError ? 400 : 500;
      return res.status(status).json({ error: err.message || 'Error interno al agregar la comida' });
    }
  }
}


