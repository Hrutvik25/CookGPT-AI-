import { Clock, Users, ChevronRight } from 'lucide-react';
import IngredientRow from './IngredientRow';
import NutritionTable from './NutritionTable';

/**
 * Recipe card component displaying full recipe details
 * @param {Object} props
 * @param {Object} props.recipe - Recipe data object
 */
const RecipeCard = ({ recipe }) => {
  if (!recipe) return null;

  const { title, servings, cookTime, ingredients, steps, nutrition, alternatives } = recipe;

  // Find nutrition for each ingredient
  const getIngredientNutrition = (ingredientName) => {
    if (!nutrition?.perIngredient || nutrition.perIngredient.length === 0) {
      return null;
    }
    return nutrition.perIngredient.find(
      (n) => n.name.toLowerCase() === ingredientName.toLowerCase()
    );
  };

  return (
    <div className="space-y-6">
      {/* Recipe Header */}
      <div className="print-break-inside-avoid">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          {title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
          {servings && (
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>{servings} servings</span>
            </div>
          )}
          {cookTime && (
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>{cookTime}</span>
            </div>
          )}
        </div>
      </div>

      {/* Ingredients Section */}
      {ingredients && ingredients.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-soft print-break-inside-avoid">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Ingredients
          </h2>
          <div className="space-y-1">
            {ingredients.map((ingredient, index) => (
              <IngredientRow
                key={index}
                ingredient={ingredient}
                nutrition={getIngredientNutrition(ingredient.name)}
              />
            ))}
          </div>
          {nutrition?.perIngredient && nutrition.perIngredient.length > 0 && (
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              Tip: Click on ingredients to see detailed nutrition information
            </p>
          )}
        </div>
      )}

      {/* Instructions Section */}
      {steps && steps.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-soft print-break-inside-avoid">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Instructions
          </h2>
          <ol className="space-y-4">
            {steps.map((step, index) => (
              <li key={index} className="flex">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center font-semibold text-sm mr-3">
                  {index + 1}
                </div>
                <p className="text-gray-700 dark:text-gray-300 pt-1 flex-1">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Nutrition Section */}
      {nutrition && (
        <NutritionTable nutrition={nutrition} servings={servings} />
      )}

      {/* Alternatives Section */}
      {alternatives && (alternatives.vegan?.length > 0 || alternatives.healthier?.length > 0) && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-soft print-break-inside-avoid">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Alternative Options
          </h2>
          
          {alternatives.vegan && alternatives.vegan.length > 0 && (
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-2 uppercase">
                Vegan Alternatives
              </h3>
              <div className="flex flex-wrap gap-2">
                {alternatives.vegan.map((alt, index) => (
                  <div
                    key={index}
                    className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg px-3 py-2 text-sm text-green-800 dark:text-green-300"
                  >
                    <ChevronRight className="w-3 h-3 inline mr-1" />
                    {alt}
                  </div>
                ))}
              </div>
            </div>
          )}

          {alternatives.healthier && alternatives.healthier.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2 uppercase">
                Healthier Swaps
              </h3>
              <div className="flex flex-wrap gap-2">
                {alternatives.healthier.map((alt, index) => (
                  <div
                    key={index}
                    className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg px-3 py-2 text-sm text-blue-800 dark:text-blue-300"
                  >
                    <ChevronRight className="w-3 h-3 inline mr-1" />
                    {alt}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RecipeCard;
