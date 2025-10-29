import { supabase } from '../../config/supabaseClient.js';
import IRMRepository from '../../interfaces/rm/IRMRepository.js';

export default class SupabaseRMRepository extends IRMRepository {
  async saveRMRecord({ idusuario, weight, unit, reps, rpe, rm_maximo, fecha, exercise }) {
    const { error: insertError } = await supabase
      .from('OneRepMaxRecords')
      .insert({
        idusuario,
        peso: weight,
        unidad: unit,
        repeticiones: reps,
        rpe,
        rm_maximo,
        fecha,
        ejercicio: exercise,
      });
    if (insertError) {
      throw new Error('Error al guardar el registro en la base de datos: ' + insertError.message);
    }
    return { message: '1RM guardado con éxito' };
  }

  async getRMRecords(idusuario, exercise) {
    const { data, error } = await supabase
      .from('OneRepMaxRecords')
      .select('rm_maximo, fecha, unidad')
      .eq('idusuario', idusuario)
      .eq('ejercicio', exercise)
      .order('fecha', { ascending: true });
    if (error) {
      throw new Error('Error al consultar los registros: ' + error.message);
    }
    return data;
  }
}


