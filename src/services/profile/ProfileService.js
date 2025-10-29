import IProfileRepository from '../../interfaces/profile/IProfileRepository.js';
import { getIdUsuarioByEmail } from '../../utils/helpers.js';
import NotificationServiceFactory from '../notification/NotificationServiceFactory.js';

export default class ProfileService {
  /**
   * @param {IProfileRepository} profileRepository
   */
  constructor(profileRepository) {
    this.profileRepository = profileRepository;
  }

  async getUserProfile(idusuario) {
    return this.profileRepository.getUserProfile(idusuario);
  }

  async createOrUpdateUserProfile(profileData) {
    const { idusuario, ...profileFields } = profileData;
    return this.profileRepository.createOrUpdateUserProfile(idusuario, profileFields);
  }

  async getProfileByEmail(email) {
    const idusuario = await getIdUsuarioByEmail(email);
    return this.profileRepository.getUserProfile(idusuario);
  }

  async getProfileStats(email) {
    const idusuario = await getIdUsuarioByEmail(email);
    const profile = await this.profileRepository.getUserProfile(idusuario);
    if (!profile) {
      return { completeness: 0, missingFields: [], fitnessLevel: null, lastUpdated: null };
    }
    const requiredFields = ['edad', 'genero', 'altura_cm', 'peso_actual_kg', 'nivel_actividad', 'objetivo_nutricional', 'horas_sueno_promedio'];
    const completedFields = requiredFields.filter(field => profile[field] !== null && profile[field] !== undefined && profile[field] !== '');
    const completeness = Math.round((completedFields.length / requiredFields.length) * 100);
    const missingFields = requiredFields.filter(field => profile[field] === null || profile[field] === undefined || profile[field] === '');
    return { completeness, missingFields, fitnessLevel: profile.nivel_fitness, lastUpdated: profile.updated_at };
  }

  async generatePersonalizedSuggestions(email) {
    const idusuario = await getIdUsuarioByEmail(email);
    const profile = await this.profileRepository.getUserProfile(idusuario);
    if (!profile) {
      return { suggestions: [], message: 'Completa tu perfil para obtener sugerencias personalizadas.' };
    }

    const suggestions = [];
    const now = new Date();
    const hour = now.getHours();
    const timeOfDay = this.getTimeOfDay(hour);

    if (profile.objetivo_nutricional) {
      suggestions.push({
        id: `nutrition-${Date.now()}`,
        type: 'nutrition',
        priority: 'high',
        category: 'nutrition',
        title: 'Objetivo Nutricional',
        message: this.getNutritionSuggestion(profile.objetivo_nutricional),
        context: { userId: idusuario, profileData: profile, timeOfDay },
        timestamp: now.toISOString(),
        isRead: false,
      });
    }

    if (profile.nivel_actividad) {
      suggestions.push({
        id: `activity-${Date.now()}`,
        type: 'exercise',
        priority: 'medium',
        category: 'fitness',
        title: 'Actividad Física',
        message: this.getActivitySuggestion(profile.nivel_actividad, hour),
        context: { userId: idusuario, profileData: profile, timeOfDay },
        timestamp: now.toISOString(),
        isRead: false,
      });
    }

    if (profile.horas_sueno_promedio) {
      suggestions.push({
        id: `sleep-${Date.now()}`,
        type: 'wellness',
        priority: 'medium',
        category: 'wellness',
        title: 'Descanso',
        message: this.getSleepSuggestion(profile.horas_sueno_promedio, hour),
        context: { userId: idusuario, profileData: profile, timeOfDay },
        timestamp: now.toISOString(),
        isRead: false,
      });
    }

    if (profile.restricciones_alimentarias && profile.restricciones_alimentarias.length > 0) {
      suggestions.push({
        id: `dietary-${Date.now()}`,
        type: 'nutrition',
        priority: 'high',
        category: 'nutrition',
        title: 'Restricciones Alimentarias',
        message: this.getDietaryRestrictionSuggestion(profile.restricciones_alimentarias),
        context: { userId: idusuario, profileData: profile, timeOfDay },
        timestamp: now.toISOString(),
        isRead: false,
      });
    }

    const hydrationSuggestion = this.getHydrationSuggestion(hour);
    if (hydrationSuggestion) {
      suggestions.push({
        id: `hydration-${Date.now()}`,
        type: 'wellness',
        priority: 'medium',
        category: 'wellness',
        title: 'Hidratación',
        message: hydrationSuggestion,
        context: { userId: idusuario, profileData: profile, timeOfDay },
        timestamp: now.toISOString(),
        isRead: false,
      });
    }

    if (suggestions.length > 0) {
      const notificationService = NotificationServiceFactory.getNotificationService();
      await Promise.all(
        suggestions.map(s => notificationService.saveNotification({
          idusuario,
          type: s.type,
          priority: s.priority,
          category: s.category,
          title: s.title,
          message: s.message,
          context: JSON.stringify(s.context),
          is_read: false,
        }))
      );
    }

    return { suggestions, totalCount: suggestions.length };
  }

  getNutritionSuggestion(objetivo) {
    const map = {
      perder_peso: 'Mantén un déficit calórico controlado. Prioriza proteínas magras y vegetales.',
      ganar_peso: 'Incrementa tu ingesta calórica con alimentos nutritivos y densos en calorías.',
      mantener_peso: 'Mantén un balance calórico estable con comidas regulares y nutritivas.',
      ganar_musculo: 'Consume suficiente proteína (1.6-2.2g por kg de peso corporal) y carbohidratos complejos.',
    };
    return map[objetivo] || 'Mantén una dieta equilibrada y variada.';
  }

  getActivitySuggestion(nivelActividad, hora) {
    const map = {
      sedentario: hora < 12 ? 'Comienza el día con una caminata de 10 minutos.' : 'Toma descansos activos cada hora.',
      ligero: hora < 10 ? 'Perfecto momento para tu entrenamiento matutino.' : 'Mantén tu rutina de ejercicio regular.',
      moderado: 'Excelente nivel de actividad. Considera variar tus entrenamientos.',
      activo: 'Mantén este ritmo. Recuerda incluir días de descanso activo.',
      muy_activo: 'Asegúrate de descansar adecuadamente entre entrenamientos intensos.',
    };
    return map[nivelActividad] || 'Mantén un nivel de actividad apropiado para tu estilo de vida.';
  }

  getSleepSuggestion(horasSueno, hora) {
    if (horasSueno < 7) {
      return hora > 21 ? 'Es hora de prepararte para dormir. Intenta dormir al menos 7 horas.' : 'Planifica dormir temprano esta noche.';
    }
    if (horasSueno > 9) {
      return 'Tu horario de sueño es bueno. Mantén una rutina regular.';
    }
    return 'Excelente cantidad de sueño. Mantén esta rutina.';
  }

  getDietaryRestrictionSuggestion(restricciones) {
    const map = {
      vegetariano: 'Asegúrate de incluir suficientes proteínas vegetales como legumbres y frutos secos.',
      vegano: 'Considera suplementar vitamina B12 y incluir fuentes de hierro vegetal.',
      sin_gluten: 'Explora granos sin gluten como quinoa, arroz integral y avena certificada.',
      sin_lactosa: 'Incluye fuentes alternativas de calcio como almendras y vegetales verdes.',
      keto: 'Mantén tus carbohidratos bajo 20g diarios y prioriza grasas saludables.',
      paleo: 'Enfócate en alimentos no procesados y proteínas de calidad.',
      mediterranea: 'Incluye aceite de oliva, pescado y abundantes vegetales.',
      bajo_sodio: 'Usa especias y hierbas para dar sabor sin añadir sal.',
      diabetico: 'Controla los carbohidratos y mantén niveles estables de glucosa.',
    };
    const messages = restricciones.map(r => map[r]).filter(Boolean);
    return messages.length > 0 ? messages[0] : 'Mantén tus restricciones alimentarias en mente al planificar comidas.';
  }

  getHydrationSuggestion(hora) {
    if (hora >= 6 && hora <= 9) return 'Comienza el día hidratándote. Bebe un vaso de agua al despertar.';
    if (hora >= 10 && hora <= 14) return 'Mantén tu hidratación durante la mañana. Bebe agua regularmente.';
    if (hora >= 15 && hora <= 18) return 'Momento perfecto para hidratarte después del ejercicio o trabajo.';
    if (hora >= 19 && hora <= 21) return 'Hidratación nocturna moderada. Evita beber mucho antes de dormir.';
    return null;
  }

  getTimeOfDay(hora) {
    if (hora >= 5 && hora < 12) return 'morning';
    if (hora >= 12 && hora < 17) return 'afternoon';
    if (hora >= 17 && hora < 21) return 'evening';
    return 'night';
  }
}


