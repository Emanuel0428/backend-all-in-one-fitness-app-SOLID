export default class CalorieGoalController {
  /**
   * @param {Object} deps
   * @param {import('../../services/auth/CalorieGoalService.js').default} deps.calorieGoalService
   */
  constructor({ calorieGoalService }) {
    this.calorieGoalService = calorieGoalService;
  }

  /** Establecer objetivo de calorías */
  async setCalorieGoal(req, res) {
    try {
      const { email, calorieGoal } = req.body;
      if (!email || calorieGoal === undefined) {
        return res.status(400).json({ error: 'Faltan datos requeridos: email y calorieGoal.' });
      }
      if (!Number.isInteger(calorieGoal)) {
        return res.status(400).json({ error: 'El límite de calorías debe ser un número entero.' });
      }
      if (calorieGoal !== 0 && calorieGoal < 1000) {
        return res
          .status(400)
          .json({ error: 'El límite de calorías debe ser 0 (para eliminar) o mayor o igual a 1000.' });
      }
      const result = await this.calorieGoalService.setCalorieGoal({ email, calorieGoal });
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Ocurrió un error inesperado. Intenta de nuevo.' });
    }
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
}


