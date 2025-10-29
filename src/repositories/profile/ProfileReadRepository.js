import { supabase } from '../../config/supabaseClient.js';

export default class ProfileReadRepository {
  async getUserProfile(idusuario) {
    const { data, error } = await supabase
      .from('UserProfile')
      .select('*')
      .eq('idusuario', idusuario)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw new Error('Error al obtener el perfil del usuario.');
    }

    return data || null;
  }
}


