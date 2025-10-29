export default class SignOutController {
  /**
   * @param {Object} deps
   * @param {import('../../services/auth/AuthService.js').default} deps.authService
   */
  constructor({ authService }) {
    this.authService = authService;
  }

  /** Cerrar sesión */
  async signOut(req, res) {
    try {
      const result = await this.authService.signOut();
      return res.status(200).json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Error al cerrar sesión' });
    }
  }
}


