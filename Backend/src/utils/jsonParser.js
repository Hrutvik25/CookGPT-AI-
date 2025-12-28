/**
 * JSON Parser Utility
 * Safely extracts and parses JSON from text that may contain extra content
 */

/**
 * Extract JSON from text that may have extra content around it
 * @param {string} text - Raw text potentially containing JSON
 * @returns {Object|null} - Parsed JSON object or null if parsing fails
 */
export function extractJSON(text) {
  if (!text || typeof text !== 'string') {
    console.warn('[jsonParser] Invalid input:', typeof text);
    return null;
  }

  // Try direct parse first (fastest path)
  try {
    return JSON.parse(text);
  } catch (e) {
    // Continue to extraction methods
  }

  // Method 1: Find first { and last } and extract
  try {
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      const jsonStr = text.substring(firstBrace, lastBrace + 1);
      return JSON.parse(jsonStr);
    }
  } catch (e) {
    console.warn('[jsonParser] Brace extraction failed:', e.message);
  }

  // Method 2: Try to find JSON array
  try {
    const firstBracket = text.indexOf('[');
    const lastBracket = text.lastIndexOf(']');
    
    if (firstBracket !== -1 && lastBracket !== -1 && lastBracket > firstBracket) {
      const jsonStr = text.substring(firstBracket, lastBracket + 1);
      return JSON.parse(jsonStr);
    }
  } catch (e) {
    console.warn('[jsonParser] Bracket extraction failed:', e.message);
  }

  // Method 3: Try to clean markdown code blocks
  try {
    const cleaned = text
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();
    return JSON.parse(cleaned);
  } catch (e) {
    console.warn('[jsonParser] Markdown cleanup failed:', e.message);
  }

  console.error('[jsonParser] All parsing methods failed for text:', text.substring(0, 100));
  return null;
}

/**
 * Create a minimal recipe skeleton for fallback
 * @returns {Object} - Minimal valid recipe object
 */
export function createMinimalRecipe() {
  return {
    title: 'Simple Recipe',
    ingredients: [
      { name: 'ingredient', qty: '1 unit', notes: '' }
    ],
    steps: [
      'Prepare ingredients.',
      'Cook as desired.',
      'Serve and enjoy.'
    ],
    alternatives: {
      vegan: [],
      healthier: []
    }
  };
}

/**
 * Validate recipe object has required fields
 * @param {Object} recipe - Recipe object to validate
 * @returns {boolean} - True if valid
 */
export function validateRecipe(recipe) {
  if (!recipe || typeof recipe !== 'object') return false;
  
  const hasTitle = typeof recipe.title === 'string' && recipe.title.length > 0;
  const hasIngredients = Array.isArray(recipe.ingredients) && recipe.ingredients.length > 0;
  const hasSteps = Array.isArray(recipe.steps) && recipe.steps.length > 0;
  
  return hasTitle && hasIngredients && hasSteps;
}

export default {
  extractJSON,
  createMinimalRecipe,
  validateRecipe
};
