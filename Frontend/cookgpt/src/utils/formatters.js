/**
 * Utility functions for formatting data
 */

/**
 * Format a number with commas for thousands
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return num.toLocaleString('en-US');
};

/**
 * Format grams to a friendly display format
 * @param {number} grams - Weight in grams
 * @returns {string} Formatted weight
 */
export const formatWeight = (grams) => {
  if (!grams || grams === 0) return '0g';
  
  if (grams >= 1000) {
    const kg = grams / 1000;
    return `${kg.toFixed(1)}kg`;
  }
  
  return `${Math.round(grams)}g`;
};

/**
 * Format calories with unit
 * @param {number} calories - Calories count
 * @returns {string} Formatted calories
 */
export const formatCalories = (calories) => {
  if (!calories) return '0 cal';
  return `${formatNumber(Math.round(calories))} cal`;
};

/**
 * Format protein/carbs/fat with unit
 * @param {number} value - Macro value in grams
 * @returns {string} Formatted macro
 */
export const formatMacro = (value) => {
  if (!value) return '0g';
  return `${value.toFixed(1)}g`;
};

/**
 * Format a list of ingredients to a string (one per line)
 * @param {Array} ingredients - Array of ingredient objects
 * @returns {string} Formatted ingredient list
 */
export const formatIngredientsList = (ingredients) => {
  if (!ingredients || ingredients.length === 0) return '';
  
  return ingredients
    .map((ing) => {
      const parts = [ing.qty, ing.name];
      if (ing.notes) parts.push(`(${ing.notes})`);
      return parts.join(' ');
    })
    .join('\n');
};

/**
 * Parse ingredient text input to array
 * @param {string} text - Ingredient text (one per line or comma-separated)
 * @returns {Array} Array of ingredient strings
 */
export const parseIngredientsInput = (text) => {
  if (!text) return [];
  
  // Try splitting by newline first
  let ingredients = text.split('\n').map((line) => line.trim()).filter(Boolean);
  
  // If only one line, try splitting by comma
  if (ingredients.length === 1 && ingredients[0].includes(',')) {
    ingredients = ingredients[0].split(',').map((item) => item.trim()).filter(Boolean);
  }
  
  return ingredients;
};

/**
 * Format cook time to friendly display
 * @param {number} minutes - Cook time in minutes
 * @returns {string} Formatted time
 */
export const formatCookTime = (minutes) => {
  if (!minutes) return 'N/A';
  
  if (minutes < 60) {
    return `${minutes} min`;
  }
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (mins === 0) {
    return `${hours}h`;
  }
  
  return `${hours}h ${mins}min`;
};

/**
 * Truncate text to a maximum length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncate = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Convert recipe to markdown format
 * @param {Object} recipe - Recipe object
 * @returns {string} Markdown formatted recipe
 */
export const recipeToMarkdown = (recipe) => {
  if (!recipe) return '';
  
  let markdown = `# ${recipe.title}\n\n`;
  
  // Metadata
  markdown += `**Servings:** ${recipe.servings}`;
  if (recipe.cookTime) {
    markdown += ` | **Cook Time:** ${recipe.cookTime}`;
  }
  markdown += '\n\n';
  
  // Ingredients
  markdown += '## Ingredients\n\n';
  recipe.ingredients?.forEach((ing) => {
    markdown += `- ${ing.qty} ${ing.name}`;
    if (ing.notes) markdown += ` (${ing.notes})`;
    markdown += '\n';
  });
  markdown += '\n';
  
  // Steps
  markdown += '## Instructions\n\n';
  recipe.steps?.forEach((step, index) => {
    markdown += `${index + 1}. ${step}\n`;
  });
  markdown += '\n';
  
  // Nutrition
  if (recipe.nutrition?.total) {
    markdown += '## Nutrition (Total)\n\n';
    const { total } = recipe.nutrition;
    markdown += `- **Calories:** ${total.calories}\n`;
    markdown += `- **Protein:** ${total.protein_g}g\n`;
    markdown += `- **Carbs:** ${total.carbs_g}g\n`;
    markdown += `- **Fat:** ${total.fat_g}g\n\n`;
  }
  
  if (recipe.nutrition?.perServing) {
    markdown += '## Nutrition (Per Serving)\n\n';
    const { perServing } = recipe.nutrition;
    markdown += `- **Calories:** ${perServing.calories}\n`;
    markdown += `- **Protein:** ${perServing.protein_g}g\n`;
    markdown += `- **Carbs:** ${perServing.carbs_g}g\n`;
    markdown += `- **Fat:** ${perServing.fat_g}g\n\n`;
  }
  
  // Alternatives
  if (recipe.alternatives?.vegan?.length > 0) {
    markdown += '## Vegan Alternatives\n\n';
    recipe.alternatives.vegan.forEach((alt) => {
      markdown += `- ${alt}\n`;
    });
    markdown += '\n';
  }
  
  if (recipe.alternatives?.healthier?.length > 0) {
    markdown += '## Healthier Swaps\n\n';
    recipe.alternatives.healthier.forEach((alt) => {
      markdown += `- ${alt}\n`;
    });
    markdown += '\n';
  }
  
  markdown += '\n---\n\n';
  markdown += '*Generated by CookGPT - AI Recipe Generator*\n';
  
  return markdown;
};

/**
 * Download text as a file
 * @param {string} content - File content
 * @param {string} filename - File name
 * @param {string} mimeType - MIME type
 */
export const downloadAsFile = (content, filename, mimeType = 'text/plain') => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export default {
  formatNumber,
  formatWeight,
  formatCalories,
  formatMacro,
  formatIngredientsList,
  parseIngredientsInput,
  formatCookTime,
  truncate,
  recipeToMarkdown,
  downloadAsFile,
};
