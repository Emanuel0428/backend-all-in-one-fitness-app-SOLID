import { getSupabaseClient } from '../../config/supabaseClient.js';

export default class DashboardReadRepository {
  constructor() {
    this.supabaseClient = getSupabaseClient();
  }

  async getFoodData(userId, startDate, endDate) {
    const { data, error } = await this.supabaseClient
      .from('ComidasxUsuario')
      .select('calorias, proteina, grasas, carbs, fecha')
      .eq('idusuario', userId)
      .gte('fecha', startDate.toISOString())
      .lte('fecha', endDate.toISOString());
    if (error) {
      throw new Error(`Error al consultar los datos de comidas: ${error.message}`);
    }
    return data || [];
  }

  async getCalorieGoal(userId) {
    const { data, error } = await this.supabaseClient
      .from('UserCalorieGoals')
      .select('calorie_goal')
      .eq('idusuario', userId)
      .single();
    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(`Error al consultar el objetivo de calorías: ${error.message}`);
    }
    return data?.calorie_goal || null;
  }

  async getWaterData(userId, startDate, endDate) {
    const { data, error } = await this.supabaseClient
      .from('aguaxusuario')
      .select('aguasllenadas, tamano_botella, fecha')
      .eq('idusuario', userId)
      .gte('fecha', startDate.toISOString())
      .lte('fecha', endDate.toISOString());
    if (error) {
      throw new Error(`Error al consultar los datos de agua: ${error.message}`);
    }
    return data || [];
  }
}


