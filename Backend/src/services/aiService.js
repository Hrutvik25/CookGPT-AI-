/**
 * OpenAI Service
 * Handles recipe generation using OpenAI API or mock data
 */

import Groq from 'groq-sdk';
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
 * Generate a dynamic recipe based on provided ingredients
 * @param {string} ingredients - Ingredients string
 * @param {number} servings - Number of servings
 * @param {string} diet - Diet preference
 * @returns {Object} - Dynamic recipe object
 */
function generateDynamicRecipe(ingredients, servings, diet) {
  console.log('[Dynamic Recipe] Generating recipe for:', ingredients);
  
  // Parse ingredients
  const ingredientList = ingredients.split(/[\n,]+/).map(item => item.trim()).filter(item => item);
  
  // Determine recipe type based on ingredients
  const lowerIngredients = ingredients.toLowerCase();
  const isVegan = lowerIngredients.includes('tofu') || lowerIngredients.includes('chickpea') || 
                  lowerIngredients.includes('lentil') || lowerIngredients.includes('bean') ||
                  lowerIngredients.includes('vegan') || lowerIngredients.includes('vegetarian');
  
  const isBaking = lowerIngredients.includes('flour') || lowerIngredients.includes('egg') || 
                   lowerIngredients.includes('butter') || lowerIngredients.includes('sugar') ||
                   lowerIngredients.includes('baking');
  
  const isPasta = lowerIngredients.includes('pasta') || lowerIngredients.includes('noodle') ||
                  lowerIngredients.includes('spaghetti') || lowerIngredients.includes('penne');
  
  // Generate recipe based on ingredients
  let title, recipeIngredients, steps, alternatives;
  
  if (isBaking) {
    title = 'Homemade Baked Delight';
    recipeIngredients = ingredientList.map((item, index) => ({
      name: item.split(' ')[1] || item,
      qty: item.split(' ')[0] || '1',
      notes: index === 0 ? 'main ingredient' : ''
    }));
    
    steps = [
      'Preheat your oven to 350°F (175°C) and grease a baking dish',
      'In a large mixing bowl, combine all dry ingredients first',
      'Create a well in the center and add wet ingredients gradually',
      'Mix until just combined - avoid overmixing for best texture',
      'Pour the batter into your prepared baking dish evenly',
      'Bake for 25-30 minutes or until a toothpick inserted in center comes out clean',
      'Remove from oven and let cool in pan for 10 minutes',
      'Transfer to wire rack to cool completely before serving'
    ];
    
    alternatives = {
      vegan: ['Use plant-based milk and replace eggs with mashed banana or applesauce', 'Substitute butter with coconut oil or vegan margarine'],
      healthier: ['Reduce sugar by 25% and add fresh fruit for natural sweetness', 'Use whole wheat or almond flour instead of refined flour']
    };
  } else if (isPasta) {
    title = 'Restaurant-Style Pasta';
    recipeIngredients = ingredientList.map((item, index) => ({
      name: item.split(' ')[1] || item,
      qty: item.split(' ')[0] || '1',
      notes: index === 0 ? 'main ingredient' : ''
    }));
    
    steps = [
      'Fill a large pot with water and add generous amount of salt',
      'Bring water to rolling boil and add pasta to cooking water',
      'Cook pasta according to package directions until al dente',
      'Reserve 1 cup of pasta water before draining',
      'While pasta cooks, heat oil in a large skillet over medium heat',
      'Add aromatics and cook until fragrant (about 2 minutes)',
      'Add sauce ingredients and simmer for 3-5 minutes',
      'Drain pasta and add to skillet with sauce',
      'Add reserved pasta water gradually to create silky sauce',
      'Toss everything together and serve immediately with grated cheese'
    ];
    
    alternatives = {
      vegan: ['Use vegetable broth instead of chicken broth for the sauce', 'Add plant-based protein like tofu or tempeh'],
      healthier: ['Choose whole grain or legume-based pasta for extra protein', 'Load up with colorful vegetables like spinach, bell peppers, and mushrooms']
    };
  } else {
    // Protein-based skillet meal
    title = 'Chefs Special Skillet';
    recipeIngredients = ingredientList.map((item, index) => ({
      name: item.split(' ')[1] || item,
      qty: item.split(' ')[0] || '1',
      notes: index === 0 ? 'main protein' : ''
    }));
    
    steps = [
      'Pat your protein dry and season generously with salt and pepper',
      'Heat a large skillet or cast iron pan over medium-high heat',
      'Add oil and let it shimmer but not smoke',
      'Place protein in pan and sear undisturbed for 3-4 minutes until golden',
      'Flip protein and cook another 3-4 minutes for medium doneness',
      'Remove protein from pan and set aside on plate',
      'In same pan, add aromatics like onion and garlic',
      'Sauté until fragrant and slightly caramelized (2-3 minutes)',
      'Add any vegetables and cook until tender-crisp',
      'Return protein to pan, add seasonings and liquids',
      'Simmer everything together for 2-3 minutes to meld flavors',
      'Taste and adjust seasoning, then serve hot'
    ];
    
    alternatives = {
      vegan: ['Replace animal protein with marinated tofu or tempeh', 'Use vegetable broth and add legumes for protein'],
      healthier: ['Use cooking spray instead of oil to reduce calories', 'Increase vegetable portions and add fresh herbs for flavor']
    };
  }
  
  return {
    title: `${title} with ${ingredientList.slice(0, 3).join(', ')}`,
    ingredients: recipeIngredients,
    steps: steps,
    alternatives: alternatives
  };
}

/**
 * Generate recipe using Groq API
 * @param {string} ingredients - Ingredients string
 * @param {number} servings - Number of servings
 * @param {string} diet - Diet preference
 * @returns {Promise<Object>} - Recipe object
 */
async function generateWithGroq(ingredients, servings, diet) {
  const apiKey = process.env.GROQ_API_KEY;
  
  if (!apiKey) {
    throw new Error('Groq API key not configured');
  }

  console.log('[Groq] API Key first 10 chars:', apiKey.substring(0, 10));

  // Initialize Groq
  const groq = new Groq({ apiKey });

  // Construct the prompt
  const prompt = `You are a professional chef and strict JSON generator. Given ingredients and servings, return ONLY JSON exactly in this shape:
{
  "title": "",
  "ingredients": [
     {"name": "", "qty": "", "notes": ""}
  ],
  "steps": [],
  "alternatives": { "vegan": [], "healthier": [] }
}
No explanation, no markdown, no comments, no extra text.

Create a recipe using these ingredients: ${ingredients}. Make it for ${servings} servings. Diet preference: ${diet || 'none'}. Return ONLY the JSON object, no other text.`;

  try {
    console.log('[Groq] Calling API...');
    
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        }
      ],
      model: "gemma-7b-it",
      temperature: 0.7,
      max_tokens: 1000,
      top_p: 0.8,
    });

    const rawText = chatCompletion.choices[0]?.message?.content || '';
    console.log('[Groq] Received response, parsing...');

    // Extract and parse JSON
    const recipeJSON = extractJSON(rawText);
    
    if (recipeJSON && validateRecipe(recipeJSON)) {
      console.log('[Groq] Successfully generated recipe:', recipeJSON.title);
      return recipeJSON;
    } else {
      console.warn('[Groq] Invalid recipe structure, using fallback');
      return selectMockRecipe(ingredients);
    }
  } catch (error) {
    console.error('[Groq] Error:', error.message);
    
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
  const hasAPIKey = !!process.env.GROQ_API_KEY;
  const apiKey = process.env.GROQ_API_KEY;

  console.log('[Groq Service]', {
    mockMode,
    hasAPIKey,
    apiKeyLength: apiKey ? apiKey.length : 0,
    servings,
    diet,
  });

  // Use mock if MOCK_MODE=true or no API key
  if (mockMode || !hasAPIKey) {
    console.log('[Groq] Using mock recipe');
    return selectMockRecipe(ingredients);
  }

  // Try Groq, fallback to mock on error
  try {
    const result = await generateWithGroq(ingredients, servings, diet);
    // Validate that we got a real recipe, not mock data
    if (result && result.title && !result.title.includes('Garlic Lemon Chicken')) {
      return result;
    } else {
      console.log('[Groq] Received mock-like response, generating dynamic recipe');
      return generateDynamicRecipe(ingredients, servings, diet);
    }
  } catch (error) {
    console.error('[Groq] Failed, generating dynamic recipe:', error.message);
    return generateDynamicRecipe(ingredients, servings, diet);
  }
}

export default {
  generateRecipe,
};
