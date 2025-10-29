import ProfileServiceFactory from '../../services/profile/ProfileServiceFactory.js';

const profileService = ProfileServiceFactory.getProfileService();

export default class ProfileQueryController {
  /** Obtener perfil por ID de usuario */
  async getProfileById(req, res) {
    try {
      const { idusuario } = req.params;
      if (!idusuario) {
        return res.status(400).json({ success: false, error: 'ID de usuario es requerido.' });
      }
      const profile = await profileService.getUserProfile(parseInt(idusuario));
      if (!profile) {
        return res.status(200).json({ success: true, profile: null, message: 'Perfil no encontrado. Usuario puede crear un nuevo perfil.' });
      }
      return res.status(200).json({ success: true, profile });
    } catch (error) {
      console.error('Error en getProfileById:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al obtener el perfil.' });
    }
  }

  /** Obtener perfil por email */
  async getProfileByEmail(req, res) {
    try {
      const { email } = req.query;
      if (!email) {
        return res.status(400).json({ success: false, error: 'Email es requerido.' });
      }
      const profile = await profileService.getProfileByEmail(email);
      if (!profile) {
        return res.status(200).json({ success: true, profile: null, message: 'Perfil no encontrado. Usuario puede crear un nuevo perfil.' });
      }
      return res.status(200).json({ success: true, profile });
    } catch (error) {
      console.error('Error en getProfileByEmail:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al obtener el perfil.' });
    }
  }
}


