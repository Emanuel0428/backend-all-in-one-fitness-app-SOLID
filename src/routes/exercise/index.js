import express from 'express';
import { getExercises, getValidBodyParts } from '../../controllers/exercise/index.js';

const router = express.Router();

router.get('/exercises', getExercises);
router.get('/exercises/body-parts', getValidBodyParts);

export default router;


