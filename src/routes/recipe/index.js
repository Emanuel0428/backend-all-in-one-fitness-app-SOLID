import express from 'express';
import { getRecipe, getRecipeDetails } from '../../controllers/recipe/index.js';

const router = express.Router();

router.get('/recipes/search', getRecipe);
router.get('/recipes/details', getRecipeDetails);

export default router;


