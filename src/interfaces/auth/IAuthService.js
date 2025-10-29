/**
 * Interface para el Servicio de Autenticación
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * que los servicios de autenticación deben implementar.
 */
export default class IAuthService {
  /**
   * Registrar un nuevo usuario
   * @param {Object} userData - Datos de registro del usuario
   * @param {string} userData.usuario - Username
   * @param {string} userData.correo - Email
   * @param {string} userData.contraseña - Password
   * @returns {Promise<Object>} - Resultado del registro
   */
  async registerUser(userData) {
    throw new Error('Method not implemented');
  }

  /**
   * Iniciar sesión de un usuario
   * @param {Object} credentials - Credenciales de inicio de sesión del usuario
   * @param {string} credentials.input - Username or email
   * @param {string} credentials.password - Password
   * @returns {Promise<Object>} - Resultado del inicio de sesión con token
   */
  async loginUser(credentials) {
    throw new Error('Method not implemented');
  }

  /**
   * Enviar correo de restablecimiento de contraseña
   * @param {string} email - Email del usuario
   * @returns {Promise<Object>} - Resultado del restablecimiento
   */
  async resetPasswordForEmail(email) {
    throw new Error('Method not implemented');
  }

  /**
   * Actualizar la contraseña del usuario en la base de datos
   * @param {string} email - Email del usuario
   * @param {string} newPassword - Nueva contraseña
   * @returns {Promise<Object>} - Resultado de la actualización
   */
  async updatePassword(email, newPassword) {
    throw new Error('Method not implemented');
  }

  /**
   * Cerrar sesión de un usuario
   * @returns {Promise<Object>} - Resultado de la cierre de sesión
   */
  async signOut() {
    throw new Error('Method not implemented');
  }
}
