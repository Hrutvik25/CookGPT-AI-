import axios from 'axios';
import { MOCK_RECIPES } from './mocks';

/**
 * Toggle this flag to switch between mock and real API mode
 * Set to false when connecting to a real backend
 */
export const MOCK_MODE = false;

/**
 * Base URL for the API
 * Change this when connecting to your real backend
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

/**
 * Create axios instance with default configuration
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor for adding auth tokens, etc.
 */
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    // const token = localStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor for handling common errors
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.message || 'An error occurred';
      return Promise.reject(new Error(message));
    } else if (error.request) {
      // Request made but no response
      return Promise.reject(new Error('No response from server. Please check your connection.'));
    } else {
      // Something else happened
      return Promise.reject(new Error(error.message || 'An unexpected error occurred'));
    }
  }
);

/**
 * Simulate network delay for mock mode
 * @param {number} min - Minimum delay in ms
 * @param {number} max - Maximum delay in ms
 */
const simulateDelay = (min = 800, max = 1500) => {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, delay));
};

/**
 * Get a mock recipe based on diet preference
 * @param {string} diet - Diet preference
 */
const getMockRecipe = (diet) => {
  const lowerDiet = diet.toLowerCase();
  
  if (lowerDiet === 'vegan' || lowerDiet === 'vegetarian') {
    return Math.random() > 0.5 ? MOCK_RECIPES.vegan : MOCK_RECIPES.complex;
  }
  
  return MOCK_RECIPES.nonVegan;
};

/**
 * Generate a recipe from ingredients
 * @param {Object} params - Recipe generation parameters
 * @param {string} params.ingredients - Ingredients text (one per line or comma-separated)
 * @param {number} params.servings - Number of servings
 * @param {string} params.diet - Diet preference (e.g., 'vegan', 'vegetarian', 'gluten-free')
 * @returns {Promise<Object>} Recipe data
 */
export const generateRecipe = async ({
  ingredients,
  servings = 2,
  diet = 'none',
}) => {
  if (MOCK_MODE) {
    // Simulate API delay
    await simulateDelay();

    // Validate input
    if (!ingredients || ingredients.trim().length === 0) {
      throw new Error('Please provide at least one ingredient');
    }

    // Return mock data
    const mockRecipe = getMockRecipe(diet);
    
    return {
      ...mockRecipe,
      servings,
      // Adjust nutrition for servings if different
      nutrition: {
        ...mockRecipe.nutrition,
        perServing: adjustNutritionForServings(
          mockRecipe.nutrition.total,
          servings
        ),
      },
    };
  }

  // Real API call
  try {
    const response = await apiClient.post('/api/generate', {
      ingredients,
      servings,
      diet,
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Adjust nutrition values for different serving sizes
 * @param {Object} total - Total nutrition
 * @param {number} servings - Number of servings
 */
const adjustNutritionForServings = (total, servings) => {
  return {
    calories: Math.round(total.calories / servings),
    protein_g: Math.round((total.protein_g / servings) * 10) / 10,
    carbs_g: Math.round((total.carbs_g / servings) * 10) / 10,
    fat_g: Math.round((total.fat_g / servings) * 10) / 10,
  };
};

/**
 * Save a recipe (future feature)
 * @param {string} recipeId - Recipe ID
 */
export const saveRecipe = async (recipeId) => {
  if (MOCK_MODE) {
    await simulateDelay(200, 400);
    return { success: true, message: 'Recipe saved!' };
  }

  const response = await apiClient.post('/recipes/save', { recipeId });
  return response.data;
};

/**
 * Get saved recipes (future feature)
 */
export const getSavedRecipes = async () => {
  if (MOCK_MODE) {
    await simulateDelay(300, 600);
    return [];
  }

  const response = await apiClient.get('/recipes/saved');
  return response.data;
};

export default {
  generateRecipe,
  saveRecipe,
  getSavedRecipes,
};
