import { ValidationError } from '../../utils/errors.js';

export default class RegisterController {
  /**
   * @param {Object} deps
   * @param {import('../../services/auth/AuthService.js').default} deps.authService
   */
  constructor({ authService }) {
    this.authService = authService;
  }

  /** Registrar un nuevo usuario */
  async registerUser(req, res) {
    try {
      const { usuario, correo, contraseña } = req.body;

      if (!usuario || !correo || !contraseña) {
        return res.status(400).json({ error: 'Todos los campos son requeridos.' });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(correo)) {
        return res.status(400).json({ error: 'El formato del correo electrónico no es válido.' });
      }

      const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
      if (!usernameRegex.test(usuario)) {
        return res.status(400).json({
          error:
            'El nombre de usuario debe tener entre 3 y 20 caracteres y solo puede contener letras, números y guiones bajos.',
        });
      }

      const result = await this.authService.registerUser({ usuario, correo, contraseña });
      return res.status(201).json(result);
    } catch (err) {
      console.error('Error en el registro:', err);
      const status = err instanceof ValidationError ? 400 : 500;
      return res.status(status).json({ error: err.message || 'Ocurrió un error inesperado. Intenta de nuevo.' });
    }
  }
}


