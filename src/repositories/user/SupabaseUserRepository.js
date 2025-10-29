import { supabase } from '../../config/supabaseClient.js';
import { NotFoundError } from '../../utils/errors.js';
import IUserRepository from '../../interfaces/user/IUserRepository.js';

export default class SupabaseUserRepository extends IUserRepository {
  async findUserById(idusuario) {
    const { data, error } = await supabase.from('Inicio Sesion').select('*').eq('idusuario', idusuario).single();
    if (error || !data) {
      throw new NotFoundError('Usuario no encontrado');
    }
    return data;
  }

  async findUserByEmail(email) {
    const { data, error } = await supabase.from('Inicio Sesion').select('*').eq('Correo', email).single();
    if (error || !data) {
      throw new NotFoundError('Usuario no encontrado');
    }
    return data;
  }

  async findUserByUsername(username) {
    const { data, error } = await supabase.from('Inicio Sesion').select('*').eq('Usuario', username).single();
    if (error || !data) {
      throw new NotFoundError('Usuario no encontrado');
    }
    return data;
  }

  async getEmailByUserId(idusuario) {
    const { data: user, error: userError } = await supabase.from('Inicio Sesion').select('Correo').eq('idusuario', idusuario).single();
    if (userError || !user) {
      throw new NotFoundError('No se encontró el usuario con ese ID.');
    }
    return user.Correo;
  }

  async createUser({ usuario, correo, passwordHash, userId }) {
    const { error } = await supabase
      .from('Inicio Sesion')
      .insert({ Usuario: usuario, Correo: correo, Contraseña: passwordHash, user_id: userId });
    if (error) {
      throw new Error('Error al crear el usuario en la base de datos: ' + error.message);
    }
  }

  async updatePasswordHash(idusuario, passwordHash) {
    const { error } = await supabase.from('Inicio Sesion').update({ Contraseña: passwordHash }).eq('idusuario', idusuario);
    if (error) {
      throw new Error('Error al actualizar la contraseña: ' + error.message);
    }
  }
}


