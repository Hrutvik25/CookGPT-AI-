/**
 * OpenAI Service
 * Handles recipe generation using OpenAI API or mock data
 */

import axios from 'axios';
import { extractJSON, createMinimalRecipe, validateRecipe } from '../utils/jsonParser.js';

// Mock recipe data for fallback
const MOCK_RECIPES = {
  nonVegan: {
    title: 'Garlic Lemon Chicken with Tomatoes',
    ingredients: [
      { name: 'chicken breast', qty: '200 g', notes: '' },
      { name: 'olive oil', qty: '1 tbsp', notes: '' },
      { name: 'onion', qty: '1 medium', notes: 'chopped' },
      { name: 'garlic', qty: '2 cloves', notes: 'minced' },
      { name: 'chopped tomatoes', qty: '1 cup', notes: '' },
      { name: 'lemon juice', qty: '2 tbsp', notes: 'fresh' },
      { name: 'dried oregano', qty: '1 tsp', notes: '' },
    ],
    steps: [
      'Pat chicken dry and season with salt and pepper.',
      'Heat olive oil in a large skillet over medium-high heat.',
      'Sear chicken for 4-5 minutes per side until golden brown. Remove and set aside.',
      'In the same skillet, sauté onion until translucent, about 3 minutes.',
      'Add garlic and cook for 30 seconds until fragrant.',
      'Add tomatoes, lemon juice, and oregano. Simmer for 5 minutes.',
      'Return chicken to the skillet and cook for 2 more minutes.',
      'Serve hot with your choice of sides.',
    ],
    alternatives: {
      vegan: ['Replace chicken with firm tofu (200g, pressed and cubed)', 'Use oyster mushrooms for meaty texture'],
      healthier: ['Use cooking spray instead of oil', 'Add more vegetables like bell peppers and zucchini'],
    },
  },
  vegan: {
    title: 'Chickpea & Spinach Coconut Curry',
    ingredients: [
      { name: 'canned chickpeas', qty: '400 g', notes: 'drained and rinsed' },
      { name: 'fresh spinach', qty: '150 g', notes: '' },
      { name: 'coconut milk', qty: '200 ml', notes: 'full-fat' },
      { name: 'onion', qty: '1 large', notes: 'finely chopped' },
      { name: 'garam masala', qty: '1 tsp', notes: '' },
      { name: 'ground turmeric', qty: '1/2 tsp', notes: '' },
      { name: 'cumin seeds', qty: '1 tsp', notes: '' },
      { name: 'ginger paste', qty: '1 tbsp', notes: '' },
      { name: 'garlic paste', qty: '1 tbsp', notes: '' },
    ],
    steps: [
      'Heat oil in a deep pan over medium heat. Add cumin seeds and let sizzle for 30 seconds.',
      'Add chopped onion and sauté until golden brown, about 5-7 minutes.',
      'Stir in ginger and garlic paste. Cook for 1 minute.',
      'Add turmeric and garam masala. Toast spices for 30 seconds.',
      'Add chickpeas and stir to coat with spices. Cook for 2-3 minutes.',
      'Pour in coconut milk and add salt. Simmer for 10 minutes.',
      'Add spinach in batches, stirring until wilted.',
      'Serve hot with rice or naan bread.',
    ],
    alternatives: {
      vegan: [],
      healthier: ['Use light coconut milk to reduce calories', 'Add extra vegetables like cauliflower or sweet potato'],
    },
  },
};

/**
 * Determine which mock recipe to use based on ingredients
 * @param {string} ingredients - Ingredient string from request
 * @returns {Object} - Mock recipe object
 */
function selectMockRecipe(ingredients) {
  const lowerIngredients = ingredients.toLowerCase();
  
  // Check for vegan/vegetarian indicators
  const veganKeywords = ['tofu', 'chickpea', 'lentil', 'bean', 'vegan', 'vegetarian'];
  const isVegan = veganKeywords.some((keyword) => lowerIngredients.includes(keyword));
  
  return isVegan ? MOCK_RECIPES.vegan : MOCK_RECIPES.nonVegan;
}

/**
 * Generate recipe using OpenAI API
 * @param {string} ingredients - Ingredients string
 * @param {number} servings - Number of servings
 * @param {string} diet - Diet preference
 * @returns {Promise<Object>} - Recipe object
 */
async function generateWithOpenAI(ingredients, servings, diet) {
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    throw new Error('OpenAI API key not configured');
  }

  // Construct the system prompt
  const systemPrompt = `You are a professional chef and strict JSON generator. Given ingredients and servings, return ONLY JSON exactly in this shape:
{
  'title': '',
  'ingredients': [
     {'name': '', 'qty': '', 'notes': ''}
  ],
  'steps': [],
  'alternatives': { 'vegan': [], 'healthier': [] }
}
No explanation, no markdown, no comments, no extra text.`;

  const userPrompt = `Create a recipe using these ingredients: ${ingredients}. Make it for ${servings} servings. Diet preference: ${diet || 'none'}. Return ONLY the JSON object, no other text.`;

  try {
    console.log('[OpenAI] Calling API...');
    
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.7,
        max_tokens: 700,
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 15000, // 15 second timeout
      }
    );

    const rawText = response.data.choices[0].message.content;
    console.log('[OpenAI] Received response, parsing...');

    // Extract and parse JSON
    const recipeJSON = extractJSON(rawText);
    
    if (recipeJSON && validateRecipe(recipeJSON)) {
      console.log('[OpenAI] Successfully generated recipe:', recipeJSON.title);
      return recipeJSON;
    } else {
      console.warn('[OpenAI] Invalid recipe structure, using fallback');
      return selectMockRecipe(ingredients);
    }
  } catch (error) {
    console.error('[OpenAI] Error:', error.response?.data || error.message);
    
    // Fallback to mock on error
    return selectMockRecipe(ingredients);
  }
}

/**
 * Main function to generate a recipe
 * @param {string} ingredients - Ingredients string
 * @param {number} servings - Number of servings
 * @param {string} diet - Diet preference
 * @returns {Promise<Object>} - Recipe object
 */
export async function generateRecipe(ingredients, servings = 2, diet = 'none') {
  const mockMode = process.env.MOCK_MODE === 'true';
  const hasAPIKey = !!process.env.OPENAI_API_KEY;

  console.log('[OpenAI Service]', {
    mockMode,
    hasAPIKey,
    servings,
    diet,
  });

  // Use mock if MOCK_MODE=true or no API key
  if (mockMode || !hasAPIKey) {
    console.log('[OpenAI] Using mock recipe');
    return selectMockRecipe(ingredients);
  }

  // Try OpenAI, fallback to mock on error
  try {
    return await generateWithOpenAI(ingredients, servings, diet);
  } catch (error) {
    console.error('[OpenAI] Failed, falling back to mock:', error.message);
    return selectMockRecipe(ingredients);
  }
}

export default {
  generateRecipe,
};
