/**
 * Nutrition Service
 * Handles nutrition data fetching using OpenAI API or mock data
 */

import Groq from 'groq-sdk';
import { extractJSON } from '../utils/jsonParser.js';

// Mock nutrition data for fallback
const MOCK_NUTRITION_DATA = {
  // Proteins
  chicken: {
    nf_calories: 165,
    nf_protein: 31,
    nf_total_carbohydrate: 0,
    nf_total_fat: 3.6,
  },
  beef: {
    nf_calories: 250,
    nf_protein: 26,
    nf_total_carbohydrate: 0,
    nf_total_fat: 15,
  },
  pork: {
    nf_calories: 242,
    nf_protein: 25,
    nf_total_carbohydrate: 0,
    nf_total_fat: 14,
  },
  fish: {
    nf_calories: 206,
    nf_protein: 22,
    nf_total_carbohydrate: 0,
    nf_total_fat: 13,
  },
  salmon: {
    nf_calories: 208,
    nf_protein: 25,
    nf_total_carbohydrate: 0,
    nf_total_fat: 13,
  },
  shrimp: {
    nf_calories: 99,
    nf_protein: 24,
    nf_total_carbohydrate: 0.9,
    nf_total_fat: 0.3,
  },
  egg: {
    nf_calories: 70,
    nf_protein: 6,
    nf_total_carbohydrate: 0.6,
    nf_total_fat: 5,
  },
  tofu: {
    nf_calories: 70,
    nf_protein: 8,
    nf_total_carbohydrate: 2,
    nf_total_fat: 4,
  },
  
  // Dairy
  milk: {
    nf_calories: 42,
    nf_protein: 3.4,
    nf_total_carbohydrate: 5,
    nf_total_fat: 1,
  },
  cheese: {
    nf_calories: 403,
    nf_protein: 25,
    nf_total_carbohydrate: 2,
    nf_total_fat: 33,
  },
  butter: {
    nf_calories: 717,
    nf_protein: 0.9,
    nf_total_carbohydrate: 0.1,
    nf_total_fat: 81,
  },
  
  // Grains
  flour: {
    nf_calories: 364,
    nf_protein: 10,
    nf_total_carbohydrate: 76,
    nf_total_fat: 1,
  },
  rice: {
    nf_calories: 130,
    nf_protein: 2.7,
    nf_total_carbohydrate: 28,
    nf_total_fat: 0.3,
  },
  pasta: {
    nf_calories: 131,
    nf_protein: 5,
    nf_total_carbohydrate: 25,
    nf_total_fat: 1,
  },
  oats: {
    nf_calories: 389,
    nf_protein: 17,
    nf_total_carbohydrate: 66,
    nf_total_fat: 7,
  },
  
  // Vegetables
  onion: {
    nf_calories: 44,
    nf_protein: 1.2,
    nf_total_carbohydrate: 10,
    nf_total_fat: 0.1,
  },
  garlic: {
    nf_calories: 149,
    nf_protein: 6.4,
    nf_total_carbohydrate: 33,
    nf_total_fat: 0.5,
  },
  tomato: {
    nf_calories: 18,
    nf_protein: 0.9,
    nf_total_carbohydrate: 3.9,
    nf_total_fat: 0.2,
  },
  spinach: {
    nf_calories: 23,
    nf_protein: 2.9,
    nf_total_carbohydrate: 3.6,
    nf_total_fat: 0.4,
  },
  potato: {
    nf_calories: 77,
    nf_protein: 2,
    nf_total_carbohydrate: 17,
    nf_total_fat: 0.1,
  },
  carrot: {
    nf_calories: 41,
    nf_protein: 0.9,
    nf_total_carbohydrate: 10,
    nf_total_fat: 0.2,
  },
  
  // Fruits
  banana: {
    nf_calories: 89,
    nf_protein: 1.1,
    nf_total_carbohydrate: 23,
    nf_total_fat: 0.3,
  },
  apple: {
    nf_calories: 52,
    nf_protein: 0.3,
    nf_total_carbohydrate: 14,
    nf_total_fat: 0.2,
  },
  
  // Legumes
  chickpea: {
    nf_calories: 164,
    nf_protein: 9,
    nf_total_carbohydrate: 27,
    nf_total_fat: 3,
  },
  bean: {
    nf_calories: 132,
    nf_protein: 9,
    nf_total_carbohydrate: 24,
    nf_total_fat: 0.5,
  },
  lentil: {
    nf_calories: 116,
    nf_protein: 9,
    nf_total_carbohydrate: 20,
    nf_total_fat: 0.4,
  },
  
  // Oils and Fats
  oil: {
    nf_calories: 884,
    nf_protein: 0,
    nf_total_carbohydrate: 0,
    nf_total_fat: 100,
  },
  olive: {
    nf_calories: 884,
    nf_protein: 0,
    nf_total_carbohydrate: 0,
    nf_total_fat: 100,
  },
  
  // Others
  sugar: {
    nf_calories: 387,
    nf_protein: 0,
    nf_total_carbohydrate: 100,
    nf_total_fat: 0,
  },
  salt: {
    nf_calories: 0,
    nf_protein: 0,
    nf_total_carbohydrate: 0,
    nf_total_fat: 0,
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
      console.log(`[Nutrition] Found match for ${ingredientName}: ${key}`);
      return data;
    }
  }
  
  // Categorize by ingredient type for better defaults
  const categorizedDefaults = {
    // High protein foods
    protein: lowerName.includes('chicken') || lowerName.includes('beef') || lowerName.includes('pork') || 
             lowerName.includes('fish') || lowerName.includes('salmon') || lowerName.includes('shrimp') ||
             lowerName.includes('turkey') || lowerName.includes('lamb'),
    
    // High carb foods
    carb: lowerName.includes('rice') || lowerName.includes('pasta') || lowerName.includes('bread') || 
          lowerName.includes('flour') || lowerName.includes('oats') || lowerName.includes('potato') ||
          lowerName.includes('banana') || lowerName.includes('apple'),
    
    // High fat foods
    fat: lowerName.includes('oil') || lowerName.includes('butter') || lowerName.includes('cheese') ||
         lowerName.includes('cream') || lowerName.includes('avocado'),
    
    // Vegetable category
    vegetable: lowerName.includes('onion') || lowerName.includes('garlic') || lowerName.includes('tomato') ||
               lowerName.includes('spinach') || lowerName.includes('carrot') || lowerName.includes('broccoli') ||
               lowerName.includes('pepper') || lowerName.includes('lettuce'),
    
    // Legume category
    legume: lowerName.includes('bean') || lowerName.includes('lentil') || lowerName.includes('chickpea') ||
            lowerName.includes('tofu') || lowerName.includes('soy')
  };
  
  // Return appropriate defaults based on category
  if (categorizedDefaults.protein) {
    console.log(`[Nutrition] Using protein default for ${ingredientName}`);
    return {
      nf_calories: 150,
      nf_protein: 20,
      nf_total_carbohydrate: 2,
      nf_total_fat: 8,
    };
  }
  
  if (categorizedDefaults.carb) {
    console.log(`[Nutrition] Using carb default for ${ingredientName}`);
    return {
      nf_calories: 120,
      nf_protein: 3,
      nf_total_carbohydrate: 25,
      nf_total_fat: 1,
    };
  }
  
  if (categorizedDefaults.fat) {
    console.log(`[Nutrition] Using fat default for ${ingredientName}`);
    return {
      nf_calories: 200,
      nf_protein: 1,
      nf_total_carbohydrate: 0,
      nf_total_fat: 22,
    };
  }
  
  if (categorizedDefaults.vegetable) {
    console.log(`[Nutrition] Using vegetable default for ${ingredientName}`);
    return {
      nf_calories: 30,
      nf_protein: 1.5,
      nf_total_carbohydrate: 6,
      nf_total_fat: 0.2,
    };
  }
  
  if (categorizedDefaults.legume) {
    console.log(`[Nutrition] Using legume default for ${ingredientName}`);
    return {
      nf_calories: 120,
      nf_protein: 8,
      nf_total_carbohydrate: 20,
      nf_total_fat: 1,
    };
  }
  
  // Generic default for unknown ingredients
  console.log(`[Nutrition] Using generic default for ${ingredientName}`);
  return {
    nf_calories: 50,
    nf_protein: 2,
    nf_total_carbohydrate: 5,
    nf_total_fat: 2,
  };
}

/**
 * Estimate nutrition for a single ingredient using Groq API
 * @param {string} ingredientText - Full ingredient text (e.g., "200g chicken breast")
 * @returns {Promise<Object>} - Nutrition data
 */
async function estimateNutritionWithGroq(ingredientText) {
  const apiKey = process.env.GROQ_API_KEY;
  
  if (!apiKey) {
    throw new Error('Groq API key not configured');
  }

  // Initialize Groq
  const groq = new Groq({ apiKey });

  // Construct the prompt for nutrition estimation
  const prompt = `You are a professional nutritionist and strict JSON generator. Given an ingredient with quantity, return ONLY JSON exactly in this shape:
{
  "nf_calories": 0,
  "nf_protein": 0,
  "nf_total_carbohydrate": 0,
  "nf_total_fat": 0
}
No explanation, no markdown, no comments, no extra text. Provide realistic nutritional estimates based on the ingredient and quantity.

Estimate the nutrition for: ${ingredientText}. Return ONLY the JSON object, no other text.`;

  try {
    console.log('[Groq Nutrition] Estimating nutrition for:', ingredientText);
    
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        }
      ],
      model: "gemma-7b-it",
      temperature: 0.3,
      max_tokens: 200,
      top_p: 0.8,
    });

    const rawText = chatCompletion.choices[0]?.message?.content || '';
    console.log('[Groq Nutrition] Received response, parsing...');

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
    console.error('[Groq Nutrition] Error estimating nutrition:', error.message);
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
  const hasAPIKey = !!process.env.GROQ_API_KEY;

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
    const result = await calculateAINutrition(ingredients);
    // Validate that we got real nutrition data
    if (result && result.total && result.total.calories > 0) {
      return result;
    } else {
      console.log('[Nutrition] Invalid nutrition data, generating estimates');
      return calculateEstimatedNutrition(ingredients);
    }
  } catch (error) {
    console.error('[Nutrition] Failed, generating estimates:', error.message);
    return calculateEstimatedNutrition(ingredients);
  }
}

/**
 * Calculate nutrition using Groq API
 * @param {Array} ingredients - Array of ingredient objects
 * @returns {Promise<Object>} - Nutrition data
 */
async function calculateAINutrition(ingredients) {
  console.log('[Nutrition] Calculating with Groq');
  
  // Process ingredients in parallel for better performance
  const nutritionPromises = ingredients.map(async (ingredient) => {
    try {
      // Format ingredient text for Groq (combine qty and name)
      const ingredientText = `${ingredient.qty} ${ingredient.name}`;
      const nutrition = await estimateNutritionWithGroq(ingredientText);
      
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
 * Calculate estimated nutrition based on common ingredient values
 * @param {Array} ingredients - Array of ingredient objects
 * @returns {Object} - Estimated nutrition data
 */
function calculateEstimatedNutrition(ingredients) {
  console.log('[Nutrition] Calculating estimated nutrition');
  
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