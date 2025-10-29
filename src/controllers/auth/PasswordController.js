import { NotFoundError, ValidationError } from '../../utils/errors.js';

export default class PasswordController {
  /**
   * @param {Object} deps
   * @param {import('../../services/auth/AuthService.js').default} deps.authService
   */
  constructor({ authService }) {
    this.authService = authService;
  }

  /** Enviar correo de restablecimiento de contraseña */
  async resetPasswordForEmail(req, res) {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ error: 'El correo es requerido.' });
      }
      const result = await this.authService.resetPasswordForEmail(email);
      return res.status(200).json(result);
    } catch (err) {
      const status = err instanceof ValidationError ? 400 : 500;
      return res.status(status).json({ error: err.message || 'Ocurrió un error inesperado. Inténtalo de nuevo.' });
    }
  }

  /** Actualizar contraseña en la base de datos */
  async updatePasswordInDatabase(req, res) {
    try {
      const { email, newPassword } = req.body;
      if (!email || !newPassword) {
        return res.status(400).json({ error: 'Faltan datos requeridos: email y newPassword.' });
      }

      const result = await this.authService.updatePassword(email, newPassword);
      return res.status(200).json(result);
    } catch (err) {
      const status = err instanceof ValidationError ? 400 : err instanceof NotFoundError ? 404 : 500;
      return res.status(status).json({ error: err.message || 'Ocurrió un error inesperado. Inténtalo de nuevo.' });
    }
  }
}


