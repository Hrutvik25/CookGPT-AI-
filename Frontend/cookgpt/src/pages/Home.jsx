import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Github, BookOpen } from 'lucide-react';
import IngredientInput from '../components/IngredientInput';
import TogglePills from '../components/TogglePills';
import ErrorAlert from '../components/ErrorAlert';
import LoadingSkeleton from '../components/LoadingSkeleton';
import RecipeCard from '../components/RecipeCard';
import { generateRecipe } from '../services/api';

const DIET_OPTIONS = [
  { value: 'none', label: 'No preference' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
  { value: 'gluten-free', label: 'Gluten-free' },
  { value: 'dairy-free', label: 'Dairy-free' },
];

const Home = () => {
  const navigate = useNavigate();

  // Form state
  const [ingredients, setIngredients] = useState('');
  const [servings, setServings] = useState(2);
  const [diet, setDiet] = useState('none');
  const [showNutritionOnly, setShowNutritionOnly] = useState(false);
  const [showAlternatives, setShowAlternatives] = useState(true);

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [inputError, setInputError] = useState('');
  const [recipe, setRecipe] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!ingredients.trim()) {
      setInputError('Please enter at least one ingredient');
      return;
    }
    
    setInputError('');
    setError(null);
    setIsLoading(true);
    setRecipe(null);

    try {
      const result = await generateRecipe({
        ingredients,
        servings,
        diet,
        showNutritionOnly,
        showAlternatives,
      });

      setRecipe(result);
      
      // Scroll to results on mobile
      setTimeout(() => {
        document.getElementById('recipe-result')?.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }, 100);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setRecipe(null);
    setError(null);
    setInputError('');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left column: Input form */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Sparkles className="w-6 h-6 text-primary-500" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Generate Recipe
                </h2>
              </div>

              <form onSubmit={handleGenerate} className="space-y-6">
                {/* Ingredients Input */}
                <IngredientInput
                  value={ingredients}
                  onChange={setIngredients}
                  error={inputError}
                />

                {/* Servings Input */}
                <div className="space-y-2">
                  <label 
                    htmlFor="servings" 
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    Servings
                  </label>
                  <input
                    id="servings"
                    type="number"
                    min="1"
                    max="20"
                    value={servings}
                    onChange={(e) => setServings(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                  />
                </div>

                {/* Diet Preference */}
                <TogglePills
                  label="Diet Preference"
                  options={DIET_OPTIONS}
                  selected={diet}
                  onChange={setDiet}
                />

                {/* Optional Checkboxes */}
                <div className="space-y-3">
                  <label className="flex items-start space-x-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={showNutritionOnly}
                      onChange={(e) => setShowNutritionOnly(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100">
                      Show estimated nutrition only (AI fallback)
                    </span>
                  </label>

                  <label className="flex items-start space-x-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={showAlternatives}
                      onChange={(e) => setShowAlternatives(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100">
                      Show vegan alternatives and healthier swaps
                    </span>
                  </label>
                </div>

                {/* Generate Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  aria-busy={isLoading}
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Generate Recipe</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Info card */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-4 text-sm text-blue-800 dark:text-blue-300">
              <p className="font-medium mb-1">💡 Tip</p>
              <p>
                Enter ingredients with quantities for best results. The AI will create a complete recipe with instructions and nutrition info!
              </p>
            </div>
          </div>

          {/* Right column: Results */}
          <div id="recipe-result" className="space-y-6">
            {error && (
              <ErrorAlert 
                message={error} 
                onRetry={handleGenerate}
                onDismiss={() => setError(null)}
              />
            )}

            {isLoading && <LoadingSkeleton />}

            {recipe && !isLoading && (
              <div className="space-y-4">
                <RecipeCard recipe={recipe} />
                
                {/* Action buttons */}
                <div className="flex flex-wrap gap-3 no-print">
                  <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    ← Back to Edit
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    🖨️ Print
                  </button>
                  <button
                    onClick={() => {
                      const { recipeToMarkdown, downloadAsFile } = require('../utils/formatters');
                      const markdown = recipeToMarkdown(recipe);
                      downloadAsFile(markdown, `${recipe.title.replace(/[^a-z0-9]/gi, '-').toLowerCase()}.md`, 'text/markdown');
                    }}
                    className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    📄 Export Markdown
                  </button>
                </div>
              </div>
            )}

            {!recipe && !isLoading && !error && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-soft p-12 text-center">
                <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <Sparkles className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Ready to cook something amazing?
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Enter your ingredients and preferences, then click Generate to get started!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 no-print">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © 2024 CookGPT. Powered by AI.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
              >
                <Github className="w-5 h-5" />
                <span className="text-sm">GitHub</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                <span className="text-sm">Docs</span>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;
