/**
 * Interface para un proveedor de autenticación externo (e.g., Supabase Auth)
 * Los servicios de alto nivel deben depender de esta abstracción, no de los SDKs concretos.
 */
export default class IAuthProvider {
  /**
   * Registrarse en el proveedor de autenticación
   * @param {Object} params
   * @param {string} params.email
   * @param {string} params.password
   * @param {Object} [params.metadata]
   * @param {string} [params.emailRedirectTo]
   * @returns {Promise<{ userId: string }>} - El ID/UUID del usuario creado
   */
  async signUp(params) {
    throw new Error('Method not implemented');
  }

  /**
   * Iniciar sesión con email y contraseña
   * @param {Object} params
   * @param {string} params.email
   * @param {string} params.password
   * @returns {Promise<{ accessToken: string }>} - Token de acceso
   */
  async signInWithPassword(params) {
    throw new Error('Method not implemented');
  }

  /**
   * Enviar correo de restablecimiento de contraseña
   * @param {string} email
   * @param {string} redirectTo
   * @returns {Promise<void>}
   */
  async resetPasswordForEmail(email, redirectTo) {
    throw new Error('Method not implemented');
  }

  /**
   * Cerrar sesión del usuario(s)
   * @param {Object} [params]
   * @param {string} [params.scope] - scope específico del proveedor
   * @returns {Promise<void>}
   */
  async signOut(params) {
    throw new Error('Method not implemented');
  }
}


