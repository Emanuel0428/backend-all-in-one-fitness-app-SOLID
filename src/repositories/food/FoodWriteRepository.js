import { getSupabaseClient } from '../../config/supabaseClient.js';

export default class FoodWriteRepository {
  constructor() {
    this.supabaseClient = getSupabaseClient();
  }

  async addFood(userId, foodData) {
    const {
      id_comida,
      nombre_comida,
      descripcion,
      fecha,
      calorias,
      grasas,
      carbs,
      proteina,
      perg,
      peroz,
      percup,
      peru,
      tipo,
    } = foodData;

    const { error: insertError } = await this.supabaseClient
      .from('ComidasxUsuario')
      .insert({
        idusuario: userId,
        id_comida,
        nombre_comida,
        descripcion,
        fecha,
        calorias,
        grasas,
        carbs,
        proteina,
        perg,
        peroz,
        percup,
        peru,
        tipo,
      });

    if (insertError) {
      throw new Error('Error al guardar la comida en la base de datos: ' + insertError.message);
    }

    return { message: 'Comida agregada con éxito' };
  }

  async deleteFood(userId, recordId) {
    const { error: deleteError } = await this.supabaseClient
      .from('ComidasxUsuario')
      .delete()
      .eq('idusuario', userId)
      .eq('id_registro', recordId);

    if (deleteError) {
      throw new Error('Error al eliminar la comida de la base de datos: ' + deleteError.message);
    }

    return { message: 'Comida eliminada con éxito' };
  }

  async updateFood(recordId, foodData) {
    const {
      id_comida,
      nombre_comida,
      descripcion,
      fecha,
      calorias,
      grasas,
      carbs,
      proteina,
      perg,
      peroz,
      percup,
      peru,
      tipo,
    } = foodData;

    const { error: updateError } = await this.supabaseClient
      .from('ComidasxUsuario')
      .update({
        id_comida,
        nombre_comida,
        descripcion,
        fecha,
        calorias,
        grasas,
        carbs,
        proteina,
        perg,
        peroz,
        percup,
        peru,
        tipo,
      })
      .eq('id_registro', recordId);

    if (updateError) {
      throw new Error('Error al actualizar la comida en la base de datos: ' + updateError.message);
    }

    return { message: 'Comida actualizada con éxito' };
  }
}


