/**
 * Nutrition Service
 * Handles nutrition data fetching using OpenAI API or mock data
 */

import axios from 'axios';
import { extractJSON } from '../utils/jsonParser.js';

// Mock nutrition data for fallback
const MOCK_NUTRITION_DATA = {
  chickenBreast: {
    nf_calories: 165,
    nf_protein: 31,
    nf_total_carbohydrate: 0,
    nf_total_fat: 3.6,
  },
  oliveOil: {
    nf_calories: 119,
    nf_protein: 0,
    nf_total_carbohydrate: 0,
    nf_total_fat: 13.6,
  },
  onion: {
    nf_calories: 44,
    nf_protein: 1.2,
    nf_total_carbohydrate: 10,
    nf_total_fat: 0.1,
  },
  garlic: {
    nf_calories: 4,
    nf_protein: 0.2,
    nf_total_carbohydrate: 1,
    nf_total_fat: 0,
  },
  tomatoes: {
    nf_calories: 18,
    nf_protein: 0.9,
    nf_total_carbohydrate: 3.9,
    nf_total_fat: 0.2,
  },
  tofu: {
    nf_calories: 70,
    nf_protein: 8,
    nf_total_carbohydrate: 2,
    nf_total_fat: 4,
  },
  chickpeas: {
    nf_calories: 164,
    nf_protein: 9,
    nf_total_carbohydrate: 27,
    nf_total_fat: 3,
  },
  spinach: {
    nf_calories: 23,
    nf_protein: 2.9,
    nf_total_carbohydrate: 3.6,
    nf_total_fat: 0.4,
  },
  coconutMilk: {
    nf_calories: 197,
    nf_protein: 2,
    nf_total_carbohydrate: 2,
    nf_total_fat: 21,
  },
};

/**
 * Get mock nutrition data for an ingredient
 * @param {string} ingredientName - Name of the ingredient
 * @returns {Object|null} - Mock nutrition data or null
 */
function getMockNutrition(ingredientName) {
  const lowerName = ingredientName.toLowerCase();
  
  // Try exact matches first
  for (const [key, data] of Object.entries(MOCK_NUTRITION_DATA)) {
    if (lowerName.includes(key)) {
      return data;
    }
  }
  
  // Default fallback
  return {
    nf_calories: 50,
    nf_protein: 2,
    nf_total_carbohydrate: 5,
    nf_total_fat: 2,
  };
}

/**
 * Estimate nutrition for a single ingredient using OpenAI API
 * @param {string} ingredientText - Full ingredient text (e.g., "200g chicken breast")
 * @returns {Promise<Object>} - Nutrition data
 */
async function estimateNutritionWithOpenAI(ingredientText) {
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    throw new Error('OpenAI API key not configured');
  }

  // Construct the system prompt for nutrition estimation
  const systemPrompt = `You are a professional nutritionist and strict JSON generator. Given an ingredient with quantity, return ONLY JSON exactly in this shape:
{
  "nf_calories": 0,
  "nf_protein": 0,
  "nf_total_carbohydrate": 0,
  "nf_total_fat": 0
}
No explanation, no markdown, no comments, no extra text. Provide realistic nutritional estimates based on the ingredient and quantity.`;

  const userPrompt = `Estimate the nutrition for: ${ingredientText}. Return ONLY the JSON object, no other text.`;

  try {
    console.log('[OpenAI Nutrition] Estimating nutrition for:', ingredientText);
    
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.3,
        max_tokens: 150,
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 10000, // 10 second timeout
      }
    );

    const rawText = response.data.choices[0].message.content;
    console.log('[OpenAI Nutrition] Received response, parsing...');

    // Extract and parse JSON
    const nutritionJSON = extractJSON(rawText);
    
    if (nutritionJSON) {
      return {
        nf_calories: parseFloat(nutritionJSON.nf_calories) || 0,
        nf_protein: parseFloat(nutritionJSON.nf_protein) || 0,
        nf_total_carbohydrate: parseFloat(nutritionJSON.nf_total_carbohydrate) || 0,
        nf_total_fat: parseFloat(nutritionJSON.nf_total_fat) || 0,
      };
    } else {
      throw new Error('Failed to parse nutrition JSON');
    }
  } catch (error) {
    console.error('[OpenAI Nutrition] Error estimating nutrition:', error.response?.data || error.message);
    throw error;
  }
}

/**
 * Calculate total nutrition from ingredients
 * @param {Array} ingredients - Array of ingredient objects
 * @returns {Promise<Object>} - Total nutrition data
 */
export async function calculateNutrition(ingredients) {
  const mockMode = process.env.MOCK_MODE === 'true';
  const hasAPIKey = !!process.env.OPENAI_API_KEY;

  console.log('[Nutrition Service]', {
    mockMode,
    hasAPIKey,
    ingredientCount: ingredients.length,
  });

  // Use mock if MOCK_MODE=true or no API key
  if (mockMode || !hasAPIKey) {
    console.log('[Nutrition] Using mock nutrition data');
    return calculateMockNutrition(ingredients);
  }

  // Try real API, fallback to mock on error
  try {
    return await calculateAINutrition(ingredients);
  } catch (error) {
    console.error('[Nutrition] Failed, falling back to mock:', error.message);
    return calculateMockNutrition(ingredients);
  }
}

/**
 * Calculate nutrition using OpenAI API
 * @param {Array} ingredients - Array of ingredient objects
 * @returns {Promise<Object>} - Nutrition data
 */
async function calculateAINutrition(ingredients) {
  console.log('[Nutrition] Calculating with OpenAI');
  
  // Process ingredients in parallel for better performance
  const nutritionPromises = ingredients.map(async (ingredient) => {
    try {
      // Format ingredient text for OpenAI (combine qty and name)
      const ingredientText = `${ingredient.qty} ${ingredient.name}`;
      const nutrition = await estimateNutritionWithOpenAI(ingredientText);
      
      return {
        name: ingredient.name,
        calories: nutrition.nf_calories,
        protein_g: nutrition.nf_protein,
        carbs_g: nutrition.nf_total_carbohydrate,
        fat_g: nutrition.nf_total_fat,
      };
    } catch (error) {
      console.warn(`[Nutrition] Failed for ${ingredient.name}:`, error.message);
      // Return mock data for this ingredient
      const mock = getMockNutrition(ingredient.name);
      return {
        name: ingredient.name,
        calories: mock.nf_calories,
        protein_g: mock.nf_protein,
        carbs_g: mock.nf_total_carbohydrate,
        fat_g: mock.nf_total_fat,
      };
    }
  });

  const perIngredient = await Promise.all(nutritionPromises);

  // Calculate totals
  const total = perIngredient.reduce(
    (acc, curr) => {
      acc.calories += curr.calories;
      acc.protein_g += curr.protein_g;
      acc.carbs_g += curr.carbs_g;
      acc.fat_g += curr.fat_g;
      return acc;
    },
    { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0 }
  );

  return {
    total,
    perIngredient,
  };
}

/**
 * Calculate nutrition using mock data
 * @param {Array} ingredients - Array of ingredient objects
 * @returns {Object} - Mock nutrition data
 */
function calculateMockNutrition(ingredients) {
  console.log('[Nutrition] Calculating with mock data');
  
  const perIngredient = ingredients.map((ingredient) => {
    const mock = getMockNutrition(ingredient.name);
    return {
      name: ingredient.name,
      calories: mock.nf_calories,
      protein_g: mock.nf_protein,
      carbs_g: mock.nf_total_carbohydrate,
      fat_g: mock.nf_total_fat,
    };
  });

  // Calculate totals
  const total = perIngredient.reduce(
    (acc, curr) => {
      acc.calories += curr.calories;
      acc.protein_g += curr.protein_g;
      acc.carbs_g += curr.carbs_g;
      acc.fat_g += curr.fat_g;
      return acc;
    },
    { calories: 0, protein_g: 0, carbs_g: 0, fat_g: 0 }
  );

  return {
    total,
    perIngredient,
  };
}

/**
 * Calculate per-serving nutrition
 * @param {Object} totalNutrition - Total nutrition data
 * @param {number} servings - Number of servings
 * @returns {Object} - Per-serving nutrition data
 */
export function calculatePerServing(totalNutrition, servings) {
  if (!servings || servings <= 0) {
    servings = 1;
  }

  return {
    calories: Math.round(totalNutrition.calories / servings),
    protein_g: parseFloat((totalNutrition.protein_g / servings).toFixed(1)),
    carbs_g: parseFloat((totalNutrition.carbs_g / servings).toFixed(1)),
    fat_g: parseFloat((totalNutrition.fat_g / servings).toFixed(1)),
  };
}

export default {
  calculateNutrition,
  calculatePerServing,
};