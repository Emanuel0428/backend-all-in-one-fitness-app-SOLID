/**
 * Interface para el Repositorio de Usuarios
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * para la persistencia de datos de usuarios.
 */
export default class IUserRepository {
  /**
   * Buscar usuario por ID
   * @param {number} idusuario - ID del usuario
   * @returns {Promise<Object>} - Datos del usuario
   */
  async findUserById(idusuario) {
    throw new Error('Method not implemented');
  }

  /**
   * Buscar usuario por email
   * @param {string} email - Email del usuario
   * @returns {Promise<Object>} - Datos del usuario
   */
  async findUserByEmail(email) {
    throw new Error('Method not implemented');
  }

  /**
   * Buscar usuario por nombre de usuario
   * @param {string} username - Nombre de usuario
   * @returns {Promise<Object>} - Datos del usuario
   */
  async findUserByUsername(username) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener email por ID de usuario
   * @param {number} idusuario - ID del usuario
   * @returns {Promise<string>} - Email del usuario
   */
  async getEmailByUserId(idusuario) {
    throw new Error('Method not implemented');
  }

  /**
   * Crear un registro de usuario en el almacén de persistencia
   * @param {Object} params
   * @param {string} params.usuario - Nombre de usuario
   * @param {string} params.correo - Email del usuario
    * @param {string} params.passwordHash - Hash de la contraseña
   * @param {string} params.userId - ID del usuario del proveedor de autenticación
   * @returns {Promise<void>}
   */
  async createUser(params) {
    throw new Error('Method not implemented');
  }

  /**
   * Actualizar el hash de la contraseña de un usuario usando idusuario
   * @param {number} idusuario - ID del usuario
   * @param {string} passwordHash - Hash de la contraseña
   * @returns {Promise<void>}
   */
  async updatePasswordHash(idusuario, passwordHash) {
    throw new Error('Method not implemented');
  }
}
