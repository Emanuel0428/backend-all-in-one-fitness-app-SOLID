/**
 * Servicio para validación de contraseñas
 * Esto sigue el Principio de Responsabilidad Única al manejar solo la lógica de validación de contraseñas
 */
export default class PasswordValidatorService {
  /**
   * Validar una contraseña contra los requisitos de seguridad
   * @param {string} password - Contraseña a validar
   * @returns {Object} - Resultado de validación con indicador de éxito y mensaje de error si es aplicable
   */
  validate(password) {
    const validations = [
      {
        isValid: password.length >= 8,
        errorMessage: 'La contraseña debe tener al menos 8 caracteres.'
      },
      {
        isValid: /[A-Z]/.test(password),
        errorMessage: 'La contraseña debe contener al menos una letra mayúscula.'
      },
      {
        isValid: /[a-z]/.test(password),
        errorMessage: 'La contraseña debe contener al menos una letra minúscula.'
      },
      {
        isValid: /\d/.test(password),
        errorMessage: 'La contraseña debe contener al menos un número.'
      },
      {
        isValid: /[!@#$%^&*(),.?":{}|<>]/.test(password),
        errorMessage: 'La contraseña debe contener al menos un carácter especial (e.g., !@#$%).'
      }
    ];

    for (const validation of validations) {
      if (!validation.isValid) {
        return {
          isValid: false,
          error: validation.errorMessage
        };
      }
    }

    return {
      isValid: true
    };
  }
}
