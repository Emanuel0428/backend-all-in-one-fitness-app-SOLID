import { NotFoundError, ValidationError } from '../../utils/errors.js';

export default class LoginController {
  /**
   * @param {Object} deps
   * @param {import('../../services/auth/AuthService.js').default} deps.authService
   */
  constructor({ authService }) {
    this.authService = authService;
  }

  /** Iniciar sesión */
  async loginUser(req, res) {
    try {
      const { input, password } = req.body;
      if (!input || !password) {
        return res.status(400).json({ error: 'Faltan datos requeridos.' });
      }

      const result = await this.authService.loginUser({ input, password });
      return res.status(200).json(result);
    } catch (err) {
      const status = err instanceof ValidationError ? 400 : err instanceof NotFoundError ? 404 : 500;
      return res.status(status).json({ error: err.message || 'Ocurrió un error inesperado. Inténtalo de nuevo.' });
    }
  }
}


