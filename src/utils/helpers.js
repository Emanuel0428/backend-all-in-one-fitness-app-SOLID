import ServiceFactory from '../services/auth/ServiceFactory.js';
import { NotFoundError } from './errors.js';

/**
 * Obtener el ID del usuario por correo electrónico
 * @param {string} email - Correo electrónico del usuario
 * @returns {Promise<number>} - ID del usuario
 */
export const getIdUsuarioByEmail = async (email) => {
  try {
    const userRepository = ServiceFactory.getUserRepository();
    const user = await userRepository.findUserByEmail(email);
    return user.idusuario;
  } catch (err) {
    if (err.message === 'Usuario no encontrado') {
      throw new NotFoundError('Usuario no encontrado');
    }
    throw err;
  }
};