import express from 'express';
import { calculateOneRepMax, saveOneRepMax, getRMProgress } from '../../controllers/rm/index.js';

const router = express.Router();

router.post('/1rm/calculate', calculateOneRepMax);
router.post('/1rm/save', saveOneRepMax);
router.get('/1rm/progress', getRMProgress);

export default router;


