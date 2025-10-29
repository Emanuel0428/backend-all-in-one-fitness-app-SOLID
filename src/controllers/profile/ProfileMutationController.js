import ProfileServiceFactory from '../../services/profile/ProfileServiceFactory.js';

const profileService = ProfileServiceFactory.getProfileService();

export default class ProfileMutationController {
  /** Crear o actualizar perfil */
  async createOrUpdateProfile(req, res) {
    try {
      const profileData = req.body;
      if (!profileData.idusuario) {
        return res.status(400).json({ success: false, error: 'ID de usuario es requerido.' });
      }

      const requiredFields = ['edad', 'genero', 'altura_cm', 'peso_actual_kg'];
      const missingFields = requiredFields.filter(field => !profileData[field] && profileData[field] !== 0);
      if (missingFields.length > 0) {
        return res.status(400).json({ success: false, error: `Campos requeridos faltantes: ${missingFields.join(', ')}` });
      }

      if (!profileData.nivel_fitness || !profileData.puntuacion_fitness || profileData.puntuacion_fitness <= 12) {
        const fitnessData = calculateFitnessLevel(profileData);
        profileData.nivel_fitness = fitnessData.nivel;
        profileData.puntuacion_fitness = fitnessData.puntuacion;
        console.log('Profile Controller - Calculated fitness level:', fitnessData);
      }

      profileData.profile_completed = true;

      const result = await profileService.createOrUpdateUserProfile(profileData);
      return res.status(200).json({ success: true, profile: result, message: 'Perfil guardado exitosamente.' });
    } catch (error) {
      console.error('Error en createOrUpdateProfile:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al guardar el perfil.' });
    }
  }

  /** Obtener sugerencias personalizadas */
  async getPersonalizedSuggestions(req, res) {
    try {
      const { email } = req.query;
      if (!email) {
        return res.status(400).json({ success: false, error: 'Email es requerido.' });
      }
      const suggestions = await profileService.generatePersonalizedSuggestions(email);
      return res.status(200).json({ success: true, ...suggestions });
    } catch (error) {
      console.error('Error en getPersonalizedSuggestions:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al generar sugerencias.' });
    }
  }

  /** Obtener estadísticas del perfil */
  async getProfileStats(req, res) {
    try {
      const { email } = req.query;
      if (!email) {
        return res.status(400).json({ success: false, error: 'Email es requerido.' });
      }
      const stats = await profileService.getProfileStats(email);
      return res.status(200).json({ success: true, stats });
    } catch (error) {
      console.error('Error en getProfileStats:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al obtener estadísticas del perfil.' });
    }
  }
}

// Auxiliar: calcular nivel de fitness
const calculateFitnessLevel = (profileData) => {
  let puntuacion = 0;
  const experienciaPoints = { principiante: 1, intermedio: 2, avanzado: 3 };
  puntuacion += experienciaPoints[profileData.experiencia_ejercicio] || 1;
  const actividadPoints = { sedentario: 1, ligero: 2, moderado: 3, activo: 4, muy_activo: 5 };
  puntuacion += actividadPoints[profileData.nivel_actividad] || 1;
  if (profileData.dias_ejercicio_semana) {
    if (profileData.dias_ejercicio_semana >= 5) puntuacion += 3;
    else if (profileData.dias_ejercicio_semana >= 3) puntuacion += 2;
    else if (profileData.dias_ejercicio_semana >= 1) puntuacion += 1;
  }
  if (profileData.tipos_ejercicio_preferidos && Array.isArray(profileData.tipos_ejercicio_preferidos)) {
    if (profileData.tipos_ejercicio_preferidos.length >= 3) puntuacion += 2;
    else if (profileData.tipos_ejercicio_preferidos.length >= 2) puntuacion += 1;
  }
  const puntuacionMaxima = 12;
  const puntuacionLimitada = Math.min(puntuacion, puntuacionMaxima);
  const puntuacionEscala100 = Math.round((puntuacionLimitada / puntuacionMaxima) * 100);
  let nivel;
  if (puntuacion <= 4) nivel = 'principiante';
  else if (puntuacion <= 8) nivel = 'intermedio';
  else nivel = 'avanzado';
  return { nivel, puntuacion: puntuacionEscala100 };
};


