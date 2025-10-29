import { getSupabaseClient } from '../../config/supabaseClient.js';

export default class WaterReadRepository {
  constructor() {
    this.supabaseClient = getSupabaseClient();
  }

  async getWaterByUserAndDate(userId, date) {
    const { data, error } = await this.supabaseClient
      .from('aguaxusuario')
      .select('aguasllenadas, tamano_botella')
      .eq('idusuario', userId)
      .eq('fecha', date)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw new Error('Error al consultar los datos de agua: ' + error.message);
    }

    return data
      ? { aguasllenadas: data.aguasllenadas, tamano_botella: data.tamano_botella }
      : { aguasllenadas: 0, tamano_botella: null };
  }

  async getBottleSize(userId) {
    const { data, error } = await this.supabaseClient
      .from('aguaxusuario')
      .select('tamano_botella')
      .eq('idusuario', userId)
      .order('fecha', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      throw new Error('Error al consultar el tamaño de la botella: ' + error.message);
    }

    const tamano_botella = data && data.tamano_botella ? data.tamano_botella : 500;
    return { tamano_botella };
  }

  async getWaterGoal(userId) {
    const { data, error } = await this.supabaseClient
      .from('UserWaterGoals')
      .select('water_goal')
      .eq('id_usuario', userId)
      .maybeSingle();

    if (error) {
      throw new Error('Error al consultar el objetivo de agua: ' + error.message);
    }

    return { waterGoal: data ? data.water_goal : null };
  }
}


