export default class FoodImageAnalysisController {
  /**
   * @param {Object} deps
   * @param {import('../../services/foodSearchIA/OpenAIFoodAnalysisService.js').default} deps.foodImageAnalysisService
   */
  constructor({ foodImageAnalysisService }) {
    this.foodImageAnalysisService = foodImageAnalysisService;
  }

  /** Analizar imagen de comida para obtener información nutricional */
  async analyzeFoodImage(req, res) {
    console.log('Inicio de analyzeFoodImage');
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'Se requiere una imagen para analizar' });
      }
      const { email, type } = req.body;
      if (!email || !type) {
        return res.status(400).json({ error: 'Faltan datos requeridos: email y type son obligatorios' });
      }
      const result = await this.foodImageAnalysisService.analyzeFoodImage(req.file);
      return res.status(200).json({ ...result, email, type });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error al analizar la imagen con IA' });
    }
  }
}


