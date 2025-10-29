export default class CalorieGoalQueryController {
  /**
   * @param {Object} deps
   * @param {import('../../services/auth/CalorieGoalService.js').default} deps.calorieGoalService
   */
  constructor({ calorieGoalService }) {
    this.calorieGoalService = calorieGoalService;
  }

  /** Obtener objetivo de calorías */
  async getCalorieGoal(req, res) {
    try {
      const { email } = req.query;
      if (!email) {
        return res.status(400).json({ error: 'Falta el parámetro email.' });
      }
      const result = await this.calorieGoalService.getCalorieGoal(email);
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Ocurrió un error inesperado. Intenta de nuevo.' });
    }
  }

  /** Obtener objetivo de calorías por ID de usuario (uso interno, no HTTP) */
  async getCalorieGoalByUserId(idusuario) {
    return this.calorieGoalService.getCalorieGoalByUserId(idusuario);
  }
}


