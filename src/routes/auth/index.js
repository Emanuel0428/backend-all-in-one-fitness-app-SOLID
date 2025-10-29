import express from 'express';
import {
  registerUser,
  loginUser,
  resetPasswordForEmail,
  updatePasswordInDatabase,
  setCalorieGoal,
  getCalorieGoal,
  signOut,
  getUserByEmail
} from '../../controllers/auth/index.js';

const router = express.Router();

// Authentication routes
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/reset-password', resetPasswordForEmail);
router.post('/update-password', updatePasswordInDatabase);
router.post('/signout', signOut);
router.get('/get-user-by-email', getUserByEmail);

// Calorie goal routes
router.post('/set-calorie-goal', setCalorieGoal);
router.get('/get-calorie-goal', getCalorieGoal);

export default router;


