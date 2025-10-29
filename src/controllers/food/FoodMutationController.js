import { NotFoundError, ForbiddenError, ValidationError } from '../../utils/errors.js';

export default class FoodMutationController {
  /**
   * @param {Object} deps
   * @param {import('../../services/food/FoodService.js').default} deps.foodService
   */
  constructor({ foodService }) {
    this.foodService = foodService;
  }

  /** Eliminar un registro de comida */
  async deleteFood(req, res) {
    try {
      const { email, id_registro } = req.body;
      if (!email || email.trim() === '') {
        return res.status(400).json({ error: 'El campo "email" es requerido y no puede estar vacío' });
      }
      if (!id_registro || id_registro.toString().trim() === '') {
        return res.status(400).json({ error: 'El campo "id_registro" es requerido y no puede estar vacío' });
      }
      const result = await this.foodService.deleteFood({ email, id_registro });
      return res.status(200).json(result);
    } catch (err) {
      const status = err instanceof NotFoundError ? 404 : (err instanceof ForbiddenError ? 403 : 500);
      return res.status(status).json({ error: err.message || 'Error interno al eliminar la comida' });
    }
  }

  /** Actualizar un registro de comida */
  async updateFood(req, res) {
    try {
      const { email, food_id, food_name, food_description, type, id_registro } = req.body;
      if (!email || !food_id || !food_name || !food_description || !type || !id_registro) {
        return res.status(400).json({
          error: 'Faltan datos requeridos: email, food_id, food_name, food_description, type y id_registro son obligatorios',
          missing: Object.entries({ email, food_id, food_name, food_description, type, id_registro })
            .filter(([_, value]) => !value)
            .map(([key]) => key),
        });
      }
      const result = await this.foodService.updateFood({ email, food_id, food_name, food_description, type, id_registro });
      return res.status(200).json(result);
    } catch (err) {
      const status = err instanceof NotFoundError ? 404 : (err instanceof ForbiddenError ? 403 : (err instanceof ValidationError ? 400 : 500));
      return res.status(status).json({ error: err.message || 'Error interno al actualizar la comida' });
    }
  }
}


