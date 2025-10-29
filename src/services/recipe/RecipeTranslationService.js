/**
 * Servicio para traducir datos de recetas
 * Esto sigue el Principio de Responsabilidad Única al manejar solo la traducción de recetas
 */
export default class RecipeTranslationService {
  /**
   * Constructor para RecipeTranslationService
   * @param {Object} translationService - Servicio para operaciones de traducción
   */
  constructor(translationService) {
    this.translationService = translationService;
  }

  /**
   * Traducir resultados de búsqueda de recetas
   * @param {Object} recipeData - Datos de receta desde la API
   * @returns {Promise<Object>} - Datos de receta traducidos
   */
  async translateRecipeSearchResults(recipeData) {
    if (!recipeData.recipes || !recipeData.recipes.recipe) {
      return recipeData;
    }

    const recipes = Array.isArray(recipeData.recipes.recipe)
      ? recipeData.recipes.recipe
      : [recipeData.recipes.recipe];

    const translatedRecipes = await Promise.all(
      recipes.map(async (recipe) => {
        const translatedName = await this.translationService.translateText(recipe.recipe_name, 'es');
        const translatedDescription = recipe.recipe_description
          ? await this.translationService.translateText(recipe.recipe_description, 'es')
          : recipe.recipe_description;
        const translatedInformation = recipe.recipe_information
          ? await this.translationService.translateText(recipe.recipe_information, 'es')
          : recipe.recipe_information;

        // Traducir los ingredientes (si existen)
        let translatedIngredients = [];
        if (recipe.recipe_ingredients?.ingredient) {
          const ingredients = Array.isArray(recipe.recipe_ingredients.ingredient)
            ? recipe.recipe_ingredients.ingredient
            : [recipe.recipe_ingredients.ingredient];

          translatedIngredients = await Promise.all(
            ingredients.map(async (ingredient) => {
              if (typeof ingredient === 'string') {
                return await this.translationService.translateText(ingredient, 'es');
              } else if (typeof ingredient === 'object') {
                return {
                  ...ingredient,
                  ingredient_name: ingredient.ingredient_name
                    ? await this.translationService.translateText(ingredient.ingredient_name, 'es')
                    : ingredient.ingredient_name,
                  ingredient_description: ingredient.ingredient_description
                    ? await this.translationService.translateText(ingredient.ingredient_description, 'es')
                    : ingredient.ingredient_description,
                  measurement_description: ingredient.measurement_description
                    ? await this.translationService.translateText(ingredient.measurement_description, 'es')
                    : ingredient.measurement_description
                };
              }
              return ingredient;
            })
          );
        }

        return {
          ...recipe,
          recipe_name: translatedName,
          recipe_description: translatedDescription,
          recipe_information: translatedInformation,
          recipe_ingredients: translatedIngredients.length > 0
            ? { ingredient: translatedIngredients }
            : recipe.recipe_ingredients,
        };
      })
    );

    return {
      ...recipeData,
      recipes: {
        ...recipeData.recipes,
        recipe: translatedRecipes
      }
    };
  }

  /**
   * Traducir detalles de una receta
   * @param {Object} recipeData - Datos de receta desde la API
   * @returns {Promise<Object>} - Datos de receta traducidos
   */
  async translateRecipeDetails(recipeData) {
    if (!recipeData.recipe) {
      return recipeData;
    }

    const recipe = recipeData.recipe;

    const translatedName = await this.translationService.translateText(recipe.recipe_name, 'es');
    const translatedDescription = recipe.recipe_description
      ? await this.translationService.translateText(recipe.recipe_description, 'es')
      : recipe.recipe_description;

    const translatedInformation = recipe.recipe_information
      ? await this.translationService.translateText(recipe.recipe_information, 'es')
      : recipe.recipe_information;

    // Traducir tipos de receta
    let translatedTypes = recipe.recipe_types?.recipe_type || [];
    if (translatedTypes.length > 0) {
      try {
        const typesToTranslate = Array.isArray(translatedTypes) ? translatedTypes : [translatedTypes];
        const translatedTypeArray = await Promise.all(
          typesToTranslate.map(async (type) => await this.translationService.translateText(type, 'es'))
        );
        translatedTypes = translatedTypeArray;
      } catch (error) {
        console.error('Error traduciendo tipos de receta:', error);
      }
    }

    // Traducir categorías de receta
    let translatedCategories = recipe.recipe_categories?.recipe_category || [];
    if (translatedCategories.length > 0) {
      try {
        const categoriesToTranslate = Array.isArray(translatedCategories) ? translatedCategories : [translatedCategories];
        const translatedCategoryArray = await Promise.all(
          categoriesToTranslate.map(async (category) => await this.translationService.translateText(category, 'es'))
        );
        translatedCategories = translatedCategoryArray;
      } catch (error) {
        console.error('Error traduciendo categorías de receta:', error);
      }
    }

    // Traducir ingredientes
    let translatedIngredients = recipe.recipe_ingredients?.ingredient || [];
    if (translatedIngredients.length > 0) {
      translatedIngredients = await Promise.all(
        (Array.isArray(translatedIngredients) ? translatedIngredients : [translatedIngredients])
          .map(async (ingredient) => {
            if (typeof ingredient === 'string') {
              return await this.translationService.translateText(ingredient, 'es');
            } else {
              try {
                const translatedIngredientName = ingredient.ingredient_name
                  ? await this.translationService.translateText(ingredient.ingredient_name, 'es')
                  : ingredient.ingredient_name;

                const translatedIngredientUnit = ingredient.ingredient_unit
                  ? await this.translationService.translateText(ingredient.ingredient_unit, 'es')
                  : ingredient.ingredient_unit;

                const translatedMeasurementDesc = ingredient.measurement_description
                  ? await this.translationService.translateText(ingredient.measurement_description, 'es')
                  : ingredient.measurement_description;

                const translatedIngredientDesc = ingredient.ingredient_description
                  ? await this.translationService.translateText(ingredient.ingredient_description, 'es')
                  : ingredient.ingredient_description;

                return {
                  ...ingredient,
                  ingredient_name: translatedIngredientName,
                  ingredient_unit: translatedIngredientUnit,
                  measurement_description: translatedMeasurementDesc,
                  ingredient_description: translatedIngredientDesc
                };
              } catch (error) {
                console.error('Error traduciendo ingrediente:', error);
                return ingredient;
              }
            }
          })
      );
    }

    // Traducir información nutricional
    let translatedNutrition = recipe.serving_sizes?.serving || [];
    if (translatedNutrition.length > 0 && translatedNutrition[0].measurement_description) {
      translatedNutrition = await Promise.all(
        (Array.isArray(translatedNutrition) ? translatedNutrition : [translatedNutrition])
          .map(async (serving) => {
            const translatedMeasurementDesc = serving.measurement_description
              ? await this.translationService.translateText(serving.measurement_description, 'es')
              : serving.measurement_description;

            return {
              ...serving,
              measurement_description: translatedMeasurementDesc
            };
          })
      );
    }

    const translatedRecipe = {
      ...recipe,
      recipe_name: translatedName,
      recipe_description: translatedDescription,
      recipe_information: translatedInformation,
      recipe_types: translatedTypes.length > 0
        ? { recipe_type: translatedTypes }
        : recipe.recipe_types,
      recipe_categories: translatedCategories.length > 0
        ? { recipe_category: translatedCategories }
        : recipe.recipe_categories,
      recipe_ingredients: translatedIngredients.length > 0
        ? { ingredient: translatedIngredients }
        : recipe.recipe_ingredients,
      serving_sizes: translatedNutrition.length > 0
        ? { serving: translatedNutrition }
        : recipe.serving_sizes
    };

    return {
      ...recipeData,
      recipe: translatedRecipe
    };
  }
}
