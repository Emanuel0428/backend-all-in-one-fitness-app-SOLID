import { ValidationError } from '../../utils/errors.js';

export default class FoodSearchController {
  /**
   * @param {Object} deps
   * @param {import('../../services/food/FoodService.js').default} deps.foodService
   */
  constructor({ foodService }) {
    this.foodService = foodService;
  }

  /** Buscar comidas en la API externa */
  async searchFoods(req, res) {
    try {
      const { query, max_results = '10' } = req.query;
      if (!query) {
        return res.status(400).json({ error: 'El parámetro "query" es requerido' });
      }
      const result = await this.foodService.searchFoods({ query, max_results });
      return res.status(200).json(result);
    } catch (err) {
      const status = err instanceof ValidationError ? 400 : 500;
      return res.status(status).json({ error: err.message || 'Error al consultar la API de FatSecret o al traducir con OpenAI' });
    }
  }
}


