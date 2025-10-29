import { getSupabaseClient } from '../../config/supabaseClient.js';

export default class WaterWriteRepository {
  constructor() {
    this.supabaseClient = getSupabaseClient();
  }

  async updateWaterData(userId, date, waterData) {
    const { data: existingData, error: fetchError } = await this.supabaseClient
      .from('aguaxusuario')
      .select('id_registro')
      .eq('idusuario', userId)
      .eq('fecha', date)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') {
      throw new Error('Error al verificar los datos de agua: ' + fetchError.message);
    }

    const { aguasllenadas, tamano_botella } = waterData;
    const updateData = { aguasllenadas };
    if (tamano_botella !== undefined) updateData.tamano_botella = tamano_botella;

    if (existingData) {
      const { error: updateError } = await this.supabaseClient
        .from('aguaxusuario')
        .update(updateData)
        .eq('id_registro', existingData.id_registro);
      if (updateError) {
        throw new Error('Error al actualizar los datos de agua: ' + updateError.message);
      }
    } else {
      const insertData = { idusuario: userId, fecha: date, aguasllenadas };
      if (tamano_botella !== undefined) insertData.tamano_botella = tamano_botella;
      const { error: insertError } = await this.supabaseClient.from('aguaxusuario').insert(insertData);
      if (insertError) {
        throw new Error('Error al guardar los datos de agua: ' + insertError.message);
      }
    }

    return { success: true };
  }

  async setWaterGoal(userId, waterGoal) {
    const { data: existingData, error: fetchError } = await this.supabaseClient
      .from('UserWaterGoals')
      .select('id_registro, water_goal')
      .eq('id_usuario', userId)
      .maybeSingle();

    if (fetchError && fetchError.code !== 'PGRST116') {
      throw new Error('Error al verificar el objetivo de agua: ' + fetchError.message);
    }

    if (existingData) {
      const { error: updateError } = await this.supabaseClient
        .from('UserWaterGoals')
        .update({ water_goal: waterGoal })
        .eq('id_registro', existingData.id_registro);
      if (updateError) {
        throw new Error('Error al actualizar el objetivo de agua: ' + updateError.message);
      }
    } else {
      const insertData = { id_usuario: userId, water_goal: waterGoal };
      const { error: insertError } = await this.supabaseClient
        .from('UserWaterGoals')
        .insert(insertData);
      if (insertError) {
        throw new Error('Error al establecer el objetivo de agua: ' + insertError.message);
      }
    }

    const successMessage = waterGoal === null ? 'Objetivo de agua eliminado exitosamente.' : 'Objetivo de agua establecido exitosamente.';
    return { success: successMessage, waterGoal };
  }
}


