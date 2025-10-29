import { supabase } from '../../config/supabaseClient.js';

export default class ProfileWriteRepository {
  async createOrUpdateUserProfile(idusuario, profileFields) {
    const { data: existingProfile, error: checkError } = await supabase
      .from('UserProfile')
      .select('id_profile')
      .eq('idusuario', idusuario)
      .single();

    if (checkError && checkError.code !== 'PGRST116') {
      throw new Error('Error al verificar perfil existente.');
    }

    if (existingProfile) {
      const { data, error } = await supabase
        .from('UserProfile')
        .update({ ...profileFields, updated_at: new Date().toISOString() })
        .eq('idusuario', idusuario)
        .select();
      if (error) {
        throw new Error('Error al actualizar el perfil.');
      }
      return data[0];
    } else {
      const { data, error } = await supabase
        .from('UserProfile')
        .insert([{ idusuario, ...profileFields, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }])
        .select();
      if (error) {
        throw new Error('Error al crear el perfil.');
      }
      return data[0];
    }
  }
}


