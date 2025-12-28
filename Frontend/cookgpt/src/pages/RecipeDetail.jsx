import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Printer, Download } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { recipeToMarkdown, downloadAsFile } from '../utils/formatters';
import { MOCK_RECIPES } from '../services/mocks';

/**
 * Recipe detail page (for future use with routing)
 * Currently shows a mock recipe based on ID
 */
const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // For now, use mock data - in production this would fetch from API
  const getMockRecipeById = (recipeId) => {
    const recipes = Object.values(MOCK_RECIPES);
    const index = parseInt(recipeId) || 0;
    return recipes[index % recipes.length];
  };

  const recipe = getMockRecipeById(id);

  const handlePrint = () => {
    window.print();
  };

  const handleExportMarkdown = () => {
    const markdown = recipeToMarkdown(recipe);
    const filename = `${recipe.title.replace(/[^a-z0-9]/gi, '-').toLowerCase()}.md`;
    downloadAsFile(markdown, filename, 'text/markdown');
  };

  const handleSave = async () => {
    // Placeholder for save functionality
    alert('Recipe saved! (This is a demo - implement save functionality with real backend)');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Action bar */}
        <div className="flex items-center justify-between mb-8 no-print">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Home</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleSave}
              className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Save recipe"
              title="Save recipe"
            >
              <Heart className="w-5 h-5" />
            </button>

            <button
              onClick={handlePrint}
              className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Print recipe"
              title="Print recipe"
            >
              <Printer className="w-5 h-5" />
            </button>

            <button
              onClick={handleExportMarkdown}
              className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Export as Markdown"
              title="Export as Markdown"
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Recipe content */}
        <RecipeCard recipe={recipe} />
      </div>
    </div>
  );
};

export default RecipeDetail;
