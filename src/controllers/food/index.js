import FoodServiceFactory from '../../services/food/FoodServiceFactory.js';
import FoodSearchController from './FoodSearchController.js';
import FoodAddController from './FoodAddController.js';
import FoodQueryController from './FoodQueryController.js';
import FoodMutationController from './FoodMutationController.js';

const foodService = FoodServiceFactory.getFoodService();

const foodSearchController = new FoodSearchController({ foodService });
const foodAddController = new FoodAddController({ foodService });
const foodQueryController = new FoodQueryController({ foodService });
const foodMutationController = new FoodMutationController({ foodService });

export const searchFoods = foodSearchController.searchFoods.bind(foodSearchController);
export const addFood = foodAddController.addFood.bind(foodAddController);
export const getFoodsByUserAndDate = foodQueryController.getFoodsByUserAndDate.bind(foodQueryController);
export const deleteFood = foodMutationController.deleteFood.bind(foodMutationController);
export const updateFood = foodMutationController.updateFood.bind(foodMutationController);


