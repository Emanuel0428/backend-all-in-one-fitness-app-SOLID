import { getSupabaseClient } from '../../config/supabaseClient.js';

export default class SupabaseCalorieGoalRepository {
  constructor() {
    this.supabaseClient = getSupabaseClient();
  }

  async getByUserId(userId) {
    const { data, error } = await this.supabaseClient
      .from('UserCalorieGoals')
      .select('calorie_goal')
      .eq('idusuario', userId)
      .maybeSingle();

    if (error && error.code !== 'PGRST116') {
      throw new Error(`Error al obtener el límite de calorías: ${error.message}`);
    }

    return { calorieGoal: data?.calorie_goal || null };
  }

  async setForUser(userId, calorieGoal) {
    const { data: existingData, error: fetchError } = await this.supabaseClient
      .from('UserCalorieGoals')
      .select('*')
      .eq('idusuario', userId)
      .maybeSingle();

    if (fetchError && fetchError.code !== 'PGRST116') {
      throw new Error(`Error al verificar el límite de calorías: ${fetchError.message}`);
    }

    if (existingData) {
      const { error: updateError } = await this.supabaseClient
        .from('UserCalorieGoals')
        .update({ calorie_goal: calorieGoal === 0 ? null : parseInt(calorieGoal) })
        .eq('id_registro', existingData.id_registro);
      if (updateError) {
        throw new Error(`Error al actualizar el límite de calorías: ${updateError.message}`);
      }
    } else if (calorieGoal > 0) {
      const { error: insertError } = await this.supabaseClient
        .from('UserCalorieGoals')
        .insert({ idusuario: userId, calorie_goal: parseInt(calorieGoal) });
      if (insertError) {
        throw new Error(`Error al insertar el límite de calorías: ${insertError.message}`);
      }
    }

    const successMessage = calorieGoal === 0 ? 'Límite de calorías eliminado exitosamente.' : 'Límite de calorías establecido exitosamente.';
    return { success: successMessage, calorieGoal: calorieGoal === 0 ? null : calorieGoal };
  }
}


