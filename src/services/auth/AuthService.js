import IAuthService from '../../interfaces/auth/IAuthService.js';
import bcrypt from 'bcrypt';
import { NotFoundError, ValidationError } from '../../utils/errors.js';

/**
 * Implementación del Servicio de Autenticación
 */
export default class AuthService extends IAuthService {
  /**
   * Constructor para AuthService
   * @param {Object} userRepository - Repositorio para operaciones de usuario
   * @param {Object} passwordValidator - Servicio para validación de contraseña
   */
  constructor(userRepository, passwordValidator, authProvider) {
    super();
    this.userRepository = userRepository;
    this.passwordValidator = passwordValidator;
    this.authProvider = authProvider;
    this.SALT_ROUNDS = 10;
  }

  /**
   * Register a new user
   * @param {Object} userData - Datos de registro de usuario
   * @returns {Promise<Object>} - Resultado de registro
   */
  async registerUser({ usuario, correo, contraseña }) {
    const usuarioLower = usuario.toLowerCase();

    // Validate password
    const passwordValidation = this.passwordValidator.validate(contraseña);
    if (!passwordValidation.isValid) {
      throw new Error(passwordValidation.error);
    }

    try {
      // Check if username exists
      try {
        await this.userRepository.findUserByUsername(usuarioLower);
        throw new ValidationError('El nombre de usuario ya está en uso.');
      } catch (error) {
        if (!(error instanceof NotFoundError)) {
          throw error;
        }
      }

      // Check if email exists
      try {
        await this.userRepository.findUserByEmail(correo);
        throw new ValidationError('El correo ya está registrado.');
      } catch (error) {
        if (!(error instanceof NotFoundError)) {
          throw error;
        }
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(contraseña, this.SALT_ROUNDS);

      // Create user in external Auth Provider
      const { userId: userUUID } = await this.authProvider.signUp({
        email: correo,
        password: contraseña,
        metadata: { usuario: usuarioLower },
        emailRedirectTo: `${process.env.FRONTEND_URL}/login`,
      });

      // Persist user using repository
      await this.userRepository.createUser({
        usuario: usuarioLower,
        correo,
        passwordHash: hashedPassword,
        userId: userUUID,
      });

      return {
        success: `Registro exitoso. Verifica el correo enviado a ${correo} para activar tu cuenta.`,
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Iniciar sesión de un usuario
   * @param {Object} credentials - Credenciales de inicio de sesión del usuario
   * @returns {Promise<Object>} - Resultado de inicio de sesión con token
   */
  async loginUser({ input, password }) {
    let email = input;
    const inputLower = input.toLowerCase();

    try {
      // Check if input is username or email
      if (!input.includes('@')) {
        // Find user by username
        const user = await this.userRepository.findUserByUsername(inputLower);

        email = user.Correo;
        
        // Validate password
        const isPasswordValid = await bcrypt.compare(password, user.Contraseña);
        if (!isPasswordValid) {
          throw new ValidationError('Credenciales incorrectas.');
        }
      } else {
        // Find user by email
        const user = await this.userRepository.findUserByEmail(inputLower);

        // Validate password
        const isPasswordValid = await bcrypt.compare(password, user.Contraseña);
        if (!isPasswordValid) {
          throw new ValidationError('Credenciales incorrectas.');
        }
      }

      // Sign in using provider
      const { accessToken } = await this.authProvider.signInWithPassword({ email, password });

      return { success: 'Inicio de sesión exitoso', token: accessToken };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Enviar correo para restablecer contraseña
   * @param {string} email - Email del usuario
   * @returns {Promise<Object>} - Resultado de restablecimiento de contraseña
   */
  async resetPasswordForEmail(email) {
    await this.authProvider.resetPasswordForEmail(email, `${process.env.FRONTEND_URL}/reset-password`);
    return { success: 'Se ha enviado un correo para restablecer tu contraseña' };
  }

  /**
   * Actualizar la contraseña de un usuario en la base de datos
   * @param {string} email - Email del usuario
   * @param {string} newPassword - Nueva contraseña
   * @returns {Promise<Object>} - Resultado de actualización
   */
  async updatePassword(email, newPassword) {
    if (!email || !newPassword) {
      throw new Error('Email y nueva contraseña son requeridos.');
    }

    // Validate password
    const passwordValidation = this.passwordValidator.validate(newPassword);
    if (!passwordValidation.isValid) {
      throw new Error(passwordValidation.error);
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, this.SALT_ROUNDS);

    // Find user by email
    const user = await this.userRepository.findUserByEmail(email);
    await this.userRepository.updatePasswordHash(user.idusuario, hashedPassword);

    return { success: 'Contraseña actualizada exitosamente en la base de datos' };
  }

  /**
   * Cerrar sesión de un usuario
   * @returns {Promise<Object>} - Resultado de cierre de sesión
   */
  async signOut() {
    await this.authProvider.signOut({ scope: 'global' });
    return { success: 'Sesión cerrada correctamente' };
  }
}
