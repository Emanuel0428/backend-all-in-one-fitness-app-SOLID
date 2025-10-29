export default class IProfileRepository {
  /**
   * Obtener perfil de usuario por idusuario
   * @param {number} idusuario  
   * @returns {Promise<Object|null>}
   */
  async getUserProfile(idusuario) {
    throw new Error('Method not implemented');
  }

  /**
   * Crear o actualizar datos del perfil del usuario
   * @param {number} idusuario
   * @param {Object} profileFields
   * @returns {Promise<Object>} - Perfil guardado
   */
  async createOrUpdateUserProfile(idusuario, profileFields) {
    throw new Error('Method not implemented');
  }

  /**
   * Obtener perfil por email
   * @param {string} email
   * @returns {Promise<Object|null>}
   */
  async getProfileByEmail(email) {
    throw new Error('Method not implemented');
  }
}


