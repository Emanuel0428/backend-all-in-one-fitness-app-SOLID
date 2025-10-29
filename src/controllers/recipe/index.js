import RecipeQueryController from './RecipeQueryController.js';

const controller = new RecipeQueryController();

export const getRecipe = controller.getRecipe.bind(controller);
export const getRecipeDetails = controller.getRecipeDetails.bind(controller);


