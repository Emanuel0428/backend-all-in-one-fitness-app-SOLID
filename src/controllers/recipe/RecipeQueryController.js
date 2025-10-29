import RecipeServiceFactory from '../../services/recipe/RecipeServiceFactory.js';

const recipeService = RecipeServiceFactory.getRecipeService();

export default class RecipeQueryController {
  /** Buscar recetas */
  async getRecipe(req, res) {
    try {
      const { query, max_results = '10' } = req.query;
      if (!query) {
        return res.status(400).json({ error: 'El parámetro "query" es requerido' });
      }
      const result = await recipeService.searchRecipes(query, max_results);
      return res.status(200).json(result);
    } catch (err) {
      console.error('Error in getRecipe:', err);
      return res.status(500).json({ error: err.message || 'Error al consultar la API de FatSecret' });
    }
  }

  /** Obtener detalles de la receta */
  async getRecipeDetails(req, res) {
    try {
      const { recipe_id } = req.query;
      if (!recipe_id) {
        return res.status(400).json({ error: 'El parámetro "recipe_id" es requerido' });
      }
      const result = await recipeService.getRecipeDetails(recipe_id);
      return res.status(200).json(result);
    } catch (err) {
      console.error('Error in getRecipeDetails:', err);
      return res.status(500).json({ error: err.message || 'Error al consultar la API de FatSecret' });
    }
  }
}


