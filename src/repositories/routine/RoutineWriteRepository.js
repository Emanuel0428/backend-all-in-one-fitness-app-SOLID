import { getSupabaseClient } from '../../config/supabaseClient.js';

export default class RoutineWriteRepository {
  constructor() {
    this.supabaseClient = getSupabaseClient();
  }

  async createRoutine(routineData) {
    const { idusuario, id_dia, rutina, ejercicios } = routineData;
    const { data, error } = await this.supabaseClient
      .from('Rutinas')
      .insert([{ idusuario, id_dia, rutina, ejercicios: ejercicios || [] }])
      .select(`id_rutina, idusuario, id_dia, rutina, ejercicios, DiasRutinas ( desc_dia )`);
    if (error) {
      throw new Error(`Error al crear la rutina: ${error.message}`);
    }
    return {
      id: data[0].id_rutina,
      day: data[0].DiasRutinas.desc_dia,
      name: data[0].rutina,
      exercises: data[0].ejercicios || [],
    };
  }

  async updateRoutineExercises(id, exercises) {
    const { error } = await this.supabaseClient
      .from('Rutinas')
      .update({ ejercicios: exercises })
      .eq('id_rutina', id);
    if (error) {
      throw new Error(`Error al actualizar los ejercicios: ${error.message}`);
    }
    return { success: true };
  }

  async deleteRoutine(id) {
    const { error } = await this.supabaseClient
      .from('Rutinas')
      .delete()
      .eq('id_rutina', id);
    if (error) {
      throw new Error(`Error al eliminar la rutina: ${error.message}`);
    }
    return { success: true };
  }

  async updateOrCreateRoutineHistory(routineId, date, exercises) {
    for (const exercise of exercises) {
      const { id: exerciseId, series, note } = exercise;

      const { data: existingHistorial, error: historialError } = await this.supabaseClient
        .from('HistorialSets')
        .select('id_historial')
        .eq('id_rutina', routineId)
        .eq('id_ejercicio', exerciseId)
        .eq('fecha', date)
        .single();

      if (historialError && historialError.code !== 'PGRST116') {
        throw new Error(`Error al verificar el historial: ${historialError.message}`);
      }

      if (existingHistorial) {
        const { error: updateError } = await this.supabaseClient
          .from('HistorialSets')
          .update({ series, note: note || '' })
          .eq('id_historial', existingHistorial.id_historial);
        if (updateError) {
          throw new Error(`Error al actualizar el historial: ${updateError.message}`);
        }
      } else {
        const { error: insertError } = await this.supabaseClient
          .from('HistorialSets')
          .insert({
            id_rutina: routineId,
            id_ejercicio: exerciseId,
            fecha: date,
            series: series || [],
            note: note || '',
          });
        if (insertError) {
          throw new Error(`Error al guardar el historial: ${insertError.message}`);
        }
      }
    }
    return { success: true };
  }

  async deleteRoutineHistory(routineId) {
    const { error } = await this.supabaseClient
      .from('HistorialSets')
      .delete()
      .eq('id_rutina', routineId);
    if (error) {
      throw new Error(`Error al eliminar el historial: ${error.message}`);
    }
    return { success: true };
  }
}


