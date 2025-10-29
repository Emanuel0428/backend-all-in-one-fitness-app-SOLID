export default class ExerciseController {
  /**
   * @param {Object} deps
   * @param {import('../../services/exercise/ExerciseService.js').default} deps.exerciseService
   */
  constructor({ exerciseService }) {
    this.exerciseService = exerciseService;
  }

  /** Obtener ejercicios por parte del cuerpo */
  async getExercises(req, res) {
    try {
      const { bodyPart } = req.query;
      if (!bodyPart) {
        return res.status(400).json({ error: 'Debe proporcionar una parte del cuerpo' });
      }
      const result = await this.exerciseService.getExercisesByBodyPart(bodyPart);
      return res.status(200).json(result);
    } catch (err) {
      const errorMessage = err.message || 'Error al consultar los ejercicios';
      return res.status(500).json({ error: errorMessage });
    }
  }

  /** Obtener partes del cuerpo válidas */
  getValidBodyParts(req, res) {
    try {
      const validBodyParts = this.exerciseService.getValidBodyParts();
      return res.status(200).json({ bodyParts: validBodyParts });
    } catch (err) {
      const errorMessage = err.message || 'Error al consultar las partes del cuerpo válidas';
      return res.status(500).json({ error: errorMessage });
    }
  }
}


