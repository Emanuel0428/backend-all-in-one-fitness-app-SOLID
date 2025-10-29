import ExerciseServiceFactory from '../../services/exercise/ExerciseServiceFactory.js';
import ExerciseController from './ExerciseController.js';

const exerciseService = ExerciseServiceFactory.getExerciseService();
const controller = new ExerciseController({ exerciseService });

export const getExercises = controller.getExercises.bind(controller);
export const getValidBodyParts = controller.getValidBodyParts.bind(controller);


