import { NotFoundError } from '../../utils/errors.js';

export default class UserLookupController {
  /**
   * @param {Object} deps
   * @param {import('../../repositories/SupabaseUserRepository.js').default} deps.userRepository
   */
  constructor({ userRepository }) {
    this.userRepository = userRepository;
  }

  /** Obtener usuario por correo electrónico */
  async getUserByEmail(req, res) {
    try {
      const { email } = req.query;

      if (!email) {
        return res.status(400).json({ error: 'Email es requerido.' });
      }

      const user = await this.userRepository.findUserByEmail(email);

      if (!user) {
        return res.status(404).json({ error: 'Usuario no encontrado.' });
      }

      return res.status(200).json({
        idusuario: user.idusuario,
        Usuario: user.Usuario,
        Correo: user.Correo,
      });
    } catch (err) {
      console.error('Error en getUserByEmail:', err);
      const status = err instanceof NotFoundError ? 404 : 500;
      return res.status(status).json({ error: err.message || 'Error al obtener el usuario.' });
    }
  }
}


