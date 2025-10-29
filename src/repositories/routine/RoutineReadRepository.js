import { getSupabaseClient } from '../../config/supabaseClient.js';

export default class RoutineReadRepository {
  constructor() {
    this.supabaseClient = getSupabaseClient();
    this.bodyPartImages = {
      back: 'https://example.com/images/back.jpg',
      cardio: 'https://example.com/images/cardio.jpg',
      chest: 'https://example.com/images/chest.jpg',
      'lower arms': 'https://example.com/images/lower-arms.jpg',
      'lower legs': 'https://example.com/images/lower-legs.jpg',
      neck: 'https://example.com/images/neck.jpg',
      shoulders: 'https://example.com/images/shoulders.jpg',
      'upper arms': 'https://example.com/images/upper-arms.jpg',
      'upper legs': 'https://example.com/images/upper-legs.jpg',
      waist: 'https://example.com/images/waist.jpg',
      default: 'https://example.com/images/default-exercise.jpg',
    };
  }

  async getRoutinesByUserId(userId) {
    const { data, error } = await this.supabaseClient
      .from('Rutinas')
      .select(
        `id_rutina, idusuario, id_dia, rutina, ejercicios, DiasRutinas ( desc_dia )`
      )
      .eq('idusuario', userId);

    if (error) {
      throw new Error(`Error al consultar las rutinas: ${error.message}`);
    }

    return data.map((routine) => ({
      id: routine.id_rutina,
      day: routine.DiasRutinas.desc_dia,
      name: routine.rutina,
      exercises: routine.ejercicios || [],
    }));
  }

  async getRoutineById(id) {
    const { data, error } = await this.supabaseClient
      .from('Rutinas')
      .select(
        `id_rutina, idusuario, id_dia, rutina, ejercicios, DiasRutinas ( desc_dia )`
      )
      .eq('id_rutina', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null;
      }
      throw new Error(`Error al consultar la rutina: ${error.message}`);
    }

    let exercises =
      typeof data.ejercicios === 'string' ? JSON.parse(data.ejercicios) : data.ejercicios || [];

    exercises = exercises.map((exercise) => {
      const bodyPartKey = exercise.bodyPart.toLowerCase();
      const imageUrl = this.bodyPartImages[bodyPartKey] || this.bodyPartImages['default'];
      return { ...exercise, imageUrl };
    });

    return {
      id: data.id_rutina,
      day: data.DiasRutinas?.desc_dia || '',
      name: data.rutina || '',
      exercises: exercises.map((exercise) => ({ ...exercise, series: [], note: '' })),
    };
  }

  async getRoutineHistoryByDate(routineId, date) {
    const { data, error } = await this.supabaseClient
      .from('HistorialSets')
      .select('id_ejercicio, series, note')
      .eq('id_rutina', routineId)
      .eq('fecha', date);

    if (error) {
      throw new Error(`Error al consultar el historial: ${error.message}`);
    }

    return data;
  }

  async getDayIdByName(dayName) {
    const { data, error } = await this.supabaseClient
      .from('DiasRutinas')
      .select('id_dia')
      .eq('desc_dia', dayName)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null;
      }
      throw new Error(`Error al consultar el día: ${error.message}`);
    }

    return data.id_dia;
  }
}


