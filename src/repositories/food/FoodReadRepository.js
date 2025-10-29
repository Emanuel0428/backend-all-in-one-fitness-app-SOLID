import { getSupabaseClient } from '../../config/supabaseClient.js';

export default class FoodReadRepository {
  constructor() {
    this.supabaseClient = getSupabaseClient();
    this.TIMEZONE = 'America/Bogota';
  }

  async getFoodsByUserAndDate(userId, date) {
    // Convert local Bogota day window to UTC to query timestamps correctly
    const toUTCFromTZ = (dateStr, timeStr) => {
      const local = new Date(`${dateStr}T${timeStr}`);
      const zoned = new Date(local.toLocaleString('en-US', { timeZone: this.TIMEZONE }));
      const diffMs = local.getTime() - zoned.getTime();
      return new Date(local.getTime() - diffMs).toISOString();
    };
    const startUTC = toUTCFromTZ(date, '00:00:00.000');
    const endUTC = toUTCFromTZ(date, '23:59:59.999');

    const { data: foods, error: foodsError } = await this.supabaseClient
      .from('ComidasxUsuario')
      .select('id_registro, id_comida, nombre_comida, descripcion, fecha, calorias, grasas, carbs, proteina, perg, peroz, percup, peru, tipo')
      .eq('idusuario', userId)
      .gte('fecha', startUTC)
      .lte('fecha', endUTC);

    if (foodsError) {
      throw new Error('Error al consultar las comidas en la base de datos: ' + foodsError.message);
    }

    return foods || [];
  }

  async getFoodById(userId, recordId) {
    const { data: foods, error: foodError } = await this.supabaseClient
      .from('ComidasxUsuario')
      .select('*')
      .eq('idusuario', userId)
      .eq('id_registro', recordId);

    if (foodError) {
      throw new Error('Error al buscar la comida en la base de datos: ' + foodError.message);
    }

    return foods && foods.length > 0 ? foods[0] : null;
  }
}


