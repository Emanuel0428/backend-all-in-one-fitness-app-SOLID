import FoodSearchIAServiceFactory from '../../services/foodSearchIA/FoodSearchIAServiceFactory.js';
import FoodImageAnalysisController from './FoodImageAnalysisController.js';

const foodImageAnalysisService = FoodSearchIAServiceFactory.getFoodImageAnalysisService();
const controller = new FoodImageAnalysisController({ foodImageAnalysisService });

export const analyzeFoodImage = controller.analyzeFoodImage.bind(controller);


