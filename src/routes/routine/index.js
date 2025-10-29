import express from 'express';
import {
  getUserRoutines,
  createRoutine,
  updateRoutine,
  deleteRoutine,
  getRoutineById
} from '../../controllers/Routine/index.js';

const router = express.Router();

router.get('/routines/user', getUserRoutines);
router.post('/routines', createRoutine);
router.put('/routines/:id', updateRoutine);
router.delete('/routines/:id', deleteRoutine);
router.get('/routines/:id', getRoutineById);

export default router;


