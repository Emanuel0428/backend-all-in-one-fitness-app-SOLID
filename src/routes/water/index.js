import express from 'express';
import {
  getWaterByUserAndDate,
  getBottleSize,
  updateWaterData,
  setWaterGoal,
  getWaterGoal
} from '../../controllers/water/index.js';

const router = express.Router();

router.get('/water/user', getWaterByUserAndDate);
router.get('/water/bottle-size', getBottleSize);
router.post('/water/update', updateWaterData);
router.post('/water/set-goal', setWaterGoal);
router.get('/water/get-goal', getWaterGoal);

export default router;


