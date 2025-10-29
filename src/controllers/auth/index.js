import ServiceFactory from '../../services/auth/ServiceFactory.js';

import LoginController from './LoginController.js';
import RegisterController from './RegisterController.js';
import PasswordController from './PasswordController.js';
import CalorieGoalController from './CalorieGoalController.js';
import CalorieGoalQueryController from './CalorieGoalQueryController.js';
import UserLookupController from './UserLookupController.js';
import SignOutController from './SignOutController.js';

// Instancias de servicios (únicas)
const authService = ServiceFactory.getAuthService();
const calorieGoalService = ServiceFactory.getCalorieGoalService();
const userRepository = ServiceFactory.getUserRepository();

// Controladores compuestos con DI
const loginController = new LoginController({ authService });
const registerController = new RegisterController({ authService });
const passwordController = new PasswordController({ authService });
const calorieGoalController = new CalorieGoalController({ calorieGoalService });
const calorieGoalQueryController = new CalorieGoalQueryController({ calorieGoalService });
const userLookupController = new UserLookupController({ userRepository });
const signOutController = new SignOutController({ authService });

// Handlers HTTP exportados (compatibles con Express)
export const registerUser = registerController.registerUser.bind(registerController);
export const loginUser = loginController.loginUser.bind(loginController);
export const resetPasswordForEmail = passwordController.resetPasswordForEmail.bind(passwordController);
export const updatePasswordInDatabase = passwordController.updatePasswordInDatabase.bind(passwordController);
export const setCalorieGoal = calorieGoalController.setCalorieGoal.bind(calorieGoalController);
export const getCalorieGoal = calorieGoalQueryController.getCalorieGoal.bind(calorieGoalQueryController);
export const signOut = signOutController.signOut.bind(signOutController);
export const getUserByEmail = userLookupController.getUserByEmail.bind(userLookupController);

// Export para uso interno (no HTTP) por otros servicios
export const getCalorieGoalByUserId = calorieGoalQueryController.getCalorieGoalByUserId.bind(calorieGoalQueryController);
