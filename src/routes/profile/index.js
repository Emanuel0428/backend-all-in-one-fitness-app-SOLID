import express from 'express';
import {
  getProfileById,
  getProfileByEmail,
  createOrUpdateProfile,
  getPersonalizedSuggestions,
  getProfileStats
} from '../../controllers/profile/index.js';

const router = express.Router();

// Rutas para obtener perfiles
router.get('/profile/:idusuario', getProfileById);
router.get('/profile', getProfileByEmail);

// Ruta para crear o actualizar perfil
router.post('/profile', createOrUpdateProfile);
router.put('/profile', createOrUpdateProfile);

// Rutas para sugerencias y estadísticas
router.get('/suggestions', getPersonalizedSuggestions);
router.get('/profile-stats', getProfileStats);

export default router;


